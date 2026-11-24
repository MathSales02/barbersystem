-- =====================================================
-- SCHEMA V5 - Correções para lançamento
-- Execute este arquivo no SQL Editor do Supabase DEPOIS dos anteriores
-- (schema.sql, v2, v3, 20260601_*, v4).
--
-- O que ele faz:
--  1. Move tokens do Google e IDs do Stripe para tabelas privadas
--     (antes qualquer visitante conseguia ler esses dados).
--  2. Impede que o dono altere o próprio plano ou que um usuário
--     altere o próprio papel (role).
--  3. Adiciona convites de barbeiros.
--  4. Protege agendamentos: sem sobreposição, sem horários no passado,
--     sem expor dados de clientes publicamente.
-- =====================================================

CREATE EXTENSION IF NOT EXISTS btree_gist;

-- -----------------------------------------------------
-- 1. TABELAS PRIVADAS (Integrações e Faturamento)
-- -----------------------------------------------------

CREATE TABLE IF NOT EXISTS public.barbershop_integrations (
  barbershop_id UUID PRIMARY KEY REFERENCES public.barbershops(id) ON DELETE CASCADE,
  google_access_token TEXT,
  google_refresh_token TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.barbershop_integrations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Dono gerencia integracoes" ON public.barbershop_integrations;
CREATE POLICY "Dono gerencia integracoes" ON public.barbershop_integrations
  FOR ALL TO authenticated
  USING (barbershop_id IN (SELECT id FROM public.barbershops WHERE owner_id = auth.uid()))
  WITH CHECK (barbershop_id IN (SELECT id FROM public.barbershops WHERE owner_id = auth.uid()));

CREATE TABLE IF NOT EXISTS public.barbershop_billing (
  barbershop_id UUID PRIMARY KEY REFERENCES public.barbershops(id) ON DELETE CASCADE,
  stripe_customer_id TEXT UNIQUE,
  stripe_subscription_id TEXT UNIQUE,
  stripe_price_id TEXT,
  subscription_status TEXT,
  current_period_end TIMESTAMPTZ,
  cancel_at_period_end BOOLEAN DEFAULT FALSE,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.barbershop_billing ENABLE ROW LEVEL SECURITY;

-- Dono só LÊ. Escrita apenas pelo webhook do Stripe (service role).
DROP POLICY IF EXISTS "Dono le faturamento" ON public.barbershop_billing;
CREATE POLICY "Dono le faturamento" ON public.barbershop_billing
  FOR SELECT TO authenticated
  USING (barbershop_id IN (SELECT id FROM public.barbershops WHERE owner_id = auth.uid()));

-- Copiar dados existentes e remover colunas sensíveis da tabela pública
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
             WHERE table_schema = 'public' AND table_name = 'barbershops' AND column_name = 'google_access_token') THEN
    INSERT INTO public.barbershop_integrations (barbershop_id, google_access_token, google_refresh_token)
    SELECT id, google_access_token, google_refresh_token
    FROM public.barbershops
    WHERE google_access_token IS NOT NULL
    ON CONFLICT (barbershop_id) DO NOTHING;

    ALTER TABLE public.barbershops DROP COLUMN google_access_token;
    ALTER TABLE public.barbershops DROP COLUMN IF EXISTS google_refresh_token;
  END IF;

  IF EXISTS (SELECT 1 FROM information_schema.columns
             WHERE table_schema = 'public' AND table_name = 'barbershops' AND column_name = 'stripe_customer_id') THEN
    INSERT INTO public.barbershop_billing (barbershop_id, stripe_customer_id, stripe_subscription_id)
    SELECT id, stripe_customer_id, stripe_subscription_id
    FROM public.barbershops
    WHERE stripe_customer_id IS NOT NULL OR stripe_subscription_id IS NOT NULL
    ON CONFLICT (barbershop_id) DO NOTHING;

    ALTER TABLE public.barbershops DROP COLUMN stripe_customer_id;
    ALTER TABLE public.barbershops DROP COLUMN IF EXISTS stripe_subscription_id;
  END IF;
END $$;

-- -----------------------------------------------------
-- 2. PERMISSÕES POR COLUNA
-- -----------------------------------------------------

-- Barbearias: o dono não pode inserir/alterar o "plan" (só o webhook)
REVOKE INSERT, UPDATE ON public.barbershops FROM anon, authenticated;
GRANT INSERT (owner_id, name, slug, address, latitude, longitude) ON public.barbershops TO authenticated;
GRANT UPDATE (name, slug, address, latitude, longitude) ON public.barbershops TO authenticated;

-- Perfis: o usuário não pode alterar o próprio "role"
REVOKE INSERT, UPDATE ON public.profiles FROM anon, authenticated;
GRANT INSERT (id, full_name, phone) ON public.profiles TO authenticated;
GRANT UPDATE (full_name, phone, updated_at) ON public.profiles TO authenticated;

-- Quem cria uma barbearia vira "admin" automaticamente
CREATE OR REPLACE FUNCTION public.handle_new_barbershop()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.profiles SET role = 'admin' WHERE id = NEW.owner_id;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_new_barbershop ON public.barbershops;
CREATE TRIGGER trg_new_barbershop
  AFTER INSERT ON public.barbershops
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_barbershop();

-- Garantir que o dono consiga gerenciar barbeiros e serviços
-- (o schema.sql original só criou políticas de leitura para essas tabelas)
DROP POLICY IF EXISTS "Dono gerencia barbeiros" ON public.barbers;
CREATE POLICY "Dono gerencia barbeiros" ON public.barbers
  FOR ALL TO authenticated
  USING (barbershop_id IN (SELECT id FROM public.barbershops WHERE owner_id = auth.uid()))
  WITH CHECK (barbershop_id IN (SELECT id FROM public.barbershops WHERE owner_id = auth.uid()));

DROP POLICY IF EXISTS "Dono gerencia servicos" ON public.services;
CREATE POLICY "Dono gerencia servicos" ON public.services
  FOR ALL TO authenticated
  USING (barbershop_id IN (SELECT id FROM public.barbershops WHERE owner_id = auth.uid()))
  WITH CHECK (barbershop_id IN (SELECT id FROM public.barbershops WHERE owner_id = auth.uid()));

-- -----------------------------------------------------
-- 3. CONVITES DE BARBEIROS
-- -----------------------------------------------------

CREATE TABLE IF NOT EXISTS public.barber_invites (
  token UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  barber_id UUID UNIQUE NOT NULL REFERENCES public.barbers(id) ON DELETE CASCADE,
  barbershop_id UUID NOT NULL REFERENCES public.barbershops(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  accepted_at TIMESTAMPTZ
);

ALTER TABLE public.barber_invites ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Dono gerencia convites" ON public.barber_invites;
CREATE POLICY "Dono gerencia convites" ON public.barber_invites
  FOR ALL TO authenticated
  USING (barbershop_id IN (SELECT id FROM public.barbershops WHERE owner_id = auth.uid()))
  WITH CHECK (barbershop_id IN (SELECT id FROM public.barbershops WHERE owner_id = auth.uid()));

-- Convites para barbeiros já cadastrados que ainda não têm conta vinculada
INSERT INTO public.barber_invites (barber_id, barbershop_id)
SELECT id, barbershop_id FROM public.barbers
WHERE profile_id IS NULL AND barbershop_id IS NOT NULL
ON CONFLICT (barber_id) DO NOTHING;

-- Dados públicos do convite (nome do barbeiro e da barbearia), sem expor a tabela
CREATE OR REPLACE FUNCTION public.get_barber_invite(p_token UUID)
RETURNS TABLE (barber_name TEXT, barbershop_name TEXT, accepted BOOLEAN)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT b.name, s.name, i.accepted_at IS NOT NULL
  FROM public.barber_invites i
  JOIN public.barbers b ON b.id = i.barber_id
  JOIN public.barbershops s ON s.id = i.barbershop_id
  WHERE i.token = p_token;
$$;

CREATE OR REPLACE FUNCTION public.accept_barber_invite(p_token UUID)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_barber_id UUID;
  v_shop_id UUID;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Não autenticado';
  END IF;

  SELECT barber_id, barbershop_id INTO v_barber_id, v_shop_id
  FROM public.barber_invites
  WHERE token = p_token AND accepted_at IS NULL;

  IF v_barber_id IS NULL THEN
    RAISE EXCEPTION 'Convite inválido ou já utilizado';
  END IF;

  IF EXISTS (SELECT 1 FROM public.barbers WHERE profile_id = auth.uid()) THEN
    RAISE EXCEPTION 'Esta conta já está vinculada a uma barbearia';
  END IF;

  UPDATE public.barbers SET profile_id = auth.uid() WHERE id = v_barber_id;
  UPDATE public.profiles SET role = 'barbeiro' WHERE id = auth.uid() AND role = 'cliente';
  UPDATE public.barber_invites SET accepted_at = NOW() WHERE token = p_token;

  RETURN v_shop_id;
END;
$$;

REVOKE ALL ON FUNCTION public.accept_barber_invite(UUID) FROM anon;
GRANT EXECUTE ON FUNCTION public.accept_barber_invite(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_barber_invite(UUID) TO anon, authenticated;

-- -----------------------------------------------------
-- 4. AGENDAMENTOS
-- -----------------------------------------------------

-- 4.1 Não expor agendamentos (e client_id) publicamente
DROP POLICY IF EXISTS "Agendamentos publicos para leitura" ON public.appointments;

-- Barbeiro vê os próprios agendamentos
DROP POLICY IF EXISTS "Barbeiro ve seus agendamentos" ON public.appointments;
CREATE POLICY "Barbeiro ve seus agendamentos" ON public.appointments
  FOR SELECT TO authenticated
  USING (barber_id IN (SELECT id FROM public.barbers WHERE profile_id = auth.uid()));

-- Barbeiro pode ver o nome dos clientes que agendaram com ele
DROP POLICY IF EXISTS "Barbeiro ve perfis de seus clientes" ON public.profiles;
CREATE POLICY "Barbeiro ve perfis de seus clientes" ON public.profiles
  FOR SELECT TO authenticated
  USING (
    id IN (
      SELECT client_id FROM public.appointments
      WHERE barber_id IN (SELECT id FROM public.barbers WHERE profile_id = auth.uid())
    )
  );

-- Horários ocupados (somente início/fim) para a página pública de agendamento
CREATE OR REPLACE FUNCTION public.get_busy_intervals(
  p_barber_ids UUID[],
  p_from TIMESTAMPTZ,
  p_to TIMESTAMPTZ
)
RETURNS TABLE (barber_id UUID, start_time TIMESTAMPTZ, end_time TIMESTAMPTZ)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT a.barber_id, a.start_time, a.end_time
  FROM public.appointments a
  WHERE a.barber_id = ANY(p_barber_ids)
    AND a.status IN ('pendente', 'confirmado')
    AND a.start_time < p_to
    AND a.end_time > p_from;
$$;

GRANT EXECUTE ON FUNCTION public.get_busy_intervals(UUID[], TIMESTAMPTZ, TIMESTAMPTZ) TO anon, authenticated;

-- 4.2 Cliente só cria agendamento "pendente", no futuro, para si mesmo
DROP POLICY IF EXISTS "Cliente pode criar agendamento" ON public.appointments;
CREATE POLICY "Cliente pode criar agendamento" ON public.appointments
  FOR INSERT TO authenticated
  WITH CHECK (
    auth.uid() = client_id
    AND status = 'pendente'
    AND start_time > NOW()
  );

-- 4.3 Cliente pode cancelar o próprio agendamento (antes não havia política e o cancelamento falhava em silêncio)
DROP POLICY IF EXISTS "Cliente cancela seu agendamento" ON public.appointments;
CREATE POLICY "Cliente cancela seu agendamento" ON public.appointments
  FOR UPDATE TO authenticated
  USING (auth.uid() = client_id)
  WITH CHECK (auth.uid() = client_id AND status = 'cancelado');

-- 4.4 Integridade: fim depois do início e nada de dois agendamentos sobrepostos do mesmo barbeiro.
-- ATENÇÃO: se já houver agendamentos sobrepostos no banco, este passo falha.
-- Para encontrá-los, rode:
--   SELECT a.id, b.id FROM appointments a JOIN appointments b
--     ON a.barber_id = b.barber_id AND a.id < b.id
--    AND tstzrange(a.start_time, a.end_time) && tstzrange(b.start_time, b.end_time)
--    WHERE a.status IN ('pendente','confirmado') AND b.status IN ('pendente','confirmado');
-- e cancele um deles antes de executar novamente.
ALTER TABLE public.appointments DROP CONSTRAINT IF EXISTS appointments_valid_range;
ALTER TABLE public.appointments
  ADD CONSTRAINT appointments_valid_range CHECK (end_time > start_time);

ALTER TABLE public.appointments DROP CONSTRAINT IF EXISTS appointments_no_overlap;
ALTER TABLE public.appointments
  ADD CONSTRAINT appointments_no_overlap
  EXCLUDE USING gist (
    barber_id WITH =,
    tstzrange(start_time, end_time, '[)') WITH &&
  )
  WHERE (status IN ('pendente', 'confirmado'));

CREATE INDEX IF NOT EXISTS idx_appointments_barber_start ON public.appointments (barber_id, start_time);

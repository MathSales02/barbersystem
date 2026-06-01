-- =====================================================
-- CORREÇÕES DE SEGURANÇA E ISOLAMENTO MULTI-TENANT (RLS)
-- Execute este arquivo no SQL Editor do Supabase
-- =====================================================

-- 1. Remover a política de visualização pública geral de perfis (Vulnerabilidade de privacidade)
DROP POLICY IF EXISTS "Perfis publicos" ON public.profiles;

-- 2. Criar política de leitura restritiva e segura para perfis (profiles)
-- Garante que:
-- - Um usuário possa ler apenas o seu próprio perfil.
-- - O proprietário de uma barbearia possa ler os perfis de clientes que agendaram com ele e dos barbeiros de sua equipe.
CREATE POLICY "Leitura de perfis segura e restrita" ON public.profiles
  FOR SELECT
  TO authenticated
  USING (
    -- O próprio usuário logado
    id = auth.uid() 
    OR 
    -- Clientes que agendaram na barbearia de propriedade do usuário logado
    id IN (
      SELECT client_id 
      FROM public.appointments 
      WHERE barbershop_id IN (
        SELECT id 
        FROM public.barbershops 
        WHERE owner_id = auth.uid()
      )
    )
    OR
    -- Barbeiros que fazem parte de uma barbearia de propriedade do usuário logado
    id IN (
      SELECT profile_id 
      FROM public.barbers 
      WHERE barbershop_id IN (
        SELECT id 
        FROM public.barbershops 
        WHERE owner_id = auth.uid()
      )
    )
  );

-- Observação sobre a tabela public.appointments:
-- A política "Agendamentos publicos para leitura" (USING (true)) é necessária para que o widget de 
-- calendário da página pública de agendamentos possa identificar horários ocupados para visitantes 
-- não autenticados. A privacidade é mantida por meio da blindagem total da tabela de perfis (profiles) 
-- acima, que impede a exposição de dados pessoais (nome, telefone) de outros clientes vinculados ao agendamento.

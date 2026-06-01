-- =====================================================
-- MÓDULO FINANCEIRO - TABELAS E AUTOMATIZAÇÕES
-- Execute este arquivo no SQL Editor do Supabase
-- =====================================================

-- 1. Alteração na tabela barbers para incluir percentual de comissão
ALTER TABLE public.barbers 
ADD COLUMN IF NOT EXISTS commission_percentage DECIMAL(5,2) DEFAULT 50.00;

-- 2. Tabela de Movimentações Financeiras (Fluxo de Caixa)
CREATE TABLE IF NOT EXISTS public.financial_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  barbershop_id UUID REFERENCES public.barbershops(id) ON DELETE CASCADE NOT NULL,
  appointment_id UUID REFERENCES public.appointments(id) ON DELETE SET NULL,
  type TEXT NOT NULL CHECK (type IN ('entrada', 'saida')),
  amount DECIMAL(10,2) NOT NULL,
  barber_id UUID REFERENCES public.barbers(id) ON DELETE SET NULL,
  commission_amount DECIMAL(10,2) DEFAULT 0.00,
  barbershop_amount DECIMAL(10,2) DEFAULT 0.00,
  description TEXT NOT NULL,
  category TEXT NOT NULL, -- ex: 'Corte', 'Barba', 'Produtos', 'Aluguel', 'Energia', etc.
  date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  observations TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Tabela de Fechamentos Mensais
CREATE TABLE IF NOT EXISTS public.monthly_consolidations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  barbershop_id UUID REFERENCES public.barbershops(id) ON DELETE CASCADE NOT NULL,
  barber_id UUID REFERENCES public.barbers(id) ON DELETE CASCADE NOT NULL,
  period_start DATE NOT NULL,
  period_end DATE NOT NULL,
  appointments_count INTEGER NOT NULL,
  total_revenue DECIMAL(10,2) NOT NULL,
  commission_percentage DECIMAL(5,2) NOT NULL,
  commission_amount DECIMAL(10,2) NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pendente', 'pago')) DEFAULT 'pendente',
  signature_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Habilitar RLS nas novas tabelas
ALTER TABLE public.financial_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.monthly_consolidations ENABLE ROW LEVEL SECURITY;

-- 5. Políticas de Segurança (RLS)
DROP POLICY IF EXISTS "Dono gerencia transacoes da barbearia" ON public.financial_transactions;
CREATE POLICY "Dono gerencia transacoes da barbearia" ON public.financial_transactions
  FOR ALL
  TO authenticated
  USING (
    barbershop_id IN (
      SELECT id FROM public.barbershops WHERE owner_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "Dono gerencia consolidacoes da barbearia" ON public.monthly_consolidations;
CREATE POLICY "Dono gerencia consolidacoes da barbearia" ON public.monthly_consolidations
  FOR ALL
  TO authenticated
  USING (
    barbershop_id IN (
      SELECT id FROM public.barbershops WHERE owner_id = auth.uid()
    )
  );

-- 6. Trigger para Processamento Automático de Agendamentos Concluídos
CREATE OR REPLACE FUNCTION public.handle_appointment_completion()
RETURNS TRIGGER AS $$
DECLARE
  v_price DECIMAL(10,2);
  v_service_name TEXT;
  v_barber_name TEXT;
  v_commission_percentage DECIMAL(5,2);
  v_commission_amount DECIMAL(10,2);
  v_barbershop_amount DECIMAL(10,2);
BEGIN
  -- Se o agendamento mudou para concluído (ou foi criado concluído)
  IF (TG_OP = 'INSERT' AND NEW.status = 'concluido') OR 
     (TG_OP = 'UPDATE' AND NEW.status = 'concluido' AND (OLD.status IS NULL OR OLD.status != 'concluido' OR OLD.barber_id != NEW.barber_id OR OLD.service_id != NEW.service_id)) THEN
    
    -- Obter preço e nome do serviço
    SELECT price, name INTO v_price, v_service_name
    FROM public.services
    WHERE id = NEW.service_id;
    
    -- Obter nome do barbeiro e percentual de comissão
    SELECT name, commission_percentage INTO v_barber_name, v_commission_percentage
    FROM public.barbers
    WHERE id = NEW.barber_id;
    
    -- Caso o barbeiro não tenha comissão definida
    IF v_commission_percentage IS NULL THEN
      v_commission_percentage := 50.00; -- Padrão 50%
    END IF;
    
    -- Calcular a comissão e valor da barbearia
    v_commission_amount := v_price * (v_commission_percentage / 100.0);
    v_barbershop_amount := v_price - v_commission_amount;
    
    -- Remover transação anterior do mesmo agendamento para evitar duplicidade
    DELETE FROM public.financial_transactions WHERE appointment_id = NEW.id;
    
    -- Registrar a transação de entrada
    INSERT INTO public.financial_transactions (
      barbershop_id,
      appointment_id,
      type,
      amount,
      barber_id,
      commission_amount,
      barbershop_amount,
      description,
      category,
      date
    )
    VALUES (
      NEW.barbershop_id,
      NEW.id,
      'entrada',
      v_price,
      NEW.barber_id,
      v_commission_amount,
      v_barbershop_amount,
      'Serviço: ' || COALESCE(v_service_name, 'Agendamento') || ' (Barbeiro: ' || COALESCE(v_barber_name, 'Sem nome') || ')',
      COALESCE(v_service_name, 'Cortes'),
      NEW.start_time
    );

  -- Se o status foi alterado DE concluído PARA outra coisa (ex: cancelado, confirmado, pendente)
  ELSIF (TG_OP = 'UPDATE' AND OLD.status = 'concluido' AND NEW.status != 'concluido') THEN
    DELETE FROM public.financial_transactions WHERE appointment_id = NEW.id;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Associar a trigger de inserção/atualização à tabela de agendamentos
DROP TRIGGER IF EXISTS trg_appointment_completion ON public.appointments;
CREATE TRIGGER trg_appointment_completion
  AFTER INSERT OR UPDATE ON public.appointments
  FOR EACH ROW EXECUTE PROCEDURE public.handle_appointment_completion();

-- Trigger para remoção de transações quando agendamentos são deletados
CREATE OR REPLACE FUNCTION public.handle_appointment_deletion()
RETURNS TRIGGER AS $$
BEGIN
  DELETE FROM public.financial_transactions WHERE appointment_id = OLD.id;
  RETURN OLD;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Associar a trigger de deleção à tabela de agendamentos
DROP TRIGGER IF EXISTS trg_appointment_deletion ON public.appointments;
CREATE TRIGGER trg_appointment_deletion
  AFTER DELETE ON public.appointments
  FOR EACH ROW EXECUTE PROCEDURE public.handle_appointment_deletion();

-- =====================================================
-- SCHEMA V2 - Disponibilidade e Agendamento Completo
-- Execute este arquivo no SQL Editor do Supabase
-- =====================================================

-- Tabela de Disponibilidade dos Barbeiros
-- Define quais dias e horários cada barbeiro trabalha
CREATE TABLE IF NOT EXISTS barber_availability (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  barber_id UUID REFERENCES barbers(id) ON DELETE CASCADE,
  barbershop_id UUID REFERENCES barbershops(id) ON DELETE CASCADE,
  day_of_week INTEGER NOT NULL CHECK (day_of_week BETWEEN 0 AND 6), -- 0=Dom, 1=Seg, ..., 6=Sab
  start_time TIME NOT NULL, -- ex: '08:00'
  end_time TIME NOT NULL,   -- ex: '18:00'
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(barber_id, day_of_week)
);

-- Habilitar RLS
ALTER TABLE barber_availability ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Disponibilidade publica" ON barber_availability FOR SELECT USING (true);
CREATE POLICY "Dono gerencia disponibilidade" ON barber_availability FOR ALL
  USING (
    barbershop_id IN (
      SELECT id FROM barbershops WHERE owner_id = auth.uid()
    )
  );

-- Policy para inserção de agendamentos por clientes logados
CREATE POLICY "Cliente pode criar agendamento" ON appointments FOR INSERT
  WITH CHECK (auth.uid() = client_id);

-- Policy para cliente ver seus próprios agendamentos
CREATE POLICY "Cliente ve seus agendamentos" ON appointments FOR SELECT
  USING (auth.uid() = client_id);

-- Policy para dono gerenciar todos agendamentos da sua barbearia
CREATE POLICY "Dono gerencia agendamentos" ON appointments FOR ALL
  USING (
    barbershop_id IN (
      SELECT id FROM barbershops WHERE owner_id = auth.uid()
    )
  );

-- Policy para inserção de perfil pelo próprio usuário (necessário para signup)
CREATE POLICY "Usuario insere seu perfil" ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Disponibilidade padrão - Seg a Sab 08h às 18h (você pode deletar e inserir os seus)
-- Copie e ajuste o barber_id após cadastrar seus barbeiros
-- INSERT INTO barber_availability (barber_id, barbershop_id, day_of_week, start_time, end_time)
-- VALUES
--   ('uuid_do_barbeiro', 'uuid_da_barbearia', 1, '08:00', '18:00'), -- Segunda
--   ('uuid_do_barbeiro', 'uuid_da_barbearia', 2, '08:00', '18:00'), -- Terça
--   ...

-- =====================================================
-- SCHEMA V3 - Vínculo Barbeiros <-> Serviços
-- =====================================================

CREATE TABLE IF NOT EXISTS public.barber_services (
  barber_id UUID REFERENCES public.barbers(id) ON DELETE CASCADE,
  service_id UUID REFERENCES public.services(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (barber_id, service_id)
);

-- Habilitar RLS
ALTER TABLE public.barber_services ENABLE ROW LEVEL SECURITY;

-- Policy para visualização pública (para agendamentos)
CREATE POLICY "Serviços dos barbeiros são públicos" 
ON public.barber_services 
FOR SELECT 
USING (true);

-- Policy para dono gerenciar
CREATE POLICY "Dono gerencia serviços dos barbeiros" 
ON public.barber_services 
FOR ALL 
USING (
  barber_id IN (
    SELECT id FROM public.barbers WHERE barbershop_id IN (
      SELECT id FROM public.barbershops WHERE owner_id = auth.uid()
    )
  )
);

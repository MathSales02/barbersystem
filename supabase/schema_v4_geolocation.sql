-- =====================================================
-- SCHEMA V4 - Geolocalização
-- =====================================================

-- 1. Adicionar colunas de latitude e longitude na tabela barbershops
ALTER TABLE public.barbershops
ADD COLUMN IF NOT EXISTS latitude DOUBLE PRECISION,
ADD COLUMN IF NOT EXISTS longitude DOUBLE PRECISION;

-- 2. Função para buscar barbearias por proximidade (Fórmula de Haversine)
-- Retorna a distância em quilômetros
CREATE OR REPLACE FUNCTION public.get_closest_barbershops(user_lat float, user_lon float)
RETURNS TABLE (
    id uuid,
    name text,
    slug text,
    address text,
    latitude double precision,
    longitude double precision,
    distance_km float
) 
LANGUAGE plpgsql 
SECURITY DEFINER
AS $$
BEGIN
    RETURN QUERY
    SELECT 
        b.id, 
        b.name, 
        b.slug, 
        b.address,
        b.latitude,
        b.longitude,
        ( 6371 * acos( cos( radians(user_lat) ) * cos( radians( b.latitude ) ) * cos( radians( b.longitude ) - radians(user_lon) ) + sin( radians(user_lat) ) * sin( radians( b.latitude ) ) ) ) AS distance_km
    FROM public.barbershops b
    WHERE b.latitude IS NOT NULL AND b.longitude IS NOT NULL
    ORDER BY distance_km ASC;
END;
$$;

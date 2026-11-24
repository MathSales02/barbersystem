"use server";

import { createClient } from "@/utils/supabase/server";

/**
 * Função para buscar as coordenadas de um endereço usando a API gratuita do Nominatim (OpenStreetMap)
 * E atualizar a barbearia correspondente.
 */
export async function geocodeAndSaveBarbershopAddress(shopId: string, address: string) {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        address
      )}&limit=1`,
      {
        headers: {
          // A API do Nominatim pede que identifiquemos a aplicação no User-Agent
          "User-Agent": "BarberSaaS App (contato@barbersaas.com)", 
        },
      }
    );

    const data = await response.json();

    if (data && data.length > 0) {
      const lat = parseFloat(data[0].lat);
      const lon = parseFloat(data[0].lon);

      const supabase = await createClient();

      const { error } = await supabase
        .from("barbershops")
        .update({
          latitude: lat,
          longitude: lon,
        })
        .eq("id", shopId);

      if (error) {
        console.error("Erro ao salvar latitude e longitude no Supabase:", error);
        return { success: false, error: error.message };
      }

      return { success: true, lat, lon };
    } else {
      console.warn("Nenhum resultado encontrado no Nominatim para o endereço:", address);
      return { success: false, error: "Endereço não encontrado" };
    }
  } catch (error: any) {
    console.error("Erro na geocodificação:", error);
    return { success: false, error: error.message };
  }
}

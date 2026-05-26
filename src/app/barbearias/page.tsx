import { createClient } from "@/utils/supabase/server";
import { BarbershopsList } from "@/components/barbershops-list";

export const revalidate = 60; // Revalida a lista de barbearias a cada 60 segundos

export default async function BarbeariasPage() {
  const supabase = await createClient();
  
  const { data: barbershops, error } = await supabase
    .from("barbershops")
    .select("name, slug, address")
    .order("name", { ascending: true });

  if (error) {
    console.error("❌ ERRO AO BUSCAR BARBEARIAS:", error);
  }

  return (
    <BarbershopsList barbershops={barbershops || []} />
  );
}

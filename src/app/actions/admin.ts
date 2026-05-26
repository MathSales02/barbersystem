"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// Helpers
async function getShopId(supabase: any, userId: string) {
  const { data: shop } = await supabase
    .from("barbershops")
    .select("id")
    .eq("owner_id", userId)
    .single();
  return shop?.id;
}

// --- SERVIÇOS ---
export async function createService(formData: FormData): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Não autenticado");

  const shopId = await getShopId(supabase, user.id);
  if (!shopId) throw new Error("Barbearia não encontrada");

  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const price = parseFloat(formData.get("price") as string);
  const duration = parseInt(formData.get("duration") as string, 10);

  const { error } = await supabase.from("services").insert([
    {
      barbershop_id: shopId,
      name,
      description,
      price,
      duration_minutes: duration,
    },
  ]);

  if (error) {
    console.error(error);
    throw new Error("Erro ao criar serviço");
  }

  revalidatePath("/dashboard/servicos");
  revalidatePath("/[slug]", "page"); 
}

export async function deleteService(serviceId: string): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  const shopId = await getShopId(supabase, user.id);
  
  await supabase
    .from("services")
    .delete()
    .eq("id", serviceId)
    .eq("barbershop_id", shopId); // Segurança extra

  revalidatePath("/dashboard/servicos");
  revalidatePath("/[slug]", "page");
}

// --- EQUIPE (BARBEIROS) ---
export async function inviteBarber(formData: FormData): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Não autenticado");

  const shopId = await getShopId(supabase, user.id);
  if (!shopId) throw new Error("Barbearia não encontrada");
  
  const name = formData.get("name") as string;
  const specialty = formData.get("specialty") as string;

  const { error } = await supabase.from("barbers").insert([
    {
      barbershop_id: shopId,
      name,
      specialty,
      is_active: true
    },
  ]);

  if (error) {
    console.error("❌ inviteBarber error:", error.message, "| code:", error.code, "| details:", error.details);
    throw new Error(`Erro ao adicionar barbeiro: ${error.message}`);
  }

  revalidatePath("/dashboard/equipe");
  revalidatePath("/[slug]", "page");
}

export async function removeBarber(barberId: string): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  const shopId = await getShopId(supabase, user.id);
  
  await supabase
    .from("barbers")
    .delete()
    .eq("id", barberId)
    .eq("barbershop_id", shopId); 

  revalidatePath("/dashboard/equipe");
  revalidatePath("/[slug]", "page");
}

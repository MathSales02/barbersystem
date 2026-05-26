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
export async function createService(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Não autenticado" };

  const shopId = await getShopId(supabase, user.id);
  if (!shopId) return { error: "Barbearia não encontrada" };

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
    return { error: "Erro ao criar serviço" };
  }

  revalidatePath("/dashboard/servicos");
  revalidatePath("/[slug]", "page"); // Revalida a página pública
  return { success: true };
}

export async function deleteService(serviceId: string) {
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
export async function inviteBarber(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Não autenticado" };

  const shopId = await getShopId(supabase, user.id);
  if (!shopId) return { error: "Barbearia não encontrada" };
  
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
    console.error(error);
    return { error: "Erro ao adicionar barbeiro" };
  }

  revalidatePath("/dashboard/equipe");
  revalidatePath("/[slug]", "page");
  return { success: true };
}

export async function removeBarber(barberId: string) {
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

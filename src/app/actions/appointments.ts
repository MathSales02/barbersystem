"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function cancelAppointment(appointmentId: string): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Não autorizado");
  }

  const { error } = await supabase
    .from("appointments")
    .update({ status: "cancelado" })
    .eq("id", appointmentId)
    .eq("client_id", user.id); // Garante que o cliente só cancele o próprio agendamento

  if (error) {
    console.error("❌ ERRO AO CANCELAR AGENDAMENTO:", error);
    throw new Error("Erro ao cancelar agendamento");
  }

  revalidatePath("/meus-agendamentos");
}

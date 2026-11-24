"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function acceptInvite(formData: FormData): Promise<void> {
  const token = formData.get("token") as string;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?redirect=${encodeURIComponent(`/convite/${token}`)}`);
  }

  const { error } = await supabase.rpc("accept_barber_invite", { p_token: token });

  if (error) {
    console.error("Erro ao aceitar convite:", error.message);
    redirect(`/convite/${token}?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/", "layout");
  redirect("/dashboard/minha-agenda");
}

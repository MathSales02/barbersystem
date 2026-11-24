"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

/** Aceita apenas caminhos internos ("/algo"), evitando redirecionar para outros sites. */
function safeRedirect(value: FormDataEntryValue | null): string {
  const v = typeof value === "string" ? value : "";
  return v.startsWith("/") && !v.startsWith("//") && !v.startsWith("/\\") ? v : "";
}

export async function login(formData: FormData): Promise<void> {
  const supabase = await createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const redirectUrl = safeRedirect(formData.get("redirect"));

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    let errUrl = "/login?message=Não foi possível autenticar o usuário";
    if (redirectUrl) {
      errUrl += `&redirect=${encodeURIComponent(redirectUrl)}`;
    }
    redirect(errUrl);
  }

  // Verificar o perfil e role do usuário
  const { data: { user } } = await supabase.auth.getUser();
  
  let targetPath = "/dashboard";
  
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (redirectUrl) {
      targetPath = redirectUrl;
    } else if (profile?.role === "admin" || profile?.role === "barbeiro") {
      targetPath = "/dashboard";
    } else {
      // Clientes sem redirect explícito vão para meus-agendamentos
      targetPath = "/meus-agendamentos";
    }
  }

  revalidatePath("/", "layout");
  redirect(targetPath);
}

export async function signup(formData: FormData): Promise<void> {
  const supabase = await createClient();

  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const redirectUrl = safeRedirect(formData.get("redirect"));
  const isOwner = formData.get("role") === "owner";

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: name,
      },
    },
  });

  if (error) {
    console.error("❌ SIGNUP ERROR:", JSON.stringify(error, null, 2));
    let errUrl = `/register?message=${encodeURIComponent(error.message)}`;
    if (isOwner) errUrl += "&role=owner";
    if (redirectUrl) {
      errUrl += `&redirect=${encodeURIComponent(redirectUrl)}`;
    }
    redirect(errUrl);
  }

  revalidatePath("/", "layout");

  // Após signup o usuário entra como 'cliente'. Donos seguem para criar a barbearia
  // (ao criar, o banco promove a conta para 'admin').
  if (redirectUrl) {
    redirect(redirectUrl);
  } else if (isOwner) {
    redirect("/onboarding");
  } else {
    redirect("/meus-agendamentos");
  }
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}


"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { geocodeAndSaveBarbershopAddress } from "./geocode";

export async function createBarbershop(formData: FormData): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const name = formData.get("name") as string;
  const slug = formData.get("slug") as string;
  const address = formData.get("address") as string;

  // Insert barbershop
  const { data: shop, error } = await supabase
    .from("barbershops")
    .insert([
      {
        owner_id: user.id,
        name,
        slug: slug.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
        address,
      },
    ])
    .select()
    .single();

  if (error) {
    // We could pass the error back in a more elegant way, but for now we redirect back to the page with a message
    return redirect(`/onboarding?error=slug_taken`);
  }

  // O papel 'admin' é aplicado pelo banco (trigger trg_new_barbershop).

  if (shop?.address) {
    await geocodeAndSaveBarbershopAddress(shop.id, shop.address);
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { getStripe } from "@/lib/stripe";
import { getSiteUrl } from "@/lib/site-url";

/** Abre o portal do cliente do Stripe (trocar plano, cartão, cancelar). */
export async function POST() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

    const { data: shop } = await supabase
      .from("barbershops")
      .select("id")
      .eq("owner_id", user.id)
      .single();
    if (!shop) return NextResponse.json({ error: "Barbearia não encontrada" }, { status: 404 });

    const { data: billing } = await supabase
      .from("barbershop_billing")
      .select("stripe_customer_id")
      .eq("barbershop_id", shop.id)
      .maybeSingle();

    if (!billing?.stripe_customer_id) {
      return NextResponse.json({ error: "Nenhuma assinatura encontrada" }, { status: 404 });
    }

    const session = await getStripe().billingPortal.sessions.create({
      customer: billing.stripe_customer_id,
      return_url: `${getSiteUrl()}/dashboard/settings/billing`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("[STRIPE_PORTAL]", error);
    return NextResponse.json({ error: "Erro ao abrir o portal" }, { status: 500 });
  }
}

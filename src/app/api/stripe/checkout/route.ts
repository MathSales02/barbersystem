import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { getStripe } from "@/lib/stripe";
import { getSiteUrl } from "@/lib/site-url";
import { getPriceId, isPeriodKey, isPlanKey, TRIAL_DAYS } from "@/lib/plans";

export async function POST(req: Request) {
  try {
    const { plan, period } = await req.json();

    if (!isPlanKey(plan) || !isPeriodKey(period)) {
      return NextResponse.json({ error: "Plano inválido" }, { status: 400 });
    }

    // O preço é resolvido no servidor: o cliente nunca escolhe um price ID arbitrário
    const priceId = getPriceId(plan, period);
    if (!priceId) {
      console.error(`[STRIPE_CHECKOUT] Preço não configurado para ${plan}/${period}`);
      return NextResponse.json({ error: "Este plano ainda não está disponível" }, { status: 500 });
    }

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
    }

    const { data: shop } = await supabase
      .from("barbershops")
      .select("id")
      .eq("owner_id", user.id)
      .single();

    if (!shop) {
      return NextResponse.json({ error: "Barbearia não encontrada" }, { status: 404 });
    }

    const { data: billing } = await supabase
      .from("barbershop_billing")
      .select("stripe_customer_id, stripe_subscription_id, subscription_status")
      .eq("barbershop_id", shop.id)
      .maybeSingle();

    // Já tem assinatura ativa: trocar de plano é pelo portal do Stripe
    if (billing?.stripe_subscription_id && ["active", "trialing", "past_due"].includes(billing.subscription_status ?? "")) {
      return NextResponse.json({ error: "Você já tem uma assinatura. Use \"Gerenciar assinatura\" para trocar de plano." }, { status: 409 });
    }

    const siteUrl = getSiteUrl();
    const isFirstSubscription = !billing?.stripe_subscription_id;

    const session = await getStripe().checkout.sessions.create({
      mode: "subscription",
      success_url: `${siteUrl}/dashboard/settings/billing?success=true`,
      cancel_url: `${siteUrl}/dashboard/settings/billing?canceled=true`,
      billing_address_collection: "auto",
      allow_promotion_codes: true,
      customer: billing?.stripe_customer_id || undefined,
      customer_email: billing?.stripe_customer_id ? undefined : user.email,
      client_reference_id: shop.id,
      line_items: [{ price: priceId, quantity: 1 }],
      metadata: { barbershop_id: shop.id },
      subscription_data: {
        metadata: { barbershop_id: shop.id },
        ...(isFirstSubscription ? { trial_period_days: TRIAL_DAYS } : {}),
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("[STRIPE_CHECKOUT]", error);
    return NextResponse.json({ error: "Erro ao iniciar pagamento" }, { status: 500 });
  }
}

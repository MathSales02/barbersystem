import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { createAdminClient } from "@/utils/supabase/admin";
import { planFromPriceId } from "@/lib/plans";

// Status em que a barbearia mantém o plano pago.
// past_due = pagamento falhou mas o Stripe ainda está tentando cobrar (período de tolerância).
const PAID_STATUSES: Stripe.Subscription.Status[] = ["active", "trialing", "past_due"];

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");
  const stripe = getStripe();

  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
    return new NextResponse("Webhook Error: assinatura ausente", { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (error) {
    const message = error instanceof Error ? error.message : "assinatura inválida";
    console.error("[WEBHOOK_ERROR]", message);
    return new NextResponse(`Webhook Error: ${message}`, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        if (session.mode === "subscription" && session.subscription) {
          const subscriptionId =
            typeof session.subscription === "string" ? session.subscription : session.subscription.id;
          const subscription = await stripe.subscriptions.retrieve(subscriptionId);
          await syncSubscription(subscription, session.metadata?.barbershop_id ?? session.client_reference_id);
        }
        break;
      }
      case "customer.subscription.created":
      case "customer.subscription.updated":
      case "customer.subscription.deleted":
      case "customer.subscription.paused":
      case "customer.subscription.resumed": {
        await syncSubscription(event.data.object as Stripe.Subscription);
        break;
      }
      default:
        break;
    }
  } catch (error) {
    // 500 faz o Stripe tentar entregar o evento novamente
    console.error(`[WEBHOOK_HANDLER] ${event.type}`, error);
    return new NextResponse("Webhook handler failed", { status: 500 });
  }

  return NextResponse.json({ received: true });
}

/** Grava o estado da assinatura e atualiza o plano da barbearia. */
async function syncSubscription(subscription: Stripe.Subscription, fallbackShopId?: string | null) {
  const supabase = createAdminClient();
  const customerId =
    typeof subscription.customer === "string" ? subscription.customer : subscription.customer.id;

  let barbershopId = subscription.metadata?.barbershop_id || fallbackShopId || null;

  if (!barbershopId) {
    const { data } = await supabase
      .from("barbershop_billing")
      .select("barbershop_id")
      .eq("stripe_customer_id", customerId)
      .maybeSingle();
    barbershopId = data?.barbershop_id ?? null;
  }

  if (!barbershopId) {
    throw new Error(`Barbearia não encontrada para a assinatura ${subscription.id}`);
  }

  const item = subscription.items.data[0];
  const priceId = item?.price?.id ?? null;
  const isPaid = PAID_STATUSES.includes(subscription.status);
  const plan = isPaid ? planFromPriceId(priceId) : null;

  if (isPaid && !plan) {
    console.error(`[WEBHOOK] Price ID ${priceId} não corresponde a nenhum STRIPE_PRICE_* configurado`);
  }

  const { error: billingError } = await supabase.from("barbershop_billing").upsert(
    {
      barbershop_id: barbershopId,
      stripe_customer_id: customerId,
      stripe_subscription_id: subscription.id,
      stripe_price_id: priceId,
      subscription_status: subscription.status,
      current_period_end: item?.current_period_end
        ? new Date(item.current_period_end * 1000).toISOString()
        : null,
      cancel_at_period_end: subscription.cancel_at_period_end,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "barbershop_id" }
  );
  if (billingError) throw billingError;

  const { error: shopError } = await supabase
    .from("barbershops")
    .update({ plan: plan ?? "free" })
    .eq("id", barbershopId);
  if (shopError) throw shopError;
}

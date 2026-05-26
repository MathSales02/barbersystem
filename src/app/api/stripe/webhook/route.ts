import { NextResponse } from "next/server";
import Stripe from "stripe";
import { headers } from "next/headers";
import { createClient } from "@supabase/supabase-js"; // Using generic JS client for admin bypass

export async function POST(req: Request) {
  const body = await req.text();
  const signature = (await headers()).get("Stripe-Signature") as string;

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: "2026-04-22.dahlia",
  });

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error: any) {
    console.error("[WEBHOOK_ERROR]", error.message);
    return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 });
  }

  // Admin Supabase client since Webhooks are unauthenticated requests
  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY! // IMPORTANTE: Precisamos dessa chave para bypassar o RLS
  );

  const session = event.data.object as Stripe.Checkout.Session;

  if (event.type === "checkout.session.completed") {
    const subscription = await stripe.subscriptions.retrieve(
      session.subscription as string
    );

    if (!session?.metadata?.barbershop_id) {
      return new NextResponse("Webhook Error: No barbershop_id in metadata", { status: 400 });
    }

    // Identificar qual plano ele assinou (Pro ou Elite) baseado no preço do Stripe
    // Isso pode ser aprimorado olhando o Product ID no Stripe
    const planName = "pro"; // placeholder

    await supabaseAdmin
      .from("barbershops")
      .update({
        stripe_subscription_id: subscription.id,
        stripe_customer_id: subscription.customer as string,
        plan: planName,
      })
      .eq("id", session.metadata.barbershop_id);
  }

  if (event.type === "invoice.payment_succeeded") {
    const subscription = await stripe.subscriptions.retrieve(
      session.subscription as string
    );

    await supabaseAdmin
      .from("barbershops")
      .update({
        stripe_subscription_id: subscription.id,
        stripe_customer_id: subscription.customer as string,
      })
      .eq("stripe_subscription_id", subscription.id);
  }

  return new NextResponse("Webhook success", { status: 200 });
}

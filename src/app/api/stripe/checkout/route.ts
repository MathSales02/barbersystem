import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createClient } from "@/utils/supabase/server";

export async function POST(req: Request) {
  try {
    const { priceId } = await req.json();

    if (!priceId) {
      return new NextResponse("Price ID is required", { status: 400 });
    }

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    // Buscar a barbearia do dono
    const { data: shop } = await supabase
      .from("barbershops")
      .select("id, stripe_customer_id")
      .eq("owner_id", user.id)
      .single();

    if (!shop) {
      return new NextResponse("Barbershop not found", { status: 404 });
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: "2025-02-24.acacia", // Use the latest API version or your account's default
    });

    // Create Checkout Session
    const session = await stripe.checkout.sessions.create({
      success_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard?canceled=true`,
      payment_method_types: ["card"],
      mode: "subscription",
      billing_address_collection: "auto",
      customer: shop.stripe_customer_id || undefined, // Se já existir, usa. Se não, o Stripe cria um
      customer_email: shop.stripe_customer_id ? undefined : user.email, // Se não tiver customer, envia o email pra facilitar
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      metadata: {
        barbershop_id: shop.id, // VITAL: Para o Webhook saber quem pagou
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error("[STRIPE_CHECKOUT]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}

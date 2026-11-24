import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { getSiteUrl } from "@/lib/site-url";

export async function GET(req: Request) {
  const siteUrl = getSiteUrl();
  const integrationsUrl = `${siteUrl}/dashboard/settings/integrations`;
  const url = new URL(req.url);
  const code = url.searchParams.get("code");

  if (!code) {
    return NextResponse.redirect(`${integrationsUrl}?error=google_auth_failed`);
  }

  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.redirect(`${siteUrl}/login`);
    }

    const { data: shop } = await supabase
      .from("barbershops")
      .select("id")
      .eq("owner_id", user.id)
      .single();

    if (!shop) {
      return NextResponse.redirect(`${siteUrl}/onboarding`);
    }

    // Trocar o código de autorização por tokens
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID!,
        client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        redirect_uri: `${siteUrl}/api/auth/google/callback`,
        grant_type: "authorization_code",
      }),
    });

    const tokenData = await tokenRes.json();

    if (tokenData.error) {
      console.error("Google Token Error:", tokenData.error);
      return NextResponse.redirect(`${integrationsUrl}?error=google_auth_failed`);
    }

    // Tokens ficam numa tabela privada (somente o dono lê)
    const record: Record<string, string> = {
      barbershop_id: shop.id,
      google_access_token: tokenData.access_token,
      updated_at: new Date().toISOString(),
    };
    // O refresh token só vem no primeiro consentimento: não sobrescrever com null
    if (tokenData.refresh_token) record.google_refresh_token = tokenData.refresh_token;

    const { error } = await supabase
      .from("barbershop_integrations")
      .upsert(record, { onConflict: "barbershop_id" });

    if (error) {
      console.error("Supabase Error saving tokens:", error.message);
      return NextResponse.redirect(`${integrationsUrl}?error=db_error`);
    }

    return NextResponse.redirect(`${integrationsUrl}?success=google_connected`);
  } catch (error) {
    console.error("Callback Error:", error);
    return NextResponse.redirect(`${integrationsUrl}?error=server_error`);
  }
}

import { createClient } from "@/utils/supabase/server";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Calendar, CheckCircle } from "lucide-react";

export default async function IntegrationsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Buscar barbearia do dono
  const { data: shop } = await supabase
    .from("barbershops")
    .select("id")
    .eq("owner_id", user?.id)
    .single();

  const { data: integration } = shop
    ? await supabase
        .from("barbershop_integrations")
        .select("google_access_token")
        .eq("barbershop_id", shop.id)
        .maybeSingle()
    : { data: null };

  const isConnected = !!integration?.google_access_token;

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold font-heading">Integrações</h1>
        <p className="text-muted-foreground mt-2">
          Conecte ferramentas externas para automatizar sua barbearia.
        </p>
      </div>

      <Card className="p-6 bg-card/40 border-white/5">
        <div className="flex items-start justify-between">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center p-2">
              {/* Google Calendar Logo (Simulado com SVG simples para MVP) */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-8 h-8">
                <path fill="#4285F4" d="M34 6H14c-2.21 0-4 1.79-4 4v28c0 2.21 1.79 4 4 4h20c2.21 0 4-1.79 4-4V10c0-2.21-1.79-4-4-4z" />
                <path fill="#FFF" d="M24 16v16h8V16h-8zm-4 16h-8v-8h8v8zm0-10h-8V10h8v4zm12-6h-8v4h8v-4z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold font-heading flex items-center gap-2">
                Google Agenda
                {isConnected && <CheckCircle className="w-4 h-4 text-green-500" />}
              </h2>
              <p className="text-sm text-muted-foreground mt-1 max-w-sm">
                Sincronize os agendamentos da sua barbearia diretamente com o seu Google Agenda em tempo real.
              </p>
            </div>
          </div>

          <div>
            {isConnected ? (
              <Button variant="outline" className="text-green-500 border-green-500/20 bg-green-500/10 cursor-default hover:bg-green-500/10 hover:text-green-500">
                Conectado
              </Button>
            ) : (
              <>
                {/* Link comum (não <Link>): é uma rota de API que redireciona para o Google */}
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a href="/api/auth/google">
                  <Button variant="primary">
                    Conectar Conta
                  </Button>
                </a>
              </>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}

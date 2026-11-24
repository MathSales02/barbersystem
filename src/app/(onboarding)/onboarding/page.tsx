import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Scissors } from "lucide-react";
import { createBarbershop } from "@/app/actions/onboarding";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export default async function OnboardingPage(props: { searchParams: Promise<{ error: string }> }) {
  const searchParams = await props.searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Qualquer usuário logado pode criar sua barbearia (ao criar, vira 'admin').
  // Barbeiros já vinculados a uma equipe vão para o painel deles.
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role === "barbeiro") {
    redirect("/dashboard");
  }

  // Check if already has a barbershop
  const { data: shop } = await supabase
    .from('barbershops')
    .select('id')
    .eq('owner_id', user.id)
    .single();

  if (shop) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen w-full relative overflow-hidden bg-background">
      {/* Background Decorativo */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-primary/5 blur-[150px] rounded-full" />
      </div>

      <div className="w-full flex items-center justify-center p-6 z-10">
        <Card className="w-full max-w-lg p-8 bg-black/60 border-white/10 shadow-2xl backdrop-blur-3xl">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 border border-primary/20">
              <Scissors className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold font-heading text-center">Configure sua Barbearia</h1>
            <p className="text-muted-foreground mt-2 text-center text-sm">
              Estamos quase lá! Faltam apenas alguns detalhes para o seu sistema entrar no ar.
            </p>
          </div>

          {searchParams?.error === 'slug_taken' && (
            <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 rounded-md text-red-500 text-sm text-center">
              Este link (slug) já está sendo usado por outra barbearia. Tente outro!
            </div>
          )}

          <form action={createBarbershop} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground" htmlFor="name">
                Nome da Barbearia
              </label>
              <Input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Ex: Barber King Premium"
                className="bg-black/50 border-white/10 focus-visible:border-primary focus-visible:ring-primary/20"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground" htmlFor="slug">
                Link Público (Seu site)
              </label>
              <div className="flex items-center">
                <span className="bg-white/5 border border-white/10 border-r-0 rounded-l-md px-3 py-2 h-10 text-sm text-muted-foreground flex items-center">
                  barbersaas.com/
                </span>
                <Input
                  id="slug"
                  name="slug"
                  type="text"
                  required
                  placeholder="barber-king"
                  className="rounded-l-none bg-black/50 border-white/10 focus-visible:border-primary focus-visible:ring-primary/20"
                />
              </div>
              <p className="text-xs text-muted-foreground">Este será o link que você enviará aos seus clientes.</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground" htmlFor="address">
                Endereço Completo (Recomendado)
              </label>
              <Input
                id="address"
                name="address"
                type="text"
                placeholder="Ex: Av. Paulista, 1000 - São Paulo, SP"
                className="bg-black/50 border-white/10 focus-visible:border-primary focus-visible:ring-primary/20"
              />
              <p className="text-[11px] text-muted-foreground/80 mt-1">
                Usamos o endereço para exibir sua barbearia para clientes próximos via GPS.
              </p>
            </div>

            <Button type="submit" variant="primary" className="w-full mt-8 h-12 shadow-[0_0_15px_rgba(212,175,55,0.2)] hover:shadow-[0_0_25px_rgba(212,175,55,0.3)]">
              Concluir Configuração
            </Button>
          </form>
        </Card>
      </div>
    </main>
  );
}

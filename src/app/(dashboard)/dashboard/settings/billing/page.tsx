import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { BillingPlans } from "@/components/billing-plans";

export default async function BillingPage(props: {
  searchParams: Promise<{ success?: string; canceled?: string }>;
}) {
  const searchParams = await props.searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: shop } = await supabase
    .from("barbershops")
    .select("id, plan")
    .eq("owner_id", user.id)
    .single();
  if (!shop) redirect("/onboarding");

  const { data: billing } = await supabase
    .from("barbershop_billing")
    .select("stripe_customer_id, subscription_status, current_period_end, cancel_at_period_end")
    .eq("barbershop_id", shop.id)
    .maybeSingle();

  return (
    <div className="space-y-8 max-w-6xl">
      <div>
        <h1 className="text-3xl font-bold font-heading">Faturamento e Planos</h1>
        <p className="text-muted-foreground mt-2">
          Gerencie sua assinatura e métodos de pagamento.
        </p>
      </div>

      {searchParams.success && (
        <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-500 text-sm">
          Pagamento recebido! Seu plano será ativado em alguns segundos. Recarregue a página se ainda não aparecer.
        </div>
      )}
      {searchParams.canceled && (
        <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-muted-foreground text-sm">
          Pagamento cancelado. Nenhuma cobrança foi feita.
        </div>
      )}

      <BillingPlans
        currentPlan={shop.plan || "free"}
        status={billing?.subscription_status ?? null}
        periodEnd={billing?.current_period_end ?? null}
        cancelAtPeriodEnd={!!billing?.cancel_at_period_end}
        hasCustomer={!!billing?.stripe_customer_id}
      />
    </div>
  );
}

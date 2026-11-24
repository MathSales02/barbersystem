"use client";

import { useState } from "react";
import { CheckCircle, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PERIODS, PLANS, type Period } from "@/components/pricing-section";

const STATUS_LABELS: Record<string, string> = {
  trialing: "Em período de teste",
  active: "Ativa",
  past_due: "Pagamento pendente",
  canceled: "Cancelada",
  unpaid: "Não paga",
  incomplete: "Incompleta",
  incomplete_expired: "Expirada",
  paused: "Pausada",
};

interface BillingPlansProps {
  currentPlan: string;
  status: string | null;
  periodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  hasCustomer: boolean;
}

export function BillingPlans({ currentPlan, status, periodEnd, cancelAtPeriodEnd, hasCustomer }: BillingPlansProps) {
  const [period, setPeriod] = useState<Period>("mensal");
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const hasActiveSubscription = ["active", "trialing", "past_due"].includes(status ?? "");
  const currentPlanName = PLANS.find((p) => p.key === currentPlan)?.name ?? "Gratuito";

  async function redirectTo(endpoint: string, body: object | undefined, key: string) {
    setLoading(key);
    setError(null);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.url) {
        window.location.href = data.url;
        return;
      }
      setError(data.error || "Não foi possível continuar. Tente novamente.");
    } catch {
      setError("Erro de conexão. Tente novamente.");
    }
    setLoading(null);
  }

  return (
    <div className="space-y-8">
      {/* Plano atual */}
      <Card className="p-6 bg-card/40 border-white/5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <CreditCard className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Seu plano atual</p>
              <h3 className="text-2xl font-bold font-heading">Plano {currentPlanName}</h3>
              {status && (
                <p className="text-xs text-muted-foreground mt-1">
                  Assinatura: {STATUS_LABELS[status] ?? status}
                  {periodEnd && (
                    <>
                      {" · "}
                      {cancelAtPeriodEnd ? "termina em " : status === "trialing" ? "teste até " : "renova em "}
                      {new Date(periodEnd).toLocaleDateString("pt-BR")}
                    </>
                  )}
                </p>
              )}
            </div>
          </div>
          {hasCustomer && (
            <Button
              variant="outline"
              onClick={() => redirectTo("/api/stripe/portal", undefined, "portal")}
              isLoading={loading === "portal"}
              disabled={loading !== null}
            >
              Gerenciar assinatura
            </Button>
          )}
        </div>
      </Card>

      {error && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm">{error}</div>
      )}

      {!hasActiveSubscription && (
        <>
          <div className="flex flex-wrap gap-2">
            {PERIODS.map((p) => (
              <button
                key={p.key}
                onClick={() => setPeriod(p.key)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                  period === p.key
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-white/10 text-muted-foreground hover:bg-white/5"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {PLANS.map((plan) => {
              const price = plan.prices[period];
              return (
                <Card
                  key={plan.key}
                  className={`p-6 flex flex-col ${plan.featured ? "bg-black/60 border-primary/50" : "bg-card/40 border-white/5"}`}
                >
                  <h3 className={`text-xl font-bold font-heading ${plan.featured ? "text-primary" : ""}`}>{plan.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1 mb-4">{plan.desc}</p>
                  <div className="text-3xl font-bold">
                    {price.display}
                    <span className="text-sm text-muted-foreground font-normal">/mês</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-1">{price.total}</p>
                  <ul className="space-y-2 my-6 flex-1 text-sm">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={plan.featured ? "primary" : "outline"}
                    className="w-full"
                    onClick={() => redirectTo("/api/stripe/checkout", { plan: plan.key, period }, plan.key)}
                    isLoading={loading === plan.key}
                    disabled={loading !== null}
                  >
                    {hasCustomer ? "Assinar" : "Começar teste grátis"}
                  </Button>
                </Card>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

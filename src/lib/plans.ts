export const PLAN_KEYS = ["solo", "equipe", "pro", "elite"] as const;
export const PERIOD_KEYS = ["mensal", "trimestral", "semestral", "anual"] as const;

export type PlanKey = (typeof PLAN_KEYS)[number];
export type PeriodKey = (typeof PERIOD_KEYS)[number];

/** Dias de teste grátis na primeira assinatura. */
export const TRIAL_DAYS = 14;

/**
 * Limite de barbeiros ativos por plano (conforme a página de preços).
 * "free" = barbearia sem assinatura ativa.
 */
export const BARBER_LIMITS: Record<string, number> = {
  free: 1,
  solo: 1,
  equipe: 4,
  pro: 8,
  elite: Infinity,
};

export function isPlanKey(v: unknown): v is PlanKey {
  return typeof v === "string" && (PLAN_KEYS as readonly string[]).includes(v);
}

export function isPeriodKey(v: unknown): v is PeriodKey {
  return typeof v === "string" && (PERIOD_KEYS as readonly string[]).includes(v);
}

/**
 * IDs de preço do Stripe vêm de variáveis de ambiente, ex:
 *   STRIPE_PRICE_SOLO_MENSAL=price_...
 *   STRIPE_PRICE_EQUIPE_ANUAL=price_...
 * Somente no servidor.
 */
function envName(plan: PlanKey, period: PeriodKey) {
  return `STRIPE_PRICE_${plan.toUpperCase()}_${period.toUpperCase()}`;
}

export function getPriceId(plan: PlanKey, period: PeriodKey): string | undefined {
  return process.env[envName(plan, period)] || undefined;
}

export function planFromPriceId(priceId: string | null | undefined): PlanKey | null {
  if (!priceId) return null;
  for (const plan of PLAN_KEYS) {
    for (const period of PERIOD_KEYS) {
      if (process.env[envName(plan, period)] === priceId) return plan;
    }
  }
  return null;
}

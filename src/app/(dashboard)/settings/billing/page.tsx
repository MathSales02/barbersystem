"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, CreditCard, Sparkles } from "lucide-react";
import { useState } from "react";

export default function BillingPage() {
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (priceId: string) => {
    try {
      setLoading(true);
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ priceId }),
      });

      const data = await res.json();
      
      if (data.url) {
        window.location.href = data.url; // Redireciona pro Stripe
      }
    } catch (error) {
      console.error(error);
      alert("Ocorreu um erro ao processar o pagamento.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      <div>
        <h1 className="text-3xl font-bold font-heading">Faturamento e Planos</h1>
        <p className="text-muted-foreground mt-2">
          Gerencie sua assinatura e métodos de pagamento.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Current Plan */}
        <Card className="p-8 bg-card/40 border-white/5 flex flex-col">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-sm text-muted-foreground font-medium mb-1">Seu plano atual</p>
              <h3 className="text-2xl font-bold font-heading">Plano Gratuito</h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-muted-foreground" />
            </div>
          </div>
          
          <ul className="space-y-4 mb-8 flex-1 text-muted-foreground text-sm">
            <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary/50" /> Até 2 barbeiros</li>
            <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary/50" /> Agendamentos básicos</li>
          </ul>
          
          <Button variant="outline" className="w-full" disabled>
            Plano Atual
          </Button>
        </Card>

        {/* Upgrade to Pro */}
        <Card className="p-8 bg-black/60 border-primary/50 relative shadow-[0_0_30px_rgba(212,175,55,0.1)] flex flex-col">
          <div className="absolute -top-3 -right-3 w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg">
            <Sparkles className="w-5 h-5 text-black" />
          </div>
          
          <div className="mb-6">
            <h3 className="text-2xl font-bold font-heading text-primary">Plano Pro</h3>
            <div className="text-4xl font-bold mt-2">R$ 99<span className="text-sm text-muted-foreground font-normal">/mês</span></div>
          </div>
          
          <ul className="space-y-4 mb-8 flex-1 text-foreground text-sm">
            <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Até 5 barbeiros</li>
            <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Lembretes via WhatsApp</li>
            <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Página Exclusiva Personalizada</li>
            <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Gestão Financeira Avançada</li>
          </ul>
          
          <Button 
            variant="primary" 
            className="w-full"
            onClick={() => handleSubscribe("price_123SubstituirPeloPriceIDDoStripe")}
            disabled={loading}
          >
            {loading ? "Redirecionando..." : "Fazer Upgrade para Pro"}
          </Button>
        </Card>
      </div>
    </div>
  );
}

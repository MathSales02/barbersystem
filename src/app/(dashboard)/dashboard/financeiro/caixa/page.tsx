import { createClient } from "@/utils/supabase/server";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DollarSign, Plus, Trash2, ArrowUpRight, ArrowDownRight, Calendar as CalendarIcon, Tag, AlertCircle } from "lucide-react";
import { createExpense, deleteExpense } from "@/app/actions/admin";
import { redirect } from "next/navigation";
import Link from "next/link";

interface PageProps {
  searchParams: Promise<{ tab?: string }>;
}

export default async function CaixaPage({ searchParams }: PageProps) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Buscar a barbearia do dono
  const { data: shop } = await supabase
    .from("barbershops")
    .select("id")
    .eq("owner_id", user.id)
    .single();

  if (!shop) redirect("/onboarding");

  // Obter aba ativa
  const params = await searchParams;
  const activeTab = params.tab || "entradas";

  // Buscar todas as movimentações financeiras
  const { data: transactions } = await supabase
    .from("financial_transactions")
    .select(`
      *,
      barber:barbers(name)
    `)
    .eq("barbershop_id", shop.id)
    .order("date", { ascending: false });

  const entries = transactions?.filter(t => t.type === "entrada") || [];
  const expenses = transactions?.filter(t => t.type === "saida") || [];

  const categories = [
    "Aluguel",
    "Água",
    "Energia",
    "Internet",
    "Produtos",
    "Equipamentos",
    "Marketing",
    "Impostos",
    "Outros"
  ];

  return (
    <div className="space-y-8 max-w-6xl">
      <div>
        <h1 className="text-3xl font-bold font-heading flex items-center gap-3">
          <DollarSign className="w-7 h-7 text-primary" />
          Fluxo de Caixa
        </h1>
        <p className="text-muted-foreground mt-2">
          Controle as entradas automáticas e cadastre manualmente as saídas/despesas da barbearia.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Formulário de Despesa */}
        <Card className="lg:col-span-1 p-6 bg-card/40 border-white/5 h-fit">
          <h2 className="text-xl font-bold font-heading mb-4 flex items-center gap-2 text-red-400">
            <ArrowDownRight className="w-5 h-5" /> Nova Despesa
          </h2>
          <form action={createExpense} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Descrição</label>
              <input 
                name="description" 
                required 
                className="w-full mt-1 bg-black/50 border border-white/10 rounded-md p-2 text-white placeholder-white/20 focus:border-primary/50 focus:outline-none transition-colors" 
                placeholder="Ex: Conta de Luz de Maio" 
              />
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Categoria</label>
              <select 
                name="category" 
                required
                className="w-full mt-1 bg-black/50 border border-white/10 rounded-md p-2 text-white focus:border-primary/50 focus:outline-none transition-colors"
              >
                {categories.map((cat, i) => (
                  <option key={i} value={cat} className="bg-card text-foreground">{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Valor (R$)</label>
              <input 
                type="number" 
                step="0.01"
                name="amount" 
                required 
                className="w-full mt-1 bg-black/50 border border-white/10 rounded-md p-2 text-white placeholder-white/20 focus:border-primary/50 focus:outline-none transition-colors" 
                placeholder="0.00" 
              />
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Data</label>
              <input 
                type="date"
                name="date" 
                required 
                defaultValue={new Date().toISOString().split('T')[0]}
                className="w-full mt-1 bg-black/50 border border-white/10 rounded-md p-2 text-white focus:border-primary/50 focus:outline-none transition-colors" 
              />
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Observações (Opcional)</label>
              <textarea 
                name="observations" 
                className="w-full mt-1 bg-black/50 border border-white/10 rounded-md p-2 text-white placeholder-white/20 focus:border-primary/50 focus:outline-none transition-colors h-20" 
                placeholder="Detalhes adicionais..." 
              />
            </div>
            <Button type="submit" variant="primary" className="w-full bg-red-500/20 hover:bg-red-500 text-red-400 hover:text-black border border-red-500/30 font-bold transition-all shadow-[0_0_15px_rgba(239,68,68,0.05)]">
              <Plus className="w-4 h-4 mr-2" /> Cadastrar Despesa
            </Button>
          </form>
        </Card>

        {/* Histórico / Abas */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex border-b border-white/5 gap-4">
            <Link
              href="/dashboard/financeiro/caixa?tab=entradas"
              className={`pb-3 font-medium text-sm transition-all relative flex items-center gap-2 ${
                activeTab === "entradas" ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <ArrowUpRight className="w-4 h-4 text-emerald-400" />
              Entradas Faturadas ({entries.length})
              {activeTab === "entradas" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </Link>
            <Link
              href="/dashboard/financeiro/caixa?tab=saidas"
              className={`pb-3 font-medium text-sm transition-all relative flex items-center gap-2 ${
                activeTab === "saidas" ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <ArrowDownRight className="w-4 h-4 text-red-400" />
              Saídas / Despesas ({expenses.length})
              {activeTab === "saidas" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </Link>
          </div>

          <div className="space-y-4">
            {activeTab === "entradas" ? (
              entries.length === 0 ? (
                <Card className="p-12 text-center border-dashed border-white/10 bg-white/5 rounded-2xl">
                  <ArrowUpRight className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                  <h3 className="text-lg font-bold mb-1">Nenhuma entrada registrada</h3>
                  <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                    As entradas são geradas automaticamente quando agendamentos são marcados como concluídos.
                  </p>
                </Card>
              ) : (
                entries.map((item) => {
                  const dateFormatted = new Date(item.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
                  return (
                    <Card key={item.id} className="p-4 bg-black/40 border-white/5 flex items-center justify-between hover:border-white/10 transition-colors">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-medium">Entrada</span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <CalendarIcon className="w-3.5 h-3.5" /> {dateFormatted}
                          </span>
                        </div>
                        <h4 className="font-bold text-foreground">{item.description}</h4>
                        {item.barber?.name && (
                          <p className="text-xs text-muted-foreground">
                            Barbeiro: <span className="text-primary font-medium">{item.barber.name}</span> (Comissão: R$ {Number(item.commission_amount).toFixed(2)})
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-muted-foreground uppercase font-bold">Valor Líquido</span>
                        <p className="text-lg font-bold text-emerald-400">+R$ {Number(item.barbershop_amount).toFixed(2)}</p>
                        <p className="text-xs text-muted-foreground">Bruto: R$ {Number(item.amount).toFixed(2)}</p>
                      </div>
                    </Card>
                  );
                })
              )
            ) : (
              expenses.length === 0 ? (
                <Card className="p-12 text-center border-dashed border-white/10 bg-white/5 rounded-2xl">
                  <ArrowDownRight className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                  <h3 className="text-lg font-bold mb-1">Nenhuma despesa registrada</h3>
                  <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                    Use o formulário ao lado para cadastrar as saídas e despesas da sua barbearia.
                  </p>
                </Card>
              ) : (
                expenses.map((item) => {
                  const dateFormatted = new Date(item.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
                  const handleDelete = deleteExpense.bind(null, item.id);
                  
                  return (
                    <Card key={item.id} className="p-4 bg-black/40 border-white/5 flex items-center justify-between hover:border-white/10 transition-colors">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-0.5 rounded font-medium flex items-center gap-1">
                            <Tag className="w-3 h-3" /> {item.category}
                          </span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <CalendarIcon className="w-3.5 h-3.5" /> {dateFormatted}
                          </span>
                        </div>
                        <h4 className="font-bold text-foreground">{item.description}</h4>
                        {item.observations && (
                          <p className="text-xs text-muted-foreground flex items-start gap-1">
                            <AlertCircle className="w-3.5 h-3.5 mt-0.5 text-yellow-500/50 shrink-0" />
                            <span className="italic">{item.observations}</span>
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <span className="text-[10px] text-muted-foreground uppercase font-bold">Valor Saída</span>
                          <p className="text-lg font-bold text-red-400">-R$ {Number(item.amount).toFixed(2)}</p>
                        </div>
                        <form action={handleDelete}>
                          <Button type="submit" variant="ghost" size="sm" className="h-9 px-2.5 text-muted-foreground hover:text-red-400 hover:bg-red-500/10 rounded-lg">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </form>
                      </div>
                    </Card>
                  );
                })
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { BARBER_LIMITS } from "@/lib/plans";

type SupabaseServer = Awaited<ReturnType<typeof createClient>>;

// Helpers
async function getShopId(supabase: SupabaseServer, userId: string): Promise<string | undefined> {
  const { data: shop } = await supabase
    .from("barbershops")
    .select("id")
    .eq("owner_id", userId)
    .single();
  return shop?.id;
}

/** true se a barbearia ainda pode ter mais um barbeiro ativo no plano atual */
async function canAddActiveBarber(supabase: SupabaseServer, shopId: string): Promise<boolean> {
  const { data: shop } = await supabase
    .from("barbershops")
    .select("plan")
    .eq("id", shopId)
    .single();
  const limit = BARBER_LIMITS[shop?.plan ?? "free"] ?? BARBER_LIMITS.free;
  if (!Number.isFinite(limit)) return true;

  const { count } = await supabase
    .from("barbers")
    .select("id", { count: "exact", head: true })
    .eq("barbershop_id", shopId)
    .eq("is_active", true);
  return (count ?? 0) < limit;
}

// --- SERVIÇOS ---
export async function createService(formData: FormData): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Não autenticado");

  const shopId = await getShopId(supabase, user.id);
  if (!shopId) throw new Error("Barbearia não encontrada");

  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const price = parseFloat(formData.get("price") as string);
  const duration = parseInt(formData.get("duration") as string, 10);

  const { error } = await supabase.from("services").insert([
    {
      barbershop_id: shopId,
      name,
      description,
      price,
      duration_minutes: duration,
    },
  ]);

  if (error) {
    console.error(error);
    throw new Error("Erro ao criar serviço");
  }

  revalidatePath("/dashboard/servicos");
  revalidatePath("/[slug]", "page"); 
}

export async function deleteService(serviceId: string): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  const shopId = await getShopId(supabase, user.id);
  
  await supabase
    .from("services")
    .delete()
    .eq("id", serviceId)
    .eq("barbershop_id", shopId); // Segurança extra

  revalidatePath("/dashboard/servicos");
  revalidatePath("/[slug]", "page");
}

// --- EQUIPE (BARBEIROS) ---
export async function inviteBarber(formData: FormData): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Não autenticado");

  const shopId = await getShopId(supabase, user.id);
  if (!shopId) throw new Error("Barbearia não encontrada");
  
  const name = formData.get("name") as string;
  const specialty = formData.get("specialty") as string;
  const services = formData.getAll("services") as string[];
  const startTime = formData.get("start_time") as string || "09:00";
  const endTime = formData.get("end_time") as string || "18:00";

  if (!(await canAddActiveBarber(supabase, shopId))) {
    redirect("/dashboard/equipe?error=limite");
  }

  const { data: newBarber, error } = await supabase.from("barbers").insert([
    {
      barbershop_id: shopId,
      name,
      specialty,
      is_active: true
    },
  ]).select("id").single();

  if (error || !newBarber) {
    console.error("❌ inviteBarber error:", error?.message, "| code:", error?.code, "| details:", error?.details);
    throw new Error(`Erro ao adicionar barbeiro: ${error?.message || "Desconhecido"}`);
  }

  const barberId = newBarber.id;

  // Convite para o barbeiro criar a conta e ver a própria agenda
  const { error: inviteError } = await supabase
    .from("barber_invites")
    .insert([{ barber_id: barberId, barbershop_id: shopId }]);
  if (inviteError) console.error("Erro ao criar convite", inviteError);

  if (services && services.length > 0) {
    const servicesToInsert = services.map(serviceId => ({
      barber_id: barberId,
      service_id: serviceId
    }));
    const { error: servicesError } = await supabase.from("barber_services").insert(servicesToInsert);
    if (servicesError) console.error("Erro ao vincular serviços", servicesError);
  }

  const availabilityToInsert = [1, 2, 3, 4, 5].map(day => ({
    barber_id: barberId,
    barbershop_id: shopId,
    day_of_week: day,
    start_time: startTime,
    end_time: endTime,
    is_active: true
  }));

  const { error: availabilityError } = await supabase.from("barber_availability").insert(availabilityToInsert);
  if (availabilityError) console.error("Erro ao vincular horários", availabilityError);

  revalidatePath("/dashboard/equipe");
  revalidatePath("/[slug]", "page");
}

export async function removeBarber(barberId: string): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  const shopId = await getShopId(supabase, user.id);
  
  await supabase
    .from("barbers")
    .delete()
    .eq("id", barberId)
    .eq("barbershop_id", shopId); 

  revalidatePath("/dashboard/equipe");
  revalidatePath("/[slug]", "page");
}

// --- FINANCEIRO (COMISSÕES, DESPESAS E FECHAMENTOS) ---

export async function updateBarberCommission(barberId: string, percentage: number): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Não autorizado");

  const shopId = await getShopId(supabase, user.id);
  if (!shopId) throw new Error("Barbearia não encontrada");

  const { error } = await supabase
    .from("barbers")
    .update({ commission_percentage: percentage })
    .eq("id", barberId)
    .eq("barbershop_id", shopId);

  if (error) {
    console.error("Erro ao atualizar comissão:", error);
    throw new Error("Erro ao atualizar comissão");
  }

  revalidatePath("/dashboard/financeiro/comissoes");
  revalidatePath("/dashboard/financeiro/barbeiros");
}

export async function updateBarberStatus(barberId: string, isActive: boolean): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Não autorizado");

  const shopId = await getShopId(supabase, user.id);
  if (!shopId) throw new Error("Barbearia não encontrada");

  if (isActive && !(await canAddActiveBarber(supabase, shopId))) {
    throw new Error("Limite de barbeiros ativos do seu plano atingido. Faça upgrade em Faturamento.");
  }

  const { error } = await supabase
    .from("barbers")
    .update({ is_active: isActive })
    .eq("id", barberId)
    .eq("barbershop_id", shopId);

  if (error) {
    console.error("Erro ao atualizar status do barbeiro:", error);
    throw new Error("Erro ao atualizar status do barbeiro");
  }

  revalidatePath("/dashboard/financeiro/comissoes");
  revalidatePath("/dashboard/equipe");
}

export async function updateAppointmentStatus(appointmentId: string, status: string): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Não autorizado");

  const shopId = await getShopId(supabase, user.id);
  if (!shopId) throw new Error("Barbearia não encontrada");

  const { error } = await supabase
    .from("appointments")
    .update({ status })
    .eq("id", appointmentId)
    .eq("barbershop_id", shopId);

  if (error) {
    console.error("Erro ao atualizar status do agendamento:", error);
    throw new Error("Erro ao atualizar status");
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/financeiro");
  revalidatePath("/dashboard/financeiro/caixa");
  revalidatePath("/dashboard/financeiro/barbeiros");
}

export async function createExpense(formData: FormData): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Não autorizado");

  const shopId = await getShopId(supabase, user.id);
  if (!shopId) throw new Error("Barbearia não encontrada");

  const description = formData.get("description") as string;
  const category = formData.get("category") as string;
  const amount = parseFloat(formData.get("amount") as string);
  const date = formData.get("date") as string;
  const observations = formData.get("observations") as string;

  const { error } = await supabase
    .from("financial_transactions")
    .insert([
      {
        barbershop_id: shopId,
        type: "saida",
        amount,
        description,
        category,
        date: new Date(date).toISOString(),
        observations,
        commission_amount: 0,
        barbershop_amount: -amount
      }
    ]);

  if (error) {
    console.error("Erro ao criar despesa:", error);
    throw new Error("Erro ao criar despesa");
  }

  revalidatePath("/dashboard/financeiro/caixa");
  revalidatePath("/dashboard/financeiro");
}

export async function deleteExpense(expenseId: string): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Não autorizado");

  const shopId = await getShopId(supabase, user.id);
  if (!shopId) throw new Error("Barbearia não encontrada");

  const { error } = await supabase
    .from("financial_transactions")
    .delete()
    .eq("id", expenseId)
    .eq("barbershop_id", shopId)
    .eq("type", "saida"); // Apenas saídas manuais podem ser deletadas

  if (error) {
    console.error("Erro ao excluir despesa:", error);
    throw new Error("Erro ao excluir despesa");
  }

  revalidatePath("/dashboard/financeiro/caixa");
  revalidatePath("/dashboard/financeiro");
}

export async function closeMonth(
  barberId: string,
  periodStart: string,
  periodEnd: string,
  appointmentsCount: number,
  totalRevenue: number,
  commissionPercentage: number,
  commissionAmount: number
): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Não autorizado");

  const shopId = await getShopId(supabase, user.id);
  if (!shopId) throw new Error("Barbearia não encontrada");

  // Verificar se já existe um fechamento consolidado para esse barbeiro e período
  const { data: existing } = await supabase
    .from("monthly_consolidations")
    .select("id")
    .eq("barbershop_id", shopId)
    .eq("barber_id", barberId)
    .eq("period_start", periodStart)
    .eq("period_end", periodEnd)
    .maybeSingle();

  if (existing) {
    const { error } = await supabase
      .from("monthly_consolidations")
      .update({
        appointments_count: appointmentsCount,
        total_revenue: totalRevenue,
        commission_percentage: commissionPercentage,
        commission_amount: commissionAmount,
        status: "pago",
        signature_date: new Date().toISOString()
      })
      .eq("id", existing.id);

    if (error) {
      console.error("Erro ao atualizar fechamento:", error);
      throw new Error("Erro ao atualizar fechamento");
    }
  } else {
    const { error } = await supabase
      .from("monthly_consolidations")
      .insert([
        {
          barbershop_id: shopId,
          barber_id: barberId,
          period_start: periodStart,
          period_end: periodEnd,
          appointments_count: appointmentsCount,
          total_revenue: totalRevenue,
          commission_percentage: commissionPercentage,
          commission_amount: commissionAmount,
          status: "pago",
          signature_date: new Date().toISOString()
        }
      ]);

    if (error) {
      console.error("Erro ao criar fechamento:", error);
      throw new Error("Erro ao criar fechamento");
    }
  }

  revalidatePath("/dashboard/financeiro/barbeiros");
}

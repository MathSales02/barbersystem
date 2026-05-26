import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { MyAppointments } from "@/components/my-appointments";

export const revalidate = 0; // Garantir dados sempre atualizados

export default async function MyAppointmentsPage() {
  const supabase = await createClient();
  
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login?redirect=/meus-agendamentos");
  }

  // Buscar os agendamentos do cliente no banco
  const { data: appointments, error: appointmentsError } = await supabase
    .from("appointments")
    .select(`
      id,
      start_time,
      end_time,
      status,
      service:services(name, price, duration_minutes),
      barber:barbers(name),
      barbershop:barbershops(name, slug, address)
    `)
    .eq("client_id", user.id)
    .order("start_time", { ascending: false });

  if (appointmentsError) {
    console.error("❌ ERRO AO BUSCAR AGENDAMENTOS:", appointmentsError);
  }

  // Puxar o nome do usuário
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .single();

  const userName = profile?.full_name || user.user_metadata?.full_name || user.email?.split("@")[0] || "Cliente";

  return (
    <MyAppointments
      initialAppointments={(appointments as any) || []}
      userName={userName}
      userEmail={user.email || ""}
    />
  );
}

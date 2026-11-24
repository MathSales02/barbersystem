"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Scissors, User, AlertTriangle, Plus, LogOut, CheckCircle, XCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cancelAppointment } from "@/app/actions/appointments";
import { logout } from "@/app/actions/auth";
import Link from "next/link";

interface Appointment {
  id: string;
  start_time: string;
  end_time: string;
  status: "pendente" | "confirmado" | "cancelado" | "concluido";
  service: {
    name: string;
    price: number;
    duration_minutes: number;
  } | null;
  barber: {
    name: string;
  } | null;
  barbershop: {
    name: string;
    slug: string;
    address: string | null;
  } | null;
}

interface MyAppointmentsProps {
  initialAppointments: Appointment[];
  userName: string;
  userEmail: string;
}

export function MyAppointments({ initialAppointments, userName, userEmail }: MyAppointmentsProps) {
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [activeTab, setActiveTab] = useState<"ativos" | "historico">("ativos");
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const now = new Date();

  // Filtra agendamentos ativos: futuro e não cancelado/concluido
  const activeAppointments = appointments.filter(app => {
    const startTime = new Date(app.start_time);
    return startTime >= now && (app.status === "pendente" || app.status === "confirmado");
  });

  // Filtra histórico: passado ou cancelado/concluido
  const historyAppointments = appointments.filter(app => {
    const startTime = new Date(app.start_time);
    return startTime < now || app.status === "cancelado" || app.status === "concluido";
  });

  async function handleCancel(id: string) {
    setLoadingId(id);
    try {
      await cancelAppointment(id);
      // Atualiza estado local para feedback visual instantâneo
      setAppointments(prev =>
        prev.map(app => (app.id === id ? { ...app, status: "cancelado" as const } : app))
      );
      setCancellingId(null);
    } catch (err) {
      alert("Não foi possível cancelar o agendamento. Tente novamente.");
    } finally {
      setLoadingId(null);
    }
  }

  function formatDateTime(isoString: string) {
    const date = new Date(isoString);
    const dateStr = date.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
    const timeStr = date.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
    // Capitalizar a primeira letra do dia da semana
    return {
      date: dateStr.charAt(0).toUpperCase() + dateStr.slice(1),
      time: timeStr,
    };
  }

  const getStatusBadge = (status: Appointment["status"]) => {
    const styles = {
      confirmado: "text-green-400 bg-green-500/10 border-green-500/20",
      pendente: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
      cancelado: "text-red-400 bg-red-500/10 border-red-500/20",
      concluido: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    };

    const labels = {
      confirmado: "Confirmado",
      pendente: "Pendente",
      cancelado: "Cancelado",
      concluido: "Concluído",
    };

    return (
      <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden pb-20">
      {/* Background Decorativo */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto px-4 pt-12 relative z-10 space-y-8">
        {/* Header da Área do Cliente */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/5">
          <div>
            <span className="text-primary font-medium text-sm tracking-wider uppercase">Área do Cliente</span>
            <h1 className="text-3xl md:text-4xl font-bold font-heading mt-1">Olá, {userName} ✨</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Aqui você gerencia seus horários e histórico de agendamentos.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Link href="/barbearias">
              <Button variant="primary" className="shadow-[0_0_15px_rgba(212,175,55,0.15)] flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Novo Agendamento
              </Button>
            </Link>
            
            <form action={logout}>
              <Button type="submit" variant="ghost" className="text-muted-foreground hover:text-red-400 hover:bg-red-500/10">
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </form>
          </div>
        </div>

        {/* Abas de Navegação */}
        <div className="flex border-b border-white/5 gap-4">
          <button
            onClick={() => setActiveTab("ativos")}
            className={`pb-3 font-medium text-sm transition-all relative ${
              activeTab === "ativos" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Próximos Agendamentos ({activeAppointments.length})
            {activeTab === "ativos" && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
              />
            )}
          </button>
          <button
            onClick={() => setActiveTab("historico")}
            className={`pb-3 font-medium text-sm transition-all relative ${
              activeTab === "historico" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Histórico ({historyAppointments.length})
            {activeTab === "historico" && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
              />
            )}
          </button>
        </div>

        {/* Lista de Agendamentos */}
        <div className="space-y-4">
          <AnimatePresence mode="wait">
            {activeTab === "ativos" ? (
              <motion.div
                key="ativos-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {activeAppointments.length === 0 ? (
                  <Card className="p-12 text-center border-dashed border-white/10 bg-white/5 backdrop-blur-md rounded-2xl">
                    <Calendar className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
                    <h3 className="text-lg font-bold mb-1">Nenhum agendamento futuro</h3>
                    <p className="text-muted-foreground text-sm max-w-sm mx-auto mb-6">
                      Você não tem nenhum horário marcado para os próximos dias. Que tal agendar agora?
                    </p>
                    <Link href="/barbearias">
                      <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/10">
                        Agendar Horário
                      </Button>
                    </Link>
                  </Card>
                ) : (
                  activeAppointments.map(app => {
                    const formatted = formatDateTime(app.start_time);
                    const isConfirmingCancel = cancellingId === app.id;

                    return (
                      <motion.div
                        key={app.id}
                        layout
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        className="glass-card p-6 rounded-2xl hover:border-white/10 transition-colors flex flex-col md:flex-row justify-between gap-6"
                      >
                        <div className="space-y-4 flex-1">
                          <div className="flex items-start justify-between gap-4">
                            <span className="font-bold text-lg truncate flex-1" title={app.barbershop?.name || "Barbearia"}>
                              {app.barbershop?.name || "Barbearia"}
                            </span>
                            <div className="shrink-0 mt-1">
                              {getStatusBadge(app.status)}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-muted-foreground min-w-0">
                            <div className="flex items-start gap-2.5 min-w-0">
                              <Scissors className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                              <span className="text-foreground font-medium line-clamp-2" title={app.service?.name}>
                                {app.service?.name || "Serviço"} ({app.service?.duration_minutes} min)
                              </span>
                            </div>
                            <div className="flex items-start gap-2.5 min-w-0">
                              <User className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                              <span className="line-clamp-2">Profissional: <strong className="text-foreground">{app.barber?.name || "Qualquer um"}</strong></span>
                            </div>
                            <div className="flex items-center gap-2.5">
                              <Calendar className="w-4 h-4 text-primary shrink-0" />
                              <span>{formatted.date}</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                              <Clock className="w-4 h-4 text-primary shrink-0" />
                              <span className="text-primary font-bold text-base">{formatted.time}</span>
                            </div>
                            {app.barbershop?.address && (
                              <div className="flex items-start gap-2.5 sm:col-span-2 min-w-0">
                                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                <span className="line-clamp-2" title={app.barbershop.address}>{app.barbershop.address}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-col justify-between items-end gap-4 border-t md:border-t-0 border-white/5 pt-4 md:pt-0">
                          <div className="text-right hidden md:block">
                            <span className="text-xs text-muted-foreground">Valor do serviço</span>
                            <p className="text-xl font-bold text-primary">R$ {Number(app.service?.price || 0).toFixed(2)}</p>
                          </div>

                          <div className="w-full md:w-auto flex items-center gap-2 justify-end">
                            <div className="md:hidden flex items-center gap-1.5 mr-auto">
                              <span className="text-xs text-muted-foreground">Valor:</span>
                              <strong className="text-primary">R$ {Number(app.service?.price || 0).toFixed(2)}</strong>
                            </div>

                            <AnimatePresence mode="wait">
                              {isConfirmingCancel ? (
                                <motion.div
                                  key="confirm-cancel"
                                  initial={{ opacity: 0, scale: 0.95 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={{ opacity: 0, scale: 0.95 }}
                                  className="flex items-center gap-2"
                                >
                                  <span className="text-xs text-red-400 flex items-center gap-1">
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    Confirmar?
                                  </span>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleCancel(app.id)}
                                    disabled={loadingId === app.id}
                                    className="h-8 px-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 font-bold"
                                  >
                                    Sim
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => setCancellingId(null)}
                                    disabled={loadingId === app.id}
                                    className="h-8 px-3 hover:bg-white/5"
                                  >
                                    Não
                                  </Button>
                                </motion.div>
                              ) : (
                                <motion.div
                                  key="normal-cancel"
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  exit={{ opacity: 0 }}
                                >
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => setCancellingId(app.id)}
                                    className="h-9 px-4 text-muted-foreground hover:text-red-400 hover:bg-red-500/5"
                                  >
                                    Cancelar Horário
                                  </Button>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </motion.div>
            ) : (
              <motion.div
                key="historico-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {historyAppointments.length === 0 ? (
                  <Card className="p-12 text-center border-dashed border-white/10 bg-white/5 backdrop-blur-md rounded-2xl">
                    <Calendar className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
                    <h3 className="text-lg font-bold mb-1">Nenhum histórico disponível</h3>
                    <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                      Você ainda não concluiu ou cancelou nenhum agendamento neste sistema.
                    </p>
                  </Card>
                ) : (
                  historyAppointments.map(app => {
                    const formatted = formatDateTime(app.start_time);
                    return (
                      <div
                        key={app.id}
                        className="glass-card p-6 rounded-2xl border-white/5 opacity-70 hover:opacity-90 transition-opacity flex flex-col md:flex-row justify-between gap-6"
                      >
                        <div className="space-y-3 flex-1">
                          <div className="flex items-start justify-between gap-4">
                            <span className="font-bold text-base text-muted-foreground truncate flex-1" title={app.barbershop?.name}>
                              {app.barbershop?.name || "Barbearia"}
                            </span>
                            <div className="shrink-0">
                              {getStatusBadge(app.status)}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-muted-foreground min-w-0">
                            <div className="flex items-start gap-2 min-w-0">
                              <Scissors className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                              <span className="line-clamp-2">{app.service?.name || "Serviço"}</span>
                            </div>
                            <div className="flex items-start gap-2 min-w-0">
                              <User className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                              <span className="line-clamp-2">Prof.: {app.barber?.name || "Qualquer um"}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">{formatted.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">{formatted.time}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex md:flex-col justify-between md:justify-center items-end shrink-0 gap-2 border-t md:border-t-0 border-white/5 pt-3 md:pt-0">
                          <div className="text-right">
                            <span className="text-[10px] text-muted-foreground">Valor pago</span>
                            <p className="text-base font-bold text-muted-foreground">R$ {Number(app.service?.price || 0).toFixed(2)}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

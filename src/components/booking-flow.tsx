"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ChevronLeft, ChevronRight, CheckCircle, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface Service {
  id: string;
  name: string;
  price: number;
  duration_minutes: number;
  description?: string;
}

interface Barber {
  id: string;
  name: string;
  specialty?: string;
}

interface BookingFlowProps {
  services: Service[];
  barbers: Barber[];
  barbershopId: string;
  slug: string;
}

const MONTHS = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
const DAYS_SHORT = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];

export function BookingFlow({ services, barbers, barbershopId, slug }: BookingFlowProps) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [slots, setSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [booking, setBooking] = useState(false);
  const [done, setDone] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  // Calendário
  const today = new Date();
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [calYear, setCalYear] = useState(today.getFullYear());

  function getDaysInMonth(month: number, year: number) {
    return new Date(year, month + 1, 0).getDate();
  }

  function getFirstDayOfMonth(month: number, year: number) {
    return new Date(year, month, 1).getDay();
  }

  async function handleDateSelect(day: number) {
    const date = new Date(calYear, calMonth, day);
    if (date < today && date.toDateString() !== today.toDateString()) return;
    
    setSelectedDate(date);
    setSelectedSlot(null);
    setSlots([]);

    if (!selectedBarber) return;

    const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setLoadingSlots(true);
    try {
      const params = new URLSearchParams({
        barber_id: selectedBarber.id,
        barbershop_id: barbershopId,
        service_id: selectedService?.id ?? "",
        date: dateStr,
      });
      const res = await fetch(`/api/availability?${params.toString()}`);
      const data = await res.json();
      setSlots(data.slots || []);
    } finally {
      setLoadingSlots(false);
    }
  }

  async function handleBook() {
    if (!selectedService || !selectedBarber || !selectedDate || !selectedSlot) return;
    setBooking(true);
    setBookingError(null);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          barbershop_id: barbershopId,
          barber_id: selectedBarber.id,
          service_id: selectedService.id,
          start_time: selectedSlot,
        }),
      });

      if (res.status === 401) {
        router.push(`/login?redirect=/${slug}`);
        return;
      }

      if (res.ok) {
        setDone(true);
      } else {
        const data = await res.json().catch(() => ({}));
        setBookingError(data.error || "Não foi possível agendar. Tente outro horário.");
      }
    } catch {
      setBookingError("Erro de conexão. Tente novamente.");
    } finally {
      setBooking(false);
    }
  }

  if (done) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-6 animate-bounce">
          <CheckCircle className="w-10 h-10 text-green-400" />
        </div>
        <h2 className="text-3xl font-bold font-heading mb-3">Agendamento Confirmado!</h2>
        <p className="text-muted-foreground mb-2">
          <strong className="text-foreground">{selectedService?.name}</strong> com{" "}
          <strong className="text-foreground">{selectedBarber?.name}</strong>
        </p>
        <p className="text-primary font-medium text-lg mb-8">
          {selectedDate?.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}{" "}
          às {selectedSlot ? new Date(selectedSlot).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" }) : ""}
        </p>
        <Button variant="outline" onClick={() => { setDone(false); setStep(1); setSelectedService(null); setSelectedBarber(null); setSelectedDate(null); setSelectedSlot(null); }}>
          Fazer Novo Agendamento
        </Button>
      </div>
    );
  }

  const daysInMonth = getDaysInMonth(calMonth, calYear);
  const firstDay = getFirstDayOfMonth(calMonth, calYear);

  return (
    <div className="space-y-8">
      {/* Progress Steps */}
      <div className="flex items-center gap-2 justify-center">
        {["Serviço", "Barbeiro", "Data & Hora", "Confirmar"].map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`flex items-center gap-2 transition-all ${step > i + 1 ? "text-green-400" : step === i + 1 ? "text-primary" : "text-muted-foreground"}`}>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border transition-all ${step > i + 1 ? "bg-green-500/20 border-green-500/50" : step === i + 1 ? "bg-primary/20 border-primary" : "bg-white/5 border-white/10"}`}>
                {step > i + 1 ? <CheckCircle className="w-4 h-4" /> : i + 1}
              </div>
              <span className="text-xs hidden sm:block font-medium">{s}</span>
            </div>
            {i < 3 && <div className="w-8 h-px bg-white/10" />}
          </div>
        ))}
      </div>

      {/* Step 1: Serviço */}
      {step === 1 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold font-heading">Escolha o Serviço</h2>
          {services.length === 0 ? (
            <Card className="p-8 text-center text-muted-foreground border-dashed border-white/10 bg-white/5">
              Nenhum serviço cadastrado ainda.
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {services.map(s => (
                <button
                  key={s.id}
                  onClick={() => { setSelectedService(s); setStep(2); }}
                  className={`text-left p-4 rounded-xl border transition-all hover:border-primary/50 ${selectedService?.id === s.id ? "border-primary bg-primary/5" : "border-white/10 bg-black/40"}`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-bold">{s.name}</span>
                    <span className="text-primary font-bold">R$ {Number(s.price).toFixed(2)}</span>
                  </div>
                  {s.description && <p className="text-xs text-muted-foreground mb-2">{s.description}</p>}
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" /> {s.duration_minutes} min
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Step 2: Barbeiro */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <button onClick={() => setStep(1)} className="text-muted-foreground hover:text-foreground transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold font-heading">Escolha o Barbeiro</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {/* Qualquer */}
            <button
              onClick={() => { setSelectedBarber({ id: "any", name: "Qualquer um" }); setStep(3); }}
              className={`p-4 rounded-xl border transition-all hover:border-primary/50 flex flex-col items-center text-center ${selectedBarber?.id === "any" ? "border-primary bg-primary/5" : "border-white/10 bg-black/40"}`}
            >
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-3 text-xl">✂️</div>
              <span className="font-medium text-sm">Qualquer um</span>
              <span className="text-xs text-muted-foreground mt-1">Mais horários</span>
            </button>
            {barbers.map(b => (
              <button
                key={b.id}
                onClick={() => { setSelectedBarber(b); setStep(3); }}
                className={`p-4 rounded-xl border transition-all hover:border-primary/50 flex flex-col items-center text-center ${selectedBarber?.id === b.id ? "border-primary bg-primary/5" : "border-white/10 bg-black/40"}`}
              >
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-3 text-xl font-bold uppercase">
                  {b.name.charAt(0)}
                </div>
                <span className="font-medium text-sm">{b.name}</span>
                {b.specialty && <span className="text-xs text-primary mt-1">{b.specialty}</span>}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 3: Data & Hora */}
      {step === 3 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <button onClick={() => setStep(2)} className="text-muted-foreground hover:text-foreground transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold font-heading">Escolha a Data</h2>
          </div>

          <Card className="p-4 bg-black/40 border-white/10">
            {/* Cabeçalho do mês */}
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => { if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1); } else { setCalMonth(m => m - 1); } }}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-bold">{MONTHS[calMonth]} {calYear}</span>
              <button
                onClick={() => { if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1); } else { setCalMonth(m => m + 1); } }}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Dias da semana */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {DAYS_SHORT.map(d => (
                <div key={d} className="text-center text-xs text-muted-foreground font-medium py-1">{d}</div>
              ))}
            </div>

            {/* Dias do mês */}
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const date = new Date(calYear, calMonth, day);
                const isPast = date < new Date(today.toDateString());
                const isSelected = selectedDate?.getDate() === day && selectedDate?.getMonth() === calMonth;
                const isToday = date.toDateString() === today.toDateString();

                return (
                  <button
                    key={day}
                    disabled={isPast}
                    onClick={() => handleDateSelect(day)}
                    className={`aspect-square rounded-lg text-sm font-medium transition-all ${
                      isPast ? "text-muted-foreground/30 cursor-not-allowed"
                      : isSelected ? "bg-primary text-black"
                      : isToday ? "border border-primary/50 text-primary hover:bg-primary/10"
                      : "hover:bg-white/10"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </Card>

          {/* Slots de horário */}
          {selectedDate && (
            <div className="space-y-3">
              <h3 className="font-medium flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                Horários disponíveis em {selectedDate.toLocaleDateString("pt-BR", { day: "numeric", month: "long" })}
              </h3>
              {loadingSlots ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="w-6 h-6 animate-spin text-primary" />
                </div>
              ) : slots.length === 0 ? (
                <Card className="p-6 text-center text-muted-foreground bg-black/40 border-white/10">
                  Nenhum horário disponível neste dia.{" "}
                  {selectedBarber?.id === "any" ? "" : "Tente outro barbeiro ou data."}
                </Card>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                  {slots.map(slot => {
                    const time = new Date(slot).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" });
                    return (
                      <button
                        key={slot}
                        onClick={() => { setSelectedSlot(slot); setStep(4); }}
                        className={`py-2 px-3 rounded-lg border text-sm font-medium transition-all hover:border-primary/50 ${selectedSlot === slot ? "border-primary bg-primary/10 text-primary" : "border-white/10 bg-black/40"}`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Step 4: Confirmação */}
      {step === 4 && selectedService && selectedBarber && selectedDate && selectedSlot && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <button onClick={() => setStep(3)} className="text-muted-foreground hover:text-foreground transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold font-heading">Confirmar Agendamento</h2>
          </div>

          <Card className="p-6 bg-black/40 border-primary/30 space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-white/10">
              <span className="text-muted-foreground text-sm">Serviço</span>
              <span className="font-bold">{selectedService.name}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-white/10">
              <span className="text-muted-foreground text-sm">Barbeiro</span>
              <span className="font-bold">{selectedBarber.name}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-white/10">
              <span className="text-muted-foreground text-sm">Data</span>
              <span className="font-bold">{selectedDate.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-white/10">
              <span className="text-muted-foreground text-sm">Horário</span>
              <span className="font-bold text-primary">{new Date(selectedSlot).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" })}</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-muted-foreground text-sm">Total</span>
              <span className="font-bold text-xl text-primary">R$ {Number(selectedService.price).toFixed(2)}</span>
            </div>
          </Card>

          {bookingError && (
            <div className="p-3 rounded-md bg-red-500/10 border border-red-500/20 text-red-500 text-sm text-center">
              {bookingError}
            </div>
          )}

          <Button
            onClick={handleBook}
            disabled={booking}
            variant="primary"
            className="w-full h-14 text-lg shadow-[0_0_30px_rgba(212,175,55,0.2)]"
          >
            {booking ? (
              <span className="flex items-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                Confirmando...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Confirmar Agendamento
              </span>
            )}
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            Você precisará estar logado para finalizar. Se não tiver conta, será redirecionado para criar uma.
          </p>
        </div>
      )}
    </div>
  );
}

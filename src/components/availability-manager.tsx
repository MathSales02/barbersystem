"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Check, X } from "lucide-react";

const DAYS = [
  { label: "Dom", value: 0 },
  { label: "Seg", value: 1 },
  { label: "Ter", value: 2 },
  { label: "Qua", value: 3 },
  { label: "Qui", value: 4 },
  { label: "Sex", value: 5 },
  { label: "Sáb", value: 6 },
];

const TIMES = [
  "08:00", "09:00", "10:00", "11:00", "12:00",
  "13:00", "14:00", "15:00", "16:00", "17:00", "18:00",
];

interface Barber {
  id: string;
  name: string;
  specialty: string | null;
}

interface Availability {
  day_of_week: number;
  start_time: string;
  end_time: string;
  is_active: boolean;
}

interface AvailabilityManagerProps {
  barbers: Barber[];
  barbershopId: string;
  initialAvailability: Record<string, Availability[]>;
}

export function AvailabilityManager({ barbers, barbershopId, initialAvailability }: AvailabilityManagerProps) {
  const [selectedBarber, setSelectedBarber] = useState<string>(barbers[0]?.id || "");
  const [availability, setAvailability] = useState(initialAvailability);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const currentAvail = availability[selectedBarber] || DAYS.map(d => ({
    day_of_week: d.value,
    start_time: "08:00",
    end_time: "18:00",
    is_active: d.value >= 1 && d.value <= 6, // Seg-Sab ativo por padrão
  }));

  function toggleDay(dayValue: number) {
    setAvailability(prev => {
      const current = prev[selectedBarber] || currentAvail;
      return {
        ...prev,
        [selectedBarber]: current.map(d =>
          d.day_of_week === dayValue ? { ...d, is_active: !d.is_active } : d
        ),
      };
    });
  }

  function updateTime(dayValue: number, field: "start_time" | "end_time", value: string) {
    setAvailability(prev => {
      const current = prev[selectedBarber] || currentAvail;
      return {
        ...prev,
        [selectedBarber]: current.map(d =>
          d.day_of_week === dayValue ? { ...d, [field]: value } : d
        ),
      };
    });
  }

  async function saveAvailability() {
    setSaving(true);
    try {
      const res = await fetch("/api/availability", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          barber_id: selectedBarber,
          barbershop_id: barbershopId,
          availability: currentAvail,
        }),
      });
      if (res.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Seletor de Barbeiro */}
      {barbers.length > 1 && (
        <div className="flex gap-3 flex-wrap">
          {barbers.map(b => (
            <button
              key={b.id}
              onClick={() => setSelectedBarber(b.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                selectedBarber === b.id
                  ? "bg-primary text-black border-primary"
                  : "bg-white/5 border-white/10 hover:border-primary/50"
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>
      )}

      {/* Grade de Disponibilidade */}
      <div className="space-y-3">
        {DAYS.map(day => {
          const dayAvail = currentAvail.find(d => d.day_of_week === day.value) || {
            day_of_week: day.value,
            start_time: "08:00",
            end_time: "18:00",
            is_active: false,
          };

          return (
            <Card
              key={day.value}
              className={`p-4 border transition-all ${
                dayAvail.is_active
                  ? "bg-primary/5 border-primary/30"
                  : "bg-black/40 border-white/10 opacity-60"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {/* Cabeçalho do Dia (Mobile: Flex horizontal, Desktop: Apenas o botão) */}
                <div className="flex items-center justify-between sm:justify-start">
                  <button
                    onClick={() => toggleDay(day.value)}
                    className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm transition-all shrink-0 ${
                      dayAvail.is_active
                        ? "bg-primary text-black"
                        : "bg-white/10 text-muted-foreground"
                    }`}
                  >
                    {day.label}
                  </button>
                  {/* Status texto no mobile */}
                  <span className="sm:hidden text-sm font-medium text-muted-foreground">
                    {dayAvail.is_active ? "Trabalha" : "Folga"}
                  </span>
                </div>

                {/* Horários */}
                {dayAvail.is_active ? (
                  <div className="flex flex-1 items-center gap-2 bg-black/40 rounded-lg p-2 border border-white/5 w-full">
                    <Clock className="w-4 h-4 text-primary shrink-0 ml-1 hidden sm:block" />
                    <select
                      value={dayAvail.start_time}
                      onChange={e => updateTime(day.value, "start_time", e.target.value)}
                      className="bg-transparent border-none outline-none text-sm flex-1 focus:ring-0 text-center sm:text-left text-white"
                    >
                      {TIMES.slice(0, -1).map(t => (
                        <option key={t} value={t} className="bg-black text-white">{t}</option>
                      ))}
                    </select>
                    <span className="text-muted-foreground text-xs font-medium uppercase tracking-wider px-2">até</span>
                    <select
                      value={dayAvail.end_time}
                      onChange={e => updateTime(day.value, "end_time", e.target.value)}
                      className="bg-transparent border-none outline-none text-sm flex-1 focus:ring-0 text-center sm:text-right text-white"
                    >
                      {TIMES.slice(1).map(t => (
                        <option key={t} value={t} className="bg-black text-white">{t}</option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <span className="hidden sm:block text-sm text-muted-foreground flex-1">Dia de descanso</span>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      <Button
        onClick={saveAvailability}
        disabled={saving || !selectedBarber}
        variant="primary"
        className="w-full"
      >
        {saving ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-black/40 border-t-black rounded-full animate-spin" />
            Salvando...
          </span>
        ) : saved ? (
          <span className="flex items-center gap-2"><Check className="w-4 h-4" /> Salvo!</span>
        ) : (
          "Salvar Disponibilidade"
        )}
      </Button>
    </div>
  );
}

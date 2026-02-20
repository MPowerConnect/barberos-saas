import { useState } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockProfessionals, mockAppointments, mockServices } from "@/lib/mock-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Plus } from "lucide-react";
import { format, addDays, subDays } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function Agenda() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const hours = Array.from({ length: 11 }, (_, i) => i + 9); // 9h to 19h

  const getAppointmentsForProfAndHour = (profId: string, hour: number) => {
    return mockAppointments.filter(apt => 
      apt.professionalId === profId && 
      apt.startTime.getHours() === hour &&
      apt.startTime.getDate() === currentDate.getDate()
    );
  };

  const getTopPosition = (date: Date) => {
    const minutes = date.getMinutes();
    return `${(minutes / 60) * 100}%`;
  };

  const getHeight = (start: Date, end: Date) => {
    const diffInMinutes = (end.getTime() - start.getTime()) / (1000 * 60);
    return `${(diffInMinutes / 60) * 100}%`;
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6 h-[calc(100vh-8rem)]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Agenda</h1>
            <p className="text-muted-foreground mt-1">Gerencie os horários e profissionais.</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Novo Agendamento
          </Button>
        </div>

        <Card className="flex-1 flex flex-col overflow-hidden bg-card border-card-border shadow-sm">
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 bg-muted p-1 rounded-md">
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setCurrentDate(subDays(currentDate, 1))}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 font-medium">
                  Hoje
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setCurrentDate(addDays(currentDate, 1))}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <CalendarIcon className="h-5 w-5 text-primary" />
                {format(currentDate, "EEEE, d 'de' MMMM", { locale: ptBR })}
              </h2>
            </div>
          </div>

          <div className="flex-1 overflow-auto bg-muted/10">
            <div className="min-w-[800px]">
              {/* Header Row (Professionals) */}
              <div className="flex border-b sticky top-0 bg-card z-20 shadow-sm">
                <div className="w-20 border-r flex items-center justify-center bg-muted/30">
                  <span className="text-xs font-medium text-muted-foreground">Horário</span>
                </div>
                {mockProfessionals.map(prof => (
                  <div key={prof.id} className="flex-1 border-r last:border-r-0 p-3 flex flex-col items-center justify-center gap-2">
                    <Avatar className="h-10 w-10 border-2 border-background shadow-sm">
                      <AvatarImage src={prof.avatar} />
                      <AvatarFallback>{prof.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="text-center">
                      <div className="text-sm font-semibold">{prof.name}</div>
                      <div className="text-xs text-muted-foreground">{prof.role}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Grid */}
              <div className="relative">
                {hours.map(hour => (
                  <div key={hour} className="flex group">
                    <div className="w-20 border-r border-b bg-muted/10 p-2 text-right">
                      <span className="text-xs font-medium text-muted-foreground">
                        {`${hour.toString().padStart(2, '0')}:00`}
                      </span>
                    </div>
                    {mockProfessionals.map(prof => (
                      <div key={`${hour}-${prof.id}`} className="flex-1 border-r border-b last:border-r-0 relative h-[80px] bg-card hover:bg-muted/30 transition-colors">
                        {/* Half hour divider */}
                        <div className="absolute top-1/2 left-0 right-0 border-t border-dashed border-border/50"></div>
                        
                        {/* Appointments */}
                        {getAppointmentsForProfAndHour(prof.id, hour).map(apt => {
                          const service = mockServices.find(s => s.id === apt.serviceId);
                          return (
                            <div 
                              key={apt.id}
                              className={`absolute left-1 right-1 rounded-md p-2 border shadow-sm flex flex-col justify-between overflow-hidden cursor-move transition-transform hover:scale-[1.02] hover:shadow-md z-10 ${
                                apt.status === 'completed' 
                                  ? 'bg-muted border-muted-foreground/20 text-muted-foreground opacity-70' 
                                  : 'bg-primary/10 border-primary/20 text-primary-foreground'
                              }`}
                              style={{
                                top: getTopPosition(apt.startTime),
                                height: `calc(${getHeight(apt.startTime, apt.endTime)} - 4px)`,
                                backgroundColor: apt.status !== 'completed' ? `var(--${prof.color.replace('bg-', '')})` : undefined,
                              }}
                            >
                              <div className="flex justify-between items-start">
                                <span className={`text-xs font-bold truncate ${apt.status !== 'completed' ? 'text-foreground' : ''}`}>
                                  {apt.clientName}
                                </span>
                              </div>
                              <span className={`text-[10px] truncate ${apt.status !== 'completed' ? 'text-foreground/80' : ''}`}>
                                {service?.name}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
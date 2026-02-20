import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mockServices, mockAssignments, mockProfessionals } from "@/lib/mock-data";
import { Plus, Scissors, Clock, DollarSign, MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export default function Services() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Serviços</h1>
            <p className="text-muted-foreground mt-1">Catálogo de serviços e precificação por profissional.</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Adicionar Serviço
          </Button>
        </div>

        <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-[300px]">Serviço</TableHead>
                <TableHead>Preço Base</TableHead>
                <TableHead>Duração Base</TableHead>
                <TableHead>Profissionais Habilitados</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockServices.map((service) => {
                const assignedProfs = mockAssignments.filter(a => a.serviceId === service.id);
                
                return (
                  <TableRow key={service.id} className="group hover:bg-muted/30">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="bg-primary/10 p-2 rounded-lg text-primary">
                          <Scissors className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="font-medium">{service.name}</div>
                          <div className="text-xs text-muted-foreground truncate max-w-[200px]">{service.description}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-sm">
                        <DollarSign className="h-3.5 w-3.5 text-muted-foreground" />
                        R$ {service.basePrice.toFixed(2)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-sm">
                        <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                        {service.baseDuration} min
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex -space-x-2 overflow-hidden">
                        <TooltipProvider>
                          {assignedProfs.map((assignment, i) => {
                            const prof = mockProfessionals.find(p => p.id === assignment.professionalId);
                            if (!prof) return null;
                            return (
                              <Tooltip key={i}>
                                <TooltipTrigger asChild>
                                  <Avatar className="inline-block h-8 w-8 border-2 border-card hover:z-10 transition-transform hover:scale-110">
                                    <AvatarImage src={prof.avatar} />
                                    <AvatarFallback>{prof.name.charAt(0)}</AvatarFallback>
                                  </Avatar>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>{prof.name} - R$ {assignment.price.toFixed(2)}</p>
                                </TooltipContent>
                              </Tooltip>
                            );
                          })}
                        </TooltipProvider>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </DashboardLayout>
  );
}
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { mockProfessionals, mockServices } from "@/lib/mock-data";
import { Plus, MoreVertical, Edit2, Trash2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function Professionals() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Profissionais</h1>
            <p className="text-muted-foreground mt-1">Gerencie sua equipe e os serviços que cada um realiza.</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Novo Profissional
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mockProfessionals.map(prof => (
            <Card key={prof.id} className="overflow-hidden group hover:shadow-md transition-shadow">
              <div className={`h-24 ${prof.color} opacity-20`}></div>
              <CardContent className="p-6 pt-0 relative">
                <div className="flex justify-between items-start">
                  <Avatar className="h-20 w-20 border-4 border-background shadow-sm -mt-10 mb-4">
                    <AvatarImage src={prof.avatar} />
                    <AvatarFallback>{prof.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="mt-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4 text-muted-foreground" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="gap-2"><Edit2 className="h-4 w-4" /> Editar Perfil</DropdownMenuItem>
                        <DropdownMenuItem className="gap-2"><Plus className="h-4 w-4" /> Atribuir Serviço</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive gap-2"><Trash2 className="h-4 w-4" /> Excluir</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold">{prof.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{prof.role}</p>
                
                <div className="space-y-3">
                  <div className="text-sm font-medium">Serviços Realizados ({prof.services.length})</div>
                  <div className="flex flex-wrap gap-2">
                    {prof.services.map(sId => {
                      const service = mockServices.find(s => s.id === sId);
                      return service ? (
                        <Badge key={sId} variant="secondary" className="bg-muted hover:bg-muted/80 text-xs font-normal">
                          {service.name}
                        </Badge>
                      ) : null;
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
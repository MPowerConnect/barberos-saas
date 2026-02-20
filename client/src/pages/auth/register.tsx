import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Scissors } from "lucide-react";

export default function Register() {
  const [, setLocation] = useLocation();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 py-10">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center">
          <div className="bg-primary/10 text-primary p-3 rounded-2xl mb-4">
            <Scissors className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Criar Conta</h1>
          <p className="text-muted-foreground mt-2">Cadastre sua barbearia no BarberOS</p>
        </div>

        <Card className="border-border/50 shadow-xl shadow-black/5">
          <CardHeader>
            <CardTitle>Dados da Empresa</CardTitle>
            <CardDescription>Crie seu painel administrativo em segundos.</CardDescription>
          </CardHeader>
          <form onSubmit={handleRegister}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="companyName">Nome da Barbearia</Label>
                <Input id="companyName" placeholder="Ex: Vintage Barber" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ownerName">Seu Nome</Label>
                <Input id="ownerName" placeholder="João Silva" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Corporativo</Label>
                <Input id="email" type="email" placeholder="admin@barbearia.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Senha Segura</Label>
                <Input id="password" type="password" required />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4 mt-2">
              <Button type="submit" className="w-full h-11 text-base font-medium">Cadastrar e Acessar</Button>
              <div className="text-center text-sm text-muted-foreground">
                Já possui conta?{" "}
                <Link href="/login">
                  <a className="font-semibold text-primary hover:underline">Fazer login</a>
                </Link>
              </div>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
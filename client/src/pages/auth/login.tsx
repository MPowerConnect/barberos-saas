import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Scissors } from "lucide-react";

export default function Login() {
  const [, setLocation] = useLocation();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login and redirect
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center">
          <div className="bg-primary/10 text-primary p-3 rounded-2xl mb-4">
            <Scissors className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">BarberOS</h1>
          <p className="text-muted-foreground mt-2">Plataforma de gestão multi-empresa</p>
        </div>

        <Card className="border-border/50 shadow-xl shadow-black/5">
          <CardHeader>
            <CardTitle>Acesso ao Painel</CardTitle>
            <CardDescription>Insira suas credenciais para gerenciar sua barbearia.</CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email corporativo</Label>
                <Input id="email" type="email" placeholder="admin@barbearia.com" required />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Senha</Label>
                  <a href="#" className="text-sm font-medium text-primary hover:underline">Esqueceu a senha?</a>
                </div>
                <Input id="password" type="password" required />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4 mt-2">
              <Button type="submit" className="w-full h-11 text-base font-medium">Entrar</Button>
              <div className="text-center text-sm text-muted-foreground">
                Sua empresa ainda não possui conta?{" "}
                <Link href="/register">
                  <a className="font-semibold text-primary hover:underline">Cadastre-se</a>
                </Link>
              </div>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
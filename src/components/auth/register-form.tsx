"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { registerRoles } from "@/config/roles";
import { internalApi, routes } from "@/config/routes";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function RegisterForm({ loggedIn = false }: { loggedIn?: boolean }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const { confirmPassword, ...data } = Object.fromEntries(new FormData(form));

    if (data.password !== confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const res = await fetch(internalApi.register, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.message);

      const role = registerRoles.find((r) => r.value === data.role)?.label;
      toast.success("Conta criada com sucesso.", { description: `${data.name} · ${role}` });

      if (loggedIn) {
        form.reset();
        setLoading(false);
      } else {
        router.push(routes.login);
      }
    } catch (err) {
      toast.error((err as Error).message || "Não foi possível criar a conta.");
      setLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-sm">
      <form onSubmit={handleSubmit}>
        <CardHeader>
          <CardTitle className="text-xl">Criar conta</CardTitle>
          <CardDescription>Preencha os dados para começar.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <fieldset className="space-y-2">
            <legend className="mb-2 text-sm font-medium">Quem está a ser registado?</legend>
            <div className="grid grid-cols-2 gap-2">
              {registerRoles.map((role) => (
                <label
                  key={role.value}
                  className="flex min-h-14 cursor-pointer items-center justify-center rounded-md border border-input px-2 text-center text-sm font-medium transition-colors hover:bg-accent has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:checked]:hover:bg-primary has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2"
                >
                  <input type="radio" name="role" value={role.value} className="sr-only" required />
                  {role.label}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="space-y-2">
            <Label htmlFor="name">Nome</Label>
            <Input id="name" name="name" autoComplete="name" placeholder="João Silva" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="joao.silva@exemplo.com"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Senha</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirmar senha</Label>
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
            />
          </div>
          {error && (
            <p role="alert" className="text-sm font-medium text-destructive">
              {error}
            </p>
          )}
        </CardContent>
        <CardFooter className="flex-col gap-3">
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "A criar conta…" : "Criar conta"}
          </Button>
          <p className="text-sm text-muted-foreground">
            {loggedIn ? null : "Já tem conta? "}
            <Link
              href={loggedIn ? routes.dashboard : routes.login}
              className="font-medium text-foreground hover:underline"
            >
              {loggedIn ? "Voltar ao painel" : "Iniciar sessão"}
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}

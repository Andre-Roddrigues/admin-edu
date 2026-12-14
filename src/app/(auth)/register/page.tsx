import type { Metadata } from "next";

import { RegisterForm } from "@/components/auth/register-form";
import { getSessionUser } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Criar conta — EduAdmin" };

export default function RegisterPage() {
  return <RegisterForm loggedIn={Boolean(getSessionUser())} />;
}

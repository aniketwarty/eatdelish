import { redirect } from "next/navigation";
import { adminEnabled, isAdmin } from "@/backend/auth";
import { LoginForm } from "./LoginForm";

export default async function LoginPage() {
  // If the gate is disabled (no ADMIN_PASSWORD) or already authed, skip login.
  if (!adminEnabled() || (await isAdmin())) redirect("/admin");

  return (
    <div className="mx-auto max-w-sm py-10">
      <h1 className="font-display text-3xl font-semibold text-ink">
        Admin login
      </h1>
      <p className="mt-1 text-ink-soft">
        Enter the admin password to manage recipes.
      </p>
      <div className="mt-6">
        <LoginForm />
      </div>
    </div>
  );
}

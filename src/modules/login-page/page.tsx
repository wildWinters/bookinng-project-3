"use client";
import { FormLogin } from "./form-login-widget/components/form-login";

export function LoginPage() {
  return (
    <div className="min-w-[100vw] flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-lg p-8">
        <h1 className="text-2xl font-bold text-center mb-6">Вхід</h1>
        <FormLogin />
      </div>
    </div>
  );
}

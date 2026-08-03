import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../../../lib/api";

export function LoginPage() {
  const [form, setForm] = useState({ contact: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    try {
      const response = await authApi.login(form);
      localStorage.setItem(
        "auth_token",
        response?.data || response?.token || "",
      );
      navigate("/dashboard");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl"
      >
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">
          Admin ERP
        </p>
        <h1 className="mt-2 text-2xl font-semibold">Sign in</h1>
        <p className="mt-2 text-sm text-slate-400">
          Use your existing backend login endpoint.
        </p>
        <div className="mt-6 space-y-4">
          <input
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3"
            placeholder="Email or contact"
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
          />
          <input
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          {error ? <p className="text-sm text-red-400">{error}</p> : null}
          <button
            className="w-full rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950"
            type="submit"
          >
            Login
          </button>
        </div>
      </form>
    </div>
  );
}

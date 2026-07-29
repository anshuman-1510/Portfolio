import { ArrowRight, Loader2, Lock, UserPlus } from "lucide-react";
import { useEffect, useState } from "react";
import Button from "../Button.jsx";
import { InputField } from "../FormFields.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

export default function AuthForm({
  initialMode = "signup",
  onSuccess,
}) {
  const [mode, setMode] = useState(initialMode);

  const [form, setForm] = useState({
    username: "",
    email: "",
    identifier: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { signup, login } = useAuth();

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const isSignup = mode === "signup";

  function updateField(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSubmitting(true);
    setError("");

    try {
      if (isSignup) {
        await signup({
          username: form.username,
          email: form.email,
          password: form.password,
        });
      } else {
        await login({
          identifier: form.identifier,
          password: form.password,
        });
      }

      onSuccess?.();
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to authenticate"
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
      <div className="mb-6 grid grid-cols-2 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-800">
        <button
          type="button"
          onClick={() => setMode("signup")}
          className={`h-10 rounded-md text-sm font-bold transition ${
            isSignup
              ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-950 dark:text-white"
              : "text-zinc-500 dark:text-zinc-400"
          }`}
        >
          Sign up
        </button>

        <button
          type="button"
          onClick={() => setMode("login")}
          className={`h-10 rounded-md text-sm font-bold transition ${
            !isSignup
              ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-950 dark:text-white"
              : "text-zinc-500 dark:text-zinc-400"
          }`}
        >
          Login
        </button>
      </div>

      <div className="mb-6 flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
          {isSignup ? <UserPlus size={21} /> : <Lock size={21} />}
        </div>

        <div>
          <h2 className="text-2xl font-black">
            {isSignup ? "Create account" : "Welcome back"}
          </h2>

          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {isSignup
              ? "Your public page will live at /username."
              : "Continue editing your portfolio."}
          </p>
        </div>
      </div>

      {error && (
        <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200">
          {error}
        </div>
      )}

      <form className="grid gap-4" onSubmit={handleSubmit}>
        {isSignup ? (
          <>
            <InputField
              id="username"
              label="Username"
              name="username"
              placeholder="anshuman"
              value={form.username}
              onChange={updateField}
              required
              minLength={3}
            />

            <InputField
              id="email"
              label="Email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={updateField}
              required
            />
          </>
        ) : (
          <InputField
            id="identifier"
            label="Email or username"
            name="identifier"
            placeholder="you@example.com"
            value={form.identifier}
            onChange={updateField}
            required
          />
        )}

        <InputField
          id="password"
          label="Password"
          name="password"
          type="password"
          placeholder="At least 8 characters"
          value={form.password}
          onChange={updateField}
          required
          minLength={8}
        />

        <Button
          type="submit"
          className="mt-2 w-full"
          disabled={submitting}
        >
          {submitting ? (
            <Loader2 className="animate-spin" size={18} />
          ) : null}

          {isSignup ? "Create portfolio" : "Login"}

          <ArrowRight size={18} />
        </Button>
      </form>
    </div>
  );
}
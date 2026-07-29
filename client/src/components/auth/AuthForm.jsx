import { ArrowRight, Loader2, Lock, UserPlus } from "lucide-react";
import { useState } from "react";
import Button from "../Button";
import { InputField } from "../FormFields";
import { useAuth } from "../../context/AuthContext";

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

  const isSignup = mode === "signup";

  function updateField(e) {
    setForm((c) => ({
      ...c,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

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
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to authenticate"
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-xl bg-white dark:bg-zinc-900 p-6 shadow-xl">
      {/* Same form from AuthPage */}
    </div>
  );
}
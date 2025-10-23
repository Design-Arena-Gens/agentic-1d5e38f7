import AuthShell from "@/components/auth-shell";
import LoginForm from "@/components/login-form";

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Access your NetWeave Pro dashboard and grow your network."
    >
      <LoginForm />
    </AuthShell>
  );
}

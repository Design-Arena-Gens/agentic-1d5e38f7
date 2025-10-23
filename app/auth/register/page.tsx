import AuthShell from "@/components/auth-shell";
import RegisterForm from "@/components/register-form";

export default function RegisterPage() {
  return (
    <AuthShell
      title="Join NetWeave Pro"
      subtitle="Create your affiliate account, invite team members, and start earning."
    >
      <RegisterForm />
    </AuthShell>
  );
}

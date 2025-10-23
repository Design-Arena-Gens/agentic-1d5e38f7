import Card from "@/components/ui/card";
import Input from "@/components/ui/input";
import Button from "@/components/ui/button";
import NotificationOptIn from "@/components/notification-optin";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-semibold">Account settings</h1>
        <p className="mt-2 text-sm text-slate-400">
          Update profile, compliance preferences, and notification channels.
        </p>
      </header>

      <Card className="space-y-4">
        <h2 className="text-lg font-semibold">Profile</h2>
        <form className="grid gap-4 md:grid-cols-2">
          <Input label="Full name" defaultValue="Jordan Maxwell" />
          <Input label="Phone" defaultValue="+1 555 210 9833" />
          <Input label="Email" defaultValue="jordan@netweave.pro" />
          <Input label="Affiliate ID" defaultValue="NW-ROOT" disabled />
          <div className="md:col-span-2">
            <Button type="submit">Save changes</Button>
          </div>
        </form>
      </Card>

      <Card className="space-y-4">
        <h2 className="text-lg font-semibold">Notification channels</h2>
        <div className="space-y-3 text-sm text-slate-300">
          <label className="flex items-center gap-3">
            <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-white/20 bg-slate-900" />
            Firebase push notifications
          </label>
          <label className="flex items-center gap-3">
            <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-white/20 bg-slate-900" />
            Email summaries
          </label>
          <label className="flex items-center gap-3">
            <input type="checkbox" className="h-4 w-4 rounded border-white/20 bg-slate-900" />
            SMS compliance alerts
          </label>
        </div>
      </Card>

      <NotificationOptIn />
    </div>
  );
}

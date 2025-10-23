"use client";

import { useState } from "react";
import Button from "@/components/ui/button";
import { getFirebase } from "@/lib/firebase-client";

export default function NotificationOptIn() {
  const [status, setStatus] = useState<string | null>(null);

  const enable = async () => {
    try {
      const messaging = getFirebase();
      const { getToken } = await import("firebase/messaging");
      const token = await getToken(messaging, {
        vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY
      });
      if (!token) {
        setStatus("Permission denied");
        return;
      }
      setStatus("Notifications enabled");
      console.log("Device token", token);
    } catch (error) {
      console.error(error);
      setStatus("Failed to enable notifications");
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
      <h3 className="text-lg font-semibold">Firebase notifications</h3>
      <p className="mt-2 text-sm text-slate-400">
        Enable push notifications to alert affiliates of commissions, rank ups, and payout events.
      </p>
      <Button variant="secondary" className="mt-4" onClick={enable}>
        Enable push notifications
      </Button>
      {status ? <p className="mt-3 text-xs text-slate-400">{status}</p> : null}
    </div>
  );
}

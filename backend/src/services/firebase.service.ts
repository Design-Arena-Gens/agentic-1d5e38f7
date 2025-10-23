import { initializeApp, cert, type App, getApps } from "firebase-admin/app";
import { getMessaging } from "firebase-admin/messaging";

let firebaseApp: App | undefined;

export function getFirebaseApp() {
  if (firebaseApp) return firebaseApp;

  if (!process.env.FIREBASE_PROJECT_ID) {
    throw new Error("Firebase environment not configured");
  }

  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  firebaseApp = initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey
    })
  });
  return firebaseApp;
}

export async function sendNotification(token: string, title: string, body: string) {
  if (!token) return;
  const app = getApps().length ? getApps()[0] : getFirebaseApp();
  await getMessaging(app).send({
    token,
    notification: {
      title,
      body
    }
  });
}

// app/api/webhooks/clerk/route.ts
import { Webhook } from "svix";
import { headers } from "next/headers";
import { WebhookEvent } from "@clerk/nextjs/server";
import { api } from "@/convex/_generated/api";
import { ConvexHttpClient } from "convex/browser";
import { console } from "inspector";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export async function POST(req: Request) {
  console.log("📬 Received Clerk webhook");
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

  if (!WEBHOOK_SECRET) {
    throw new Error("Missing CLERK_WEBHOOK_SECRET");
  }

  console.log("🔐 Verifying webhook signature...");

  const headerPayload = await headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response("Missing headers", { status: 400 });
  }

  console.log("✅ Headers present, proceeding with verification");

  const payload = await req.json();
  const body = JSON.stringify(payload);

  console.log("📦 Payload received:", payload);

  const wh = new Webhook(WEBHOOK_SECRET);
  let evt: WebhookEvent;

  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error("Webhook verification failed:", err);
    return new Response("Invalid signature", { status: 400 });
  }

  // USER CREATED
  if (evt.type === "user.created") {
    console.log("🆕 User created:", evt.data.id);

    try {
      await convex.mutation(api.users.createUser, {
        clerkId: evt.data.id,
        email: evt.data.email_addresses[0]?.email_address || "",
        firstName: evt.data.first_name || "User",
        lastName: evt.data.last_name || "",
      });

      console.log("✅ User synced to Convex");
    } catch (error) {
      console.error("❌ Failed to sync user:", error);
      return new Response("Error creating user", { status: 500 });
    }
  }

  // USER UPDATED
  if (evt.type === "user.updated") {
    console.log("🔄 User updated:", evt.data.id);

    try {
      await convex.mutation(api.users.updateUser, {
        clerkId: evt.data.id,
        email: evt.data.email_addresses[0]?.email_address || "",
        firstName: evt.data.first_name || "User",
        lastName: evt.data.last_name || "",
      });

      console.log("✅ User updated in Convex");
    } catch (error) {
      console.error("❌ Failed to update user:", error);
    }
  }

  // USER DELETED
  if (evt.type === "user.deleted") {
    console.log("🗑️ User deleted:", evt.data.id);

    try {
      await convex.mutation(api.users.deleteUser, {
        clerkId: evt.data.id!,
      });

      console.log("✅ User deleted from Convex");
    } catch (error) {
      console.error("❌ Failed to delete user:", error);
    }
  }

  return new Response("Webhook processed", { status: 200 });
}

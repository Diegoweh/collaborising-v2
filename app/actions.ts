"use server";

export type SubscribeState = {
  status: "idle" | "success" | "error";
  message: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Adds a subscriber and delivers the free guide.
 *
 * Set NEWSLETTER_WEBHOOK_URL to any endpoint that accepts a JSON POST
 * (Mailchimp/Kit/Brevo via Zapier or Make, a Google Apps Script, etc.).
 * Without it, production returns an error instead of silently dropping
 * signups, which is what broke the old Squarespace form.
 */
export async function subscribe(
  _prev: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> {
  const firstName = String(formData.get("firstName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();

  if (!EMAIL_RE.test(email)) {
    return { status: "error", message: "Please enter a valid email address." };
  }

  const webhook = process.env.NEWSLETTER_WEBHOOK_URL;

  if (!webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[newsletter] dev signup (no webhook configured):", email);
      return successFor(firstName);
    }
    console.error("[newsletter] NEWSLETTER_WEBHOOK_URL is not set");
    return {
      status: "error",
      message: `Signups are temporarily unavailable. Email us at collaborising@gmail.com and we'll send the guide.`,
    };
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName,
        email,
        source: "website-reset-guide",
        subscribedAt: new Date().toISOString(),
      }),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (err) {
    console.error("[newsletter] signup failed:", err);
    return {
      status: "error",
      message: "Something went wrong. Please try again in a moment.",
    };
  }

  return successFor(firstName);
}

function successFor(firstName: string): SubscribeState {
  return {
    status: "success",
    message: `Thank you${firstName ? `, ${firstName}` : ""}! Check your inbox for your free reset guide.`,
  };
}

import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

// Move initialization into the handler to avoid crashing build if API key is missing during static analysis
const getResend = () => {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey && process.env.NODE_ENV === "production") {
    throw new Error("Missing RESEND_API_KEY in production");
  }
  return new Resend(apiKey || "re_123");
};

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // 1. Validate Payload
    const validated = contactSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validated.error.format() },
        { status: 400 }
      );
    }

    const { name, email, phone, service, message } = validated.data;

    // 2. Send Email via Resend
    // Note: In production, ensure the 'from' email is a verified domain in Resend
    const { data, error } = await getResend().emails.send({
      from: "EstateForge <onboarding@resend.dev>", // Replace with verified domain in prod
      to: ["hello@estateforge.com"],
      subject: `New Lead: ${service} Request from ${name}`,
      text: `
        Name: ${name}
        Email: ${email}
        Phone: ${phone || "N/A"}
        Service: ${service}
        
        Message:
        ${message}
      `,
      html: `
        <div style="font-family: sans-serif; background: #0D1B2A; color: #fff; padding: 40px; border-radius: 20px;">
          <h1 style="color: #C9A84C; margin-bottom: 20px;">New Project Inquiry</h1>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || "N/A"}</p>
          <p><strong>Service:</strong> ${service}</p>
          <hr style="border-color: #C9A84C; opacity: 0.2; margin: 30px 0;" />
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (err) {
    console.error("API Error (Contact):", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

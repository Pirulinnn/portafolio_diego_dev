import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    // Client-side validated, but let's do a basic backend check
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Todos los campos son obligatorios." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const receiver = process.env.CONTACT_RECEIVER_EMAIL;

    if (!apiKey || !receiver) {
      console.error("Missing Resend environment variables. RESEND_API_KEY status:", !!apiKey, "CONTACT_RECEIVER_EMAIL status:", !!receiver);
      return NextResponse.json(
        { error: "La configuración de correo del servidor no es válida." },
        { status: 500 }
      );
    }

    const fromEmail = process.env.NODE_ENV === "production"
      ? "onboarding@resend.dev"
      : "onboarding@resend.dev"; // Replace with 'contacto@diego.dev' ONLY if DNS is verified

    // Send email using Resend HTTP API
    const { data, error } = await resend.emails.send({
      from: `Portfolio Contact <${fromEmail}>`,
      replyTo: email,
      to: receiver,
      subject: `Nuevo mensaje de contacto de ${name} (Portafolio)`,
      text: `Nombre: ${name}\nEmail: ${email}\nMensaje:\n${message}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #1c1b1a; background-color: #f4f3ef; border-radius: 8px;">
          <h2 style="border-bottom: 2px solid #4a554a; padding-bottom: 10px; color: #4a554a; text-transform: uppercase;">Nuevo mensaje de contacto</h2>
          <p><strong>Nombre:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}" style="color: #4a554a; font-weight: bold;">${email}</a></p>
          <p><strong>Mensaje:</strong></p>
          <div style="background-color: #ffffff; padding: 15px; border-radius: 6px; border: 1px solid rgba(28,27,26,0.08); margin-top: 10px; white-space: pre-wrap; line-height: 1.5;">${message}</div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend API Error:", error);
      return NextResponse.json(
        { error: error.message || "Fallo en el servicio de envío de correos." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Resend API Error:", error);
    return NextResponse.json(
      { error: error?.message || "Ocurrió un error al enviar el correo." },
      { status: 500 }
    );
  }
}


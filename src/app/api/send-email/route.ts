import nodemailer from "nodemailer"

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json()

    // Use SMTPTransport.Options to resolve the type issue
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "465", 10), // Convert port to number
      secure: true, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER, // Your SMTP username
        pass: process.env.SMTP_PASS, // Your SMTP password
      },
    } as nodemailer.TransportOptions)

    await transporter.sendMail({
      from: `"${name}" <${email}>`, // Sender's email
      to: process.env.RECIPIENT_EMAIL, // Admin's email
      subject: `New Contact Form Submission from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
      html: `<p><strong>Name:</strong> ${name}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Message:</strong> ${message}</p>`,
    })

    return new Response(
      JSON.stringify({ message: "Email sent successfully!" }),
      { status: 200 }
    )
  } catch (error) {
    console.error("Error sending email:", error)
    return new Response(JSON.stringify({ error: "Failed to send email." }), {
      status: 500,
    })
  }
}

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  console.log("📨 API route called"); // 🔹 Log when route is hit

  try {
    const body = await request.json();
    console.log("📥 Request body:", body); // 🔹 Log incoming data

    const {
      email,
      type,
      firstName,
      lastName,
      phone,
      subject,
      message,
      problemStatement,
      budget,
      captchaToken,
    } = body;

    // Basic email validation
    if (!email || !email.includes("@")) {
      console.log("⚠️ Invalid email:", email);
      return new Response(JSON.stringify({ message: "Invalid email address" }), {
        status: 400,
      });
    }

    // CAPTCHA validation
    if (type !== "projectPlan") {
      const secretKey = process.env.NEXT_PUBLIC_RECAPTCHA_SECRET_KEY;
      const verifyCaptchaResponse = await fetch(
        `https://www.google.com/recaptcha/api/siteverify`,
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            secret: secretKey,
            response: captchaToken,
          }),
        }
      );

      const captchaVerification = await verifyCaptchaResponse.json();
      console.log("🔒 CAPTCHA verification:", captchaVerification);

      if (!captchaVerification.success) {
        return new Response(JSON.stringify({ message: "Invalid CAPTCHA" }), {
          status: 400,
        });
      }
    }

    // Prepare email templates
    let adminEmailTemplate;
    let userConfirmationTemplate;
    let adminSubject;
    let userSubject;

    switch (type) {
      case "subscription":
        adminSubject = "New Subscriber Notification";
        adminEmailTemplate = `<p>New subscriber: <strong>${email}</strong></p>`;
        userSubject = "You're subscribed!";
        userConfirmationTemplate = `
          <div style="background: linear-gradient(178deg, #000 43.69%, #FFD400 100%);
            padding: 30px; font-family: Arial, sans-serif; color: #FFF9E3; max-width: 600px;
            margin: auto; border-radius: 8px; text-align: center;">
            <p style="font-size: 16px;">Thank you for subscribing, ${email}!</p>
          </div>
        `;
        break;

      case "contact":
        if (!firstName || !subject || !message) {
          return new Response(
            JSON.stringify({ message: "Required fields are missing" }),
            { status: 400 }
          );
        }
        adminSubject = `New Contact Form Submission: ${subject}`;
        adminEmailTemplate = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
            <p><strong>Name:</strong> ${firstName} ${lastName || ""}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Message:</strong> ${message}</p>
          </div>
        `;
        userSubject = "We received your message!";
        userConfirmationTemplate = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
            <p>Hi ${firstName},</p>
            <p>Thank you for reaching out to us! We have received your message:</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Message:</strong> ${message}</p>
            <p>We will get back to you as soon as possible.</p>
            <p>Best regards,<br />Team Nerdience</p>
          </div>
        `;
        break;

      case "enquiry":
        if (!subject || !message) {
          return new Response(
            JSON.stringify({ message: "Required fields are missing" }),
            { status: 400 }
          );
        }
        adminSubject = `New Enquiry: ${subject}`;
        adminEmailTemplate = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Message:</strong> ${message}</p>
          </div>
        `;
        userSubject = "We received your enquiry!";
        userConfirmationTemplate = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
            <p>Hi ${firstName || "there"},</p>
            <p>Thank you for your enquiry! We have received the following details:</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Message:</strong> ${message}</p>
            <p>We will get back to you soon.</p>
            <p>Best regards,<br />Team Nerdience</p>
          </div>
        `;
        break;

      case "projectPlan":
        if (!problemStatement || !budget) {
          return new Response(
            JSON.stringify({ message: "Required fields are missing" }),
            { status: 400 }
          );
        }
        adminSubject = "New Project Plan Submission";
        adminEmailTemplate = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
            <h2>New Project Plan Submission</h2>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Problem Statement:</strong> ${problemStatement}</p>
            <p><strong>Budget:</strong> ${budget}</p>
          </div>
        `;
        userSubject = "We Received Your Project Plan";
        userConfirmationTemplate = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
            <h2>Thank You for Your Submission!</h2>
            <p>We have received your project plan with the following details:</p>
            <p><strong>Problem Statement:</strong> ${problemStatement}</p>
            <p><strong>Budget:</strong> ${budget}</p>
            <p>Our team will review your submission and get back to you shortly.</p>
            <p>Best regards,<br />Team Nerdience</p>
          </div>
        `;
        break;

      default:
        return new Response(JSON.stringify({ message: "Invalid type" }), {
          status: 400,
        });
    }

    // Send emails using Resend
    const fromEmail = process.env.RESEND_FROM_EMAIL;

    console.log("✉️ Sending admin email...");
    const adminResult = await resend.emails.send({
      from: fromEmail,
      to: fromEmail,
      subject: adminSubject,
      html: adminEmailTemplate,
    });
    console.log("✅ Admin email sent:", adminResult);

    console.log("✉️ Sending user confirmation email...");
    const userResult = await resend.emails.send({
      from: fromEmail,
      to: email,
      subject: userSubject,
      html: userConfirmationTemplate,
    });
    console.log("✅ User email sent:", userResult);

    return new Response(
      JSON.stringify({ message: `${type} emails sent successfully!` }),
      { status: 200 }
    );
  } catch (err) {
    console.error("❌ Error sending email:", err);
    return new Response(
      JSON.stringify({ message: "Failed to send email" }),
      { status: 500 }
    );
  }
}

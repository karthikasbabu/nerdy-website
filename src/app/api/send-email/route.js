import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const body = await request.json();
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
      captchaToken, // Added CAPTCHA token
    } = body;

    // Common email validation
    if (!email || !email.includes("@")) {
      return new Response(JSON.stringify({ message: "Invalid email address" }), {
        status: 400,
      });
    }
    if (type !== "projectPlan") {
    // CAPTCHA validation
    const secretKey = process.env.RECAPTCHA_SECRET_KEY; // Ensure this is set in your environment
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

    if (!captchaVerification.success) {
      return new Response(JSON.stringify({ message: "Invalid CAPTCHA" }), {
        status: 400,
      });
    }
  }

    // Configure nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Handle form types
    if (type === "subscription") {
      const userEmailTemplate = `
        <div style="background: linear-gradient(178deg, #000 43.69%, #FFD400 100%);
          padding: 30px; font-family: Arial, sans-serif; color: #FFF9E3; max-width: 600px;
          margin: auto; border-radius: 8px; text-align: center;">
          <p style="font-size: 16px;">Thank you for subscribing, ${email}!</p>
        </div>
      `;

      await transporter.sendMail({
        from: `"Nerdience" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "You're subscribed!",
        html: userEmailTemplate,
      });

      await transporter.sendMail({
        from: `"Nerdience Notification" <${process.env.EMAIL_USER}>`,
        to: process.env.ADMIN_EMAIL,
        subject: "New Subscriber Notification",
        html: `<p>New subscriber: <strong>${email}</strong></p>`,
      });

      return new Response(JSON.stringify({ message: "Subscription email sent" }), {
        status: 200,
      });
    } else if (type === "contact") {
      if (!firstName || !subject || !message) {
        return new Response(
          JSON.stringify({ message: "Required fields are missing" }),
          { status: 400 }
        );
      }

      const contactTemplate = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
          <p><strong>Name:</strong> ${firstName} ${lastName || ""}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong> ${message}</p>
        </div>
      `;

      const userConfirmationTemplate = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
          <p>Hi ${firstName},</p>
          <p>Thank you for reaching out to us! We have received your message:</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong> ${message}</p>
          <p>We will get back to you as soon as possible.</p>
          <p>Best regards,<br />Team Nerdience</p>
        </div>
      `;

      await transporter.sendMail({
        from: `"Nerdience Contact" <${process.env.EMAIL_USER}>`,
        to: process.env.ADMIN_EMAIL,
        subject: `New Contact Form Submission: ${subject}`,
        html: contactTemplate,
      });

      await transporter.sendMail({
        from: `"Nerdience Team" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "We received your message!",
        html: userConfirmationTemplate,
      });

      return new Response(JSON.stringify({ message: "Contact emails sent successfully!" }), {
        status: 200,
      });
    } else if (type === "enquiry") {
      if (!subject || !message) {
        return new Response(
          JSON.stringify({ message: "Required fields are missing" }),
          { status: 400 }
        );
      }

      const enquiryTemplate = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong> ${message}</p>
        </div>
      `;

      const userConfirmationTemplate = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
          <p>Hi ${firstName || "there"},</p>
          <p>Thank you for your enquiry! We have received the following details:</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong> ${message}</p>
          <p>We will get back to you soon.</p>
          <p>Best regards,<br />Team Nerdience</p>
        </div>
      `;

      await transporter.sendMail({
        from: `"Nerdience Enquiry" <${process.env.EMAIL_USER}>`,
        to: process.env.ADMIN_EMAIL,
        subject: `New Enquiry: ${subject}`,
        html: enquiryTemplate,
      });

      await transporter.sendMail({
        from: `"Nerdience Team" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "We received your enquiry!",
        html: userConfirmationTemplate,
      });

      return new Response(JSON.stringify({ message: "Enquiry emails sent successfully!" }), {
        status: 200,
      });
    } else if (type === "projectPlan") {
      if (!problemStatement || !budget) {
        return new Response(
          JSON.stringify({ message: "Required fields are missing" }),
          { status: 400 }
        );
      }

      const adminEmailTemplate = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
          <h2>New Project Plan Submission</h2>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Problem Statement:</strong> ${problemStatement}</p>
          <p><strong>Budget:</strong> ${budget}</p>
        </div>
      `;

      const userConfirmationTemplate = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
          <h2>Thank You for Your Submission!</h2>
          <p>We have received your project plan with the following details:</p>
          <p><strong>Problem Statement:</strong> ${problemStatement}</p>
          <p><strong>Budget:</strong> ${budget}</p>
          <p>Our team will review your submission and get back to you shortly.</p>
          <p>Best regards,<br />Team Nerdience</p>
        </div>
      `;

      await transporter.sendMail({
        from: `"Nerdience Notification" <${process.env.EMAIL_USER}>`,
        to: process.env.ADMIN_EMAIL,
        subject: "New Project Plan Submission",
        html: adminEmailTemplate,
      });

      await transporter.sendMail({
        from: `"Nerdience Team" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "We Received Your Project Plan",
        html: userConfirmationTemplate,
      });

      return new Response(JSON.stringify({ message: "Project Plan emails sent successfully!" }), {
        status: 200,
      });
    } else {
      return new Response(JSON.stringify({ message: "Invalid type" }), {
        status: 400,
      });
    }
  } catch (err) {
    console.error("Error sending mail:", err);
    return new Response(JSON.stringify({ message: "Failed to send email" }), {
      status: 500,
    });
  }
}

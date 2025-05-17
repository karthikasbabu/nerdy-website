import nodemailer from "nodemailer";

export async function POST(request) {
  const body = await request.json();
  const { email } = body;

  if (!email || !email.includes("@")) {
    return new Response(JSON.stringify({ message: "Invalid email address" }), {
      status: 400,
    });
  }

  const logoUrl = "https://images.samsung.com/is/image/samsung/assets…s/brand/logo/pc/720_600_1.png?$LazyLoad_Home_PNG$";

  const userEmailTemplate = (userEmail) => `
  <div style="
    background: linear-gradient(178deg, #000 43.69%, #FFD400 100%);
    padding: 30px;
    font-family: Arial, sans-serif;
    color: #FFF9E3;
    max-width: 600px;
    margin: auto;
    border-radius: 8px;
    text-align: center;
  ">
    <img src="${logoUrl}" alt="Nerdiance Logo" style="max-width: 150px; margin-bottom: 20px;" />
    <div style="padding: 40px; text-align: start;">
      <p style="font-size: 16px; line-height: 1.5; margin-bottom: 10px;">Hi there,</p>
      <p style="font-size: 14px; margin-bottom: 30px;">
        Thank you for subscribing with <strong style="color: #FFD700;">${userEmail}</strong>. We’ll notify you as soon as we launch.
      </p>
      <p style="margin-top: 30px; font-size: 14px;">
        Cheers,<br />
        Team Nerdiance
      </p>
    </div>
  </div>
`;

  try {
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Nerdience" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "You're subscribed!",
      html: userEmailTemplate(email),
    });

    await transporter.sendMail({
      from: `"Nerdience Notification" <${process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: "New Subscriber Notification",
      html: `<p>New user subscribed to notifications:</p><p><strong>Email:</strong> ${email}</p>`,
    });

    return new Response(JSON.stringify({ message: "Email sent" }), {
      status: 200,
    });
  } catch (err) {
    console.error("Error sending mail:", err);
    return new Response(JSON.stringify({ message: "Failed to send email" }), {
      status: 500,
    });
  }
}

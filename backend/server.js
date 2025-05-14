const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Nodemailer Transport
const transporter = nodemailer.createTransport({
  service: "gmail", // Use your email service
  auth: {
    user: "your-email@gmail.com", // Replace with your email
    pass: "your-email-password", // Replace with your email password or app-specific password
  },
});

// API Route to send email
app.post("/send-email", async (req, res) => {
  const { email, problemStatement, budget } = req.body;

  if (!email || !problemStatement || !budget) {
    return res.status(400).json({ message: "All fields are required!" });
  }

  const mailOptions = {
    from: "your-email@gmail.com",
    to: "your-email@gmail.com", // The recipient (you)
    subject: "New Project Plan Submission",
    text: `
      New Project Submission:
      Email: ${email}
      Problem Statement: ${problemStatement}
      Budget: ${budget}
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: "Email sent successfully!" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ message: "Failed to send email." });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

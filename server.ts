import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(express.static(path.join(process.cwd(), "public")));

  // API Route for Quote Requests
  app.post("/api/quote", async (req, res) => {
    const { fullName, companyName, email, product, message } = req.body;

    console.log("Received quote request:", { fullName, companyName, email, product, message });

    // Configure Nodemailer
    // Note: To send real emails, the user needs to provide EMAIL_USER and EMAIL_PASS in secrets
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER || "pinnaxa@gmail.com", // Fallback for demo, but needs real pass
        pass: process.env.EMAIL_PASS, // App-specific password if using Gmail
      },
    });

    const mailOptions = {
      from: email,
      to: "pinnaxa@gmail.com",
      subject: `New Quote Request from ${fullName} (${companyName})`,
      text: `
        New Quote Request Details:
        --------------------------
        Name: ${fullName}
        Company: ${companyName}
        Email: ${email}
        Product: ${product}
        Message: ${message}
      `,
      html: `
        <h3>New Quote Request</h3>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Company:</strong> ${companyName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Product:</strong> ${product}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    };

    try {
      if (process.env.EMAIL_PASS) {
        await transporter.sendMail(mailOptions);
        console.log("Email sent successfully to pinnaxa@gmail.com");
        res.status(200).json({ success: true, message: "Quote request sent successfully!" });
      } else {
        console.warn("EMAIL_PASS not set. Email not sent, but request logged.");
        res.status(200).json({ 
          success: true, 
          message: "Request received! (Note: Email sending is pending configuration of EMAIL_PASS secret)" 
        });
      }
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({ success: false, message: "Failed to send quote request." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

// app/api/contact/route.ts
import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

const ADMIN_EMAIL = process.env.RESEND_ADMIN_EMAIL!;
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL!;

// Email-safe: no rgba(), no flexbox, no CSS grid, no gradients on divs
// All backgrounds use solid hex, layout uses tables

function scoreRow(label: string, pct: number, color: string): string {
  const barWidth = Math.round(pct * 4.6); // max ~460px for 100%
  return `
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:8px;">
      <tr>
        <td style="background:#1e1e1e;border:1px solid #2a2a2a;border-radius:10px;padding:12px 16px;">
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td style="font-size:12px;color:#aaaaaa;font-family:Arial,sans-serif;">${label}</td>
              <td align="right" style="font-size:13px;font-weight:700;color:${color};font-family:Arial,sans-serif;">${pct}%</td>
            </tr>
            <tr>
              <td colspan="2" style="padding-top:8px;">
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="background:#2e2e2e;border-radius:4px;height:5px;padding:0;">
                      <table cellpadding="0" cellspacing="0" style="width:${pct}%;">
                        <tr>
                          <td style="background:${color};height:5px;border-radius:4px;font-size:0;line-height:0;">&nbsp;</td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  `;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, phone, subject, message, scores } = body;

    if (!email) {
      return NextResponse.json({ success: false, error: "Missing email" }, { status: 400 });
    }

    const fullName = `${firstName} ${lastName}`;
    const scoresHtml = scores
      .map((s: { label: string; pct: number; color: string }) =>
        scoreRow(s.label, s.pct, s.color)
      )
      .join("");

    // ── ADMIN EMAIL ──────────────────────────────────────────────────────────
    const adminHtml = `
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Assessment Submission</title>
</head>
<body style="margin:0;padding:0;background-color:#0d0d0d;" bgcolor="#0d0d0d">
  <table width="100%" cellpadding="0" cellspacing="0" bgcolor="#0d0d0d" style="background-color:#0d0d0d;">
    <tr>
      <td align="center" style="padding:32px 16px;">

        <!-- Outer card -->
        <table width="600" cellpadding="0" cellspacing="0" style="background-color:#161616;border:1px solid #2d2a1e;border-radius:16px;overflow:hidden;max-width:600px;">

          <!-- Gold top bar -->
          <tr>
            <td style="background-color:#ffd422;height:3px;font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Header -->
          <tr>
            <td style="padding:28px 32px 20px;background-color:#161616;">
              <p style="margin:0 0 6px;font-size:11px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:#c9a020;font-family:Arial,sans-serif;">New Submission</p>
              <h1 style="margin:0;font-size:22px;font-weight:700;color:#ffffff;font-family:Arial,sans-serif;">Platform Readiness Assessment</h1>
            </td>
          </tr>

          <!-- Contact details box -->
          <tr>
            <td style="padding:0 32px 24px;background-color:#161616;">
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#1e1e1e;border:1px solid #2a2a2a;border-radius:12px;">
                <tr>
                  <td style="padding:20px 24px;">
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td width="100" style="padding:7px 0;font-size:12px;color:#888888;font-family:Arial,sans-serif;vertical-align:top;">Name</td>
                        <td style="padding:7px 0;font-size:14px;color:#ffffff;font-weight:700;font-family:Arial,sans-serif;">${fullName}</td>
                      </tr>
                      <tr>
                        <td width="100" style="padding:7px 0;font-size:12px;color:#888888;font-family:Arial,sans-serif;border-top:1px solid #222222;">Email</td>
                        <td style="padding:7px 0;font-size:14px;color:#ffd422;font-family:Arial,sans-serif;border-top:1px solid #222222;">${email}</td>
                      </tr>
                      <tr>
                        <td width="100" style="padding:7px 0;font-size:12px;color:#888888;font-family:Arial,sans-serif;border-top:1px solid #222222;">Phone</td>
                        <td style="padding:7px 0;font-size:14px;color:#cccccc;font-family:Arial,sans-serif;border-top:1px solid #222222;">${phone || "—"}</td>
                      </tr>
                      <tr>
                        <td width="100" style="padding:7px 0;font-size:12px;color:#888888;font-family:Arial,sans-serif;border-top:1px solid #222222;">Subject</td>
                        <td style="padding:7px 0;font-size:14px;color:#cccccc;font-family:Arial,sans-serif;border-top:1px solid #222222;">${subject || "—"}</td>
                      </tr>
                      <tr>
                        <td width="100" style="padding:7px 0;font-size:12px;color:#888888;font-family:Arial,sans-serif;border-top:1px solid #222222;vertical-align:top;">Message</td>
                        <td style="padding:7px 0;font-size:14px;color:#cccccc;line-height:1.6;font-family:Arial,sans-serif;border-top:1px solid #222222;">${message || "—"}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Scores -->
          <tr>
            <td style="padding:0 32px 28px;background-color:#161616;">
              <p style="margin:0 0 14px;font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:#666666;font-family:Arial,sans-serif;">Readiness Scores</p>
              ${scoresHtml}
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:18px 32px 28px;border-top:1px solid #222222;background-color:#161616;text-align:center;">
              <p style="margin:0;font-size:11px;color:#444444;font-family:Arial,sans-serif;">Submitted via Nerdience Platform Assessment &middot; nerdience.com</p>
            </td>
          </tr>

          <!-- Gold bottom bar -->
          <tr>
            <td style="background-color:#ffd422;height:3px;font-size:0;line-height:0;">&nbsp;</td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;

    // ── USER CONFIRMATION EMAIL ───────────────────────────────────────────────
    const userHtml = `
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Assessment Received</title>
</head>
<body style="margin:0;padding:0;background-color:#0d0d0d;" bgcolor="#0d0d0d">
  <table width="100%" cellpadding="0" cellspacing="0" bgcolor="#0d0d0d" style="background-color:#0d0d0d;">
    <tr>
      <td align="center" style="padding:32px 16px;">

        <!-- Outer card -->
        <table width="600" cellpadding="0" cellspacing="0" style="background-color:#161616;border:1px solid #2d2a1e;border-radius:16px;overflow:hidden;max-width:600px;">

          <!-- Gold top bar -->
          <tr>
            <td style="background-color:#ffd422;height:3px;font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Hero section -->
          <tr>
            <td align="center" style="padding:40px 32px 28px;background-color:#161616;">
              <!-- Checkmark circle -->
              <table cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
                <tr>
                  <td width="68" height="68" align="center" style="background-color:#1a2e1e;border:1px solid #1e5c2a;border-radius:50%;font-size:28px;color:#22C55E;font-family:Arial,sans-serif;">
                    &#10003;
                  </td>
                </tr>
              </table>
              <h1 style="margin:0 0 10px;font-size:22px;font-weight:700;color:#ffffff;font-family:Arial,sans-serif;">Assessment Received!</h1>
              <p style="margin:0;font-size:14px;color:#999999;line-height:1.7;font-family:Arial,sans-serif;max-width:440px;">
                Hi <strong style="color:#ffffff;">${firstName}</strong>, thanks for completing the Platform Readiness Assessment. Our cloud experts will review your responses and get back to you within <strong style="color:#ffd422;">1 business day</strong>.
              </p>
            </td>
          </tr>

          <!-- Divider -->
          <tr><td style="height:1px;background-color:#222222;font-size:0;line-height:0;">&nbsp;</td></tr>

          <!-- Scores -->
          <tr>
            <td style="padding:24px 32px;background-color:#161616;">
              <p style="margin:0 0 14px;font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:#666666;font-family:Arial,sans-serif;">Your Readiness Summary</p>
              ${scoresHtml}
            </td>
          </tr>

          <!-- What's next box -->
          <tr>
            <td style="padding:0 32px 28px;background-color:#161616;">
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#1d1a0e;border:1px solid #3a3010;border-radius:12px;">
                <tr>
                  <td style="padding:20px 24px;">
                    <p style="margin:0 0 12px;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#ffd422;font-family:Arial,sans-serif;">What Happens Next</p>
                    <p style="margin:0 0 8px;font-size:13px;color:#bbbbbb;line-height:1.6;font-family:Arial,sans-serif;">&#128269; &nbsp; Our experts will analyse your assessment results</p>
                    <p style="margin:0 0 8px;font-size:13px;color:#bbbbbb;line-height:1.6;font-family:Arial,sans-serif;">&#128203; &nbsp; We'll prepare tailored recommendations for your platform</p>
                    <p style="margin:0;font-size:13px;color:#bbbbbb;line-height:1.6;font-family:Arial,sans-serif;">&#128222; &nbsp; You'll hear from us within <strong style="color:#ffd422;">1 business day</strong></p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:18px 32px 28px;border-top:1px solid #222222;background-color:#161616;text-align:center;">
              <p style="margin:0 0 4px;font-size:12px;color:#555555;font-family:Arial,sans-serif;">Questions? Reach us at <a href="mailto:${ADMIN_EMAIL}" style="color:#ffd422;text-decoration:none;">${ADMIN_EMAIL}</a></p>
              <p style="margin:0;font-size:11px;color:#333333;font-family:Arial,sans-serif;">Nerdience Technologies Pvt Ltd &middot; nerdience.com</p>
            </td>
          </tr>

          <!-- Gold bottom bar -->
          <tr>
            <td style="background-color:#ffd422;height:3px;font-size:0;line-height:0;">&nbsp;</td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;

    // ── Send both emails independently ────────────────────────────────────────
    const [adminResult, userResult] = await Promise.allSettled([
      resend.emails.send({
        from: FROM_EMAIL,
        to: ADMIN_EMAIL,
        subject: `New Platform Assessment: ${fullName} — ${subject || "No Subject"}`,
        html: adminHtml,
      }),
      resend.emails.send({
        from: FROM_EMAIL,
        to: email,
        subject: `We received your assessment, ${firstName}!`,
        html: userHtml,
      }),
    ]);

    if (adminResult.status === "rejected") {
      console.error("Admin email failed:", adminResult.reason);
    } else {
      console.log("Admin email sent:", adminResult.value);
    }

    if (userResult.status === "rejected") {
      console.error("User email failed:", userResult.reason);
    } else {
      console.log("User email sent:", userResult.value);
    }

    if (userResult.status === "rejected") {
      return NextResponse.json(
        { success: false, error: "Failed to send confirmation email to user" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Resend route error:", error);
    return NextResponse.json({ success: false, error: "Unexpected server error" }, { status: 500 });
  }
}
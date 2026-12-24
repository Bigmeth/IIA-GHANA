import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    // FIX #5: Only accept calls from the same origin (not open to the public internet)
    const origin  = request.headers.get('origin') || ''
    const host    = request.headers.get('host')   || ''
    const allowed = origin.includes('iia-ghana.vercel.app') ||
                    origin.includes('localhost') ||
                    host.includes('iia-ghana.vercel.app') ||
                    host.includes('localhost')
    if (!allowed) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const { firstName, lastName, email, phone } = await request.json()

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    // Send to verified email for testing — change to `email` after domain verification
    await resend.emails.send({
      from:    'IIA Ghana <onboarding@resend.dev>',
      to:      'kingselasi2002@gmail.com',
      subject: `Welcome to IIA Ghana — Account Created (Test: ${email})`,
      html: `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"/></head>
<body style="margin:0;padding:0;background:#f4f7f6;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7f6;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0"
          style="background:white;border-radius:16px;overflow:hidden;
          box-shadow:0 4px 24px rgba(0,0,0,0.08);max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="background:#0D2B6E;padding:32px 40px;text-align:center;
              border-bottom:4px solid #5BBF3E;">
              <div style="color:white;font-size:22px;font-weight:800;margin-bottom:4px;">
                The Institute of Internal Auditors
              </div>
              <div style="color:#5BBF3E;font-size:14px;font-weight:600;font-style:italic;">Ghana</div>
            </td>
          </tr>

          <!-- Green bar -->
          <tr><td style="background:#5BBF3E;height:4px;"></td></tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px 40px 32px;">

              <!-- Welcome icon -->
              <div style="text-align:center;margin-bottom:28px;">
                <div style="width:70px;height:70px;background:#EBF7E4;border-radius:50%;
                  display:inline-flex;align-items:center;justify-content:center;
                  font-size:32px;">👋</div>
              </div>

              <h1 style="color:#0D2B6E;font-size:24px;font-weight:800;
                margin:0 0 16px;text-align:center;letter-spacing:-0.02em;">
                Welcome, ${firstName}!
              </h1>

              <p style="color:#2D4A7A;font-size:15px;line-height:1.8;margin:0 0 20px;text-align:center;">
                Your IIA Ghana account has been created successfully.
                You can now apply for membership and track your application.
              </p>

              <!-- Account details box -->
              <div style="background:#F0F4FF;border:1.5px solid #0D2B6E;border-radius:12px;
                padding:20px 24px;margin:24px 0;">
                <div style="color:#0D2B6E;font-size:12px;font-weight:700;
                  text-transform:uppercase;letter-spacing:0.08em;margin-bottom:12px;">
                  Your Account Details
                </div>
                <div style="margin-bottom:8px;">
                  <span style="color:#6B82A8;font-size:12px;font-weight:600;">Name:</span>
                  <span style="color:#0D2B6E;font-size:14px;font-weight:700;margin-left:8px;">
                    ${firstName} ${lastName}
                  </span>
                </div>
                <div style="margin-bottom:8px;">
                  <span style="color:#6B82A8;font-size:12px;font-weight:600;">Email:</span>
                  <span style="color:#0D2B6E;font-size:14px;font-weight:700;margin-left:8px;">
                    ${email}
                  </span>
                </div>
                ${phone ? `<div>
                  <span style="color:#6B82A8;font-size:12px;font-weight:600;">Phone:</span>
                  <span style="color:#0D2B6E;font-size:14px;font-weight:700;margin-left:8px;">
                    ${phone}
                  </span>
                </div>` : ''}
              </div>

              <!-- Next steps -->
              <div style="margin:24px 0;">
                <div style="color:#0D2B6E;font-weight:700;font-size:14px;margin-bottom:14px;">
                  What's next?
                </div>
                ${[
                  ['Apply for Membership', 'Complete the online membership application form and pay the GHS 100.00 registration fee.'],
                  ['Upload Documents', 'Upload your academic certificates, payment receipt and employer declaration form.'],
                  ['Track Your Application', 'Log in anytime to check the status of your application.'],
                ].map(([title, desc], i) => `
                <div style="display:flex;align-items:flex-start;gap:12px;margin-bottom:12px;">
                  <div style="width:24px;height:24px;background:#0D2B6E;border-radius:50%;
                    text-align:center;line-height:24px;color:white;font-size:11px;
                    font-weight:800;flex-shrink:0;">${i + 1}</div>
                  <div>
                    <div style="color:#0D2B6E;font-size:14px;font-weight:700;">${title}</div>
                    <div style="color:#6B82A8;font-size:13px;margin-top:2px;">${desc}</div>
                  </div>
                </div>`).join('')}
              </div>

              <!-- CTA Button -->
              <div style="text-align:center;margin:28px 0;">
                <a href="https://iia-ghana.vercel.app/membership/register"
                  style="display:inline-block;background:#5BBF3E;color:white;
                  padding:14px 32px;border-radius:10px;text-decoration:none;
                  font-size:15px;font-weight:700;letter-spacing:0.02em;
                  box-shadow:0 4px 16px rgba(91,191,62,0.35);">
                  Apply for Membership →
                </a>
              </div>

              <!-- Contact -->
              <div style="background:#F8FFF6;border-radius:10px;padding:16px 20px;margin-top:20px;">
                <div style="color:#0D2B6E;font-weight:700;font-size:13px;margin-bottom:8px;">
                  Need help? Contact IIA Ghana
                </div>
                <div style="color:#2D4A7A;font-size:13px;line-height:1.8;">
                  📞 +233 302 684 879<br/>
                  ✉️ info@iiaghana.com.gh<br/>
                  🌐 www.iiaghana.com.gh
                </div>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#F8FFF6;border-top:2px solid #5BBF3E;
              padding:20px 40px;text-align:center;">
              <div style="color:#6B82A8;font-size:12px;line-height:1.6;">
                © 2026 The Institute of Internal Auditors Ghana. All rights reserved.<br/>
                Association Building, Civil Servants Housing, 2nd Floor, Accra, Ghana
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Welcome email error:', error)
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
  }
}

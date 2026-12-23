import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Resend } from 'resend'
import { requireStaff } from '@/lib/staffAuth'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

const resend = new Resend(process.env.RESEND_API_KEY)

function replyEmail(
  name: string,
  subject: string,
  message: string,
  reply: string
): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"/></head>
<body style="margin:0;padding:0;background:#f4f7f6;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7f6;padding:40px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0"
        style="background:white;border-radius:16px;overflow:hidden;max-width:600px;width:100%;
        box-shadow:0 4px 24px rgba(0,0,0,0.08);">
        <tr>
          <td style="background:#0D2B6E;padding:28px 40px;text-align:center;border-bottom:4px solid #5BBF3E;">
            <div style="color:white;font-size:20px;font-weight:800;">The Institute of Internal Auditors</div>
            <div style="color:#5BBF3E;font-size:13px;font-weight:600;font-style:italic;">Ghana</div>
          </td>
        </tr>
        <tr>
          <td style="padding:36px 40px;">
            <p style="color:#2D4A7A;font-size:15px;line-height:1.8;margin:0 0 12px;">
              Dear ${name},
            </p>
            <p style="color:#2D4A7A;font-size:14px;line-height:1.8;margin:0 0 20px;">
              Thank you for contacting the IIA Ghana Secretariat. In response to your enquiry
              ${subject ? `&ldquo;${subject}&rdquo;` : ''}:
            </p>
            <div style="background:#F0F4FF;border-left:4px solid #0D2B6E;border-radius:8px;
              padding:16px 20px;margin:0 0 20px;color:#0D2B6E;font-size:14px;line-height:1.8;">
              ${reply.replace(/\n/g, '<br/>')}
            </div>
            <p style="color:#2D4A7A;font-size:14px;line-height:1.8;margin:0 0 8px;">
              For anything further, simply reply to this email or call us on
              <strong>+233 302 684 879</strong>.
            </p>
            <p style="color:#6B82A8;font-size:12px;line-height:1.7;margin:24px 0 0;">
              IIA Ghana Secretariat · Association Building, Civil Servants Housing,
              2nd Floor, Accra · info@iiaghana.com.gh
            </p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}

export async function POST(request: NextRequest) {
  try {
    const staff = await requireStaff(request)
    if (!staff) {
      return NextResponse.json({ error: 'Not authorised' }, { status: 401 })
    }

    const { enquiryId, reply } = await request.json()
    if (!enquiryId || !reply?.trim()) {
      return NextResponse.json({ error: 'Enquiry ID and reply text are required' }, { status: 400 })
    }

    const { data: enquiry, error: fetchErr } = await supabase
      .from('enquiries').select('*').eq('id', enquiryId).maybeSingle()
    if (fetchErr || !enquiry) {
      return NextResponse.json({ error: 'Enquiry not found' }, { status: 404 })
    }

    const { error: updErr } = await supabase
      .from('enquiries')
      .update({ status: 'replied', replied_by: staff.email })
      .eq('id', enquiryId)
    if (updErr) {
      return NextResponse.json({ error: updErr.message }, { status: 500 })
    }

    // Email delivery is best-effort: the test sender can only reach the
    // account owner until iiaghana.com.gh is verified on Resend.
    let emailSent = false
    if (process.env.RESEND_API_KEY && enquiry.email) {
      try {
        await resend.emails.send({
          from:    'IIA Ghana <onboarding@resend.dev>',
          to:      'kingselasi2002@gmail.com',
          subject: `Re: ${enquiry.subject || 'Your enquiry to IIA Ghana'} (Test delivery: ${enquiry.email})`,
          html:    replyEmail(enquiry.full_name, enquiry.subject || '', enquiry.message, reply.trim()),
        })
        emailSent = true
      } catch {
        emailSent = false
      }
    }

    await supabase.from('audit_log').insert({
      staff_name: staff.email,
      action:     'Replied to enquiry',
      entity:     'enquiries',
      entity_id:   enquiryId,
      details:    { by: staff.email, to: enquiry.email },
    })

    return NextResponse.json({ success: true, emailSent })

  } catch (error) {
    console.error('Enquiry reply error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

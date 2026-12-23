import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Resend } from 'resend'
import { requireStaff } from '@/lib/staffAuth'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    // ── Staff-only guard ──
    const staff = await requireStaff(request)
    if (!staff) {
      return NextResponse.json({ error: 'Not authorised' }, { status: 401 })
    }

    const { memberId, reason } = await request.json()

    if (!memberId) {
      return NextResponse.json({ error: 'Member ID is required' }, { status: 400 })
    }

    // Get member details
    const { data: member, error: fetchError } = await supabase
      .from('members')
      .select('*')
      .eq('id', memberId)
      .single()

    if (fetchError || !member) {
      return NextResponse.json({ error: 'Member not found' }, { status: 404 })
    }

    // Update status
    const { error: updateError } = await supabase
      .from('members')
      .update({
        status:      'rejected',
        status_note: reason || 'Application did not meet membership requirements.',
      })
      .eq('id', memberId)

    if (updateError) {
      return NextResponse.json({ error: updateError.message }, { status: 500 })
    }

    await supabase.from('audit_log').insert({
      staff_name: staff.email,
      action:     `Rejected membership application`,
      entity:     'members',
      entity_id:   String(memberId),
      details:    { by: staff.email, reason: reason || null, email: member.email },
    })

    // Send rejection email
    if (process.env.RESEND_API_KEY && member.email) {
      const name = `${member.first_name} ${member.last_name}`
      await resend.emails.send({
        from:    'IIA Ghana <onboarding@resend.dev>',
        to:      'kingselasi2002@gmail.com',
        subject: `IIA Ghana Membership Application — Update (Test: ${member.email})`,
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
          <tr>
            <td style="background:#0D2B6E;padding:32px 40px;text-align:center;
              border-bottom:4px solid #5BBF3E;">
              <div style="color:white;font-size:22px;font-weight:800;">
                The Institute of Internal Auditors
              </div>
              <div style="color:#5BBF3E;font-size:14px;font-style:italic;">Ghana</div>
            </td>
          </tr>
          <tr>
            <td style="padding:40px;">
              <h1 style="color:#0D2B6E;font-size:22px;font-weight:800;margin:0 0 16px;">
                Dear ${name},
              </h1>
              <p style="color:#2D4A7A;font-size:15px;line-height:1.8;margin:0 0 16px;">
                Thank you for your interest in IIA Ghana membership. After careful review
                of your application, we regret to inform you that we are unable to approve
                your application at this time.
              </p>
              ${reason ? `
              <div style="background:#FEF2F2;border:1px solid #FECACA;border-radius:10px;
                padding:16px 20px;margin:20px 0;">
                <div style="color:#991B1B;font-weight:700;font-size:14px;margin-bottom:6px;">
                  Reason:
                </div>
                <div style="color:#991B1B;font-size:14px;line-height:1.7;">${reason}</div>
              </div>` : ''}
              <p style="color:#2D4A7A;font-size:14px;line-height:1.8;margin:16px 0;">
                You are welcome to reapply once you have met the membership requirements.
                Please contact us if you have any questions.
              </p>
              <div style="background:#F0F4FF;border-radius:10px;padding:16px 20px;">
                <div style="color:#0D2B6E;font-weight:700;font-size:14px;margin-bottom:8px;">
                  Contact IIA Ghana
                </div>
                <div style="color:#2D4A7A;font-size:13px;line-height:1.8;">
                  📞 +233 302 684 879<br/>
                  ✉️ info@iiaghana.com.gh
                </div>
              </div>
            </td>
          </tr>
          <tr>
            <td style="background:#F8FFF6;border-top:2px solid #5BBF3E;
              padding:20px 40px;text-align:center;">
              <div style="color:#6B82A8;font-size:12px;">
                © 2026 IIA Ghana. All rights reserved.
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
    }

    return NextResponse.json({ success: true })

  } catch (error) {
    console.error('Rejection error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

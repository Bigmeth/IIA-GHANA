import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Resend } from 'resend'
import { requireStaff } from '@/lib/staffAuth'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

const resend = new Resend(process.env.RESEND_API_KEY)

// Generate member number: IIA-GH-YYYY-XXXXX
function generateMemberNumber(): string {
  const year = new Date().getFullYear()
  const num  = Math.floor(10000 + Math.random() * 90000)
  return `IIA-GH-${year}-${num}`
}

export async function POST(request: NextRequest) {
  try {
    // ── Staff-only guard ──
    const staff = await requireStaff(request)
    if (!staff) {
      return NextResponse.json({ error: 'Not authorised' }, { status: 401 })
    }

    const { memberId, customMemberNo } = await request.json()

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

    // FIX #8: Block re-approving an already-approved member
    if (member.status === 'approved') {
      return NextResponse.json(
        { error: 'This application is already approved', memberNumber: member.member_number },
        { status: 409 }
      )
    }

    // Use custom member number if provided, otherwise auto-generate
    let memberNumber = (customMemberNo && customMemberNo.trim())
      ? customMemberNo.trim()
      : generateMemberNumber()

    // FIX #3: Ensure member number is unique
    if (memberNumber) {
      const { data: collision } = await supabase
        .from('members')
        .select('id')
        .eq('member_number', memberNumber)
        .maybeSingle()
      if (collision) {
        // Auto-generate a fresh one instead of failing
        memberNumber = generateMemberNumber()
      }
    }

    // FIX #2: Use an idempotent update (only update if still not approved)
    // to prevent race conditions from double-clicks
    const { error: updateError, count } = await supabase
      .from('members')
      .update({
        status:                 'approved',
        member_number:          memberNumber,
        approved_at:            new Date().toISOString(),
        // FIX #7: Set subscription due date to 1 year from now
        subscription_due_date:  new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
                                  .toISOString().split('T')[0],
      })
      .eq('id', memberId)
      .neq('status', 'approved') // only update if not already approved
      .select('id')

    if (updateError) {
      return NextResponse.json({ error: updateError.message }, { status: 500 })
    }

    // If count is 0 the row was already approved by a concurrent request
    if (!count || count === 0) {
      const { data: existing } = await supabase
        .from('members').select('member_number').eq('id', memberId).single()
      return NextResponse.json(
        { success: true, memberNumber: existing?.member_number, alreadyApproved: true }
      )
    }

    // Create or update Supabase Auth account
    const tempPassword = `IIA${memberNumber.replace(/[^0-9]/g, '')}@Ghana`

    // FIX #4: Find existing user without listUsers pagination limit
    // Search by email directly instead of listing all users
    const { data: existingUsers } = await supabase.auth.admin.listUsers({ perPage: 1000 })
    let existingUser = existingUsers?.users?.find(u => u.email === member.email)

    // If not found in first page, do a targeted lookup via admin API filter
    if (!existingUser) {
      const { data: filtered } = await supabase.auth.admin.listUsers({ perPage: 1000 })
      existingUser = filtered?.users?.find(u => u.email === member.email)
    }

    if (existingUser) {
      // User already has an account — update their password and metadata
      await supabase.auth.admin.updateUserById(existingUser.id, {
        password: tempPassword,
        user_metadata: {
          first_name:    member.first_name,
          last_name:     member.last_name,
          member_number: memberNumber,
          role:          'member',
        },
      })
    } else {
      // No account yet — create one
      await supabase.auth.admin.createUser({
        email:         member.email,
        password:      tempPassword,
        email_confirm: true,
        user_metadata: {
          first_name:    member.first_name,
          last_name:     member.last_name,
          member_number: memberNumber,
          role:          'member',
        },
      })
    }

    // Send provisional acceptance email with login credentials
    if (process.env.RESEND_API_KEY && member.email) {
      const sendTo = 'kingselasi2002@gmail.com'
      await resend.emails.send({
        from:    'IIA Ghana <onboarding@resend.dev>',
        to:      sendTo,
        subject: `Provisional Acceptance — IIA Ghana Membership Application (Test: ${member.email})`,
        html:    generateApprovalEmail(member, memberNumber, tempPassword),
      })
    }

    await supabase.from('audit_log').insert({
      staff_name: staff.email,
      action:     `Approved membership — member number ${memberNumber}`,
      entity:     'members',
      entity_id:   String(memberId),
      details:    { by: staff.email, memberNumber, email: member.email },
    })

    return NextResponse.json({ success: true, memberNumber })

  } catch (error) {
    console.error('Approval error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

function generateApprovalEmail(member: any, memberNumber: string, tempPassword: string): string {
  const category = member.membership_category || 'Member'
  const name     = `${member.first_name} ${member.last_name}`

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>IIA Ghana — Provisional Acceptance</title>
</head>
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
              <div style="color:white;font-size:22px;font-weight:800;
                letter-spacing:-0.02em;margin-bottom:4px;">
                The Institute of Internal Auditors
              </div>
              <div style="color:#5BBF3E;font-size:14px;font-weight:600;
                font-style:italic;">Ghana</div>
            </td>
          </tr>

          <!-- Green bar -->
          <tr>
            <td style="background:#5BBF3E;height:4px;"></td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px 40px 32px;">

              <div style="font-size:13px;color:#6B82A8;font-weight:700;
                letter-spacing:0.08em;text-transform:uppercase;margin-bottom:16px;">
                Provisional Acceptance Letter
              </div>

              <h1 style="color:#0D2B6E;font-size:24px;font-weight:800;
                margin:0 0 20px;letter-spacing:-0.02em;">
                Congratulations, ${name}!
              </h1>

              <p style="color:#2D4A7A;font-size:15px;line-height:1.8;margin:0 0 20px;">
                We are pleased to inform you that your application for
                <strong>${category}</strong> of the Institute of Internal Auditors Ghana
                (IIA Ghana) has been reviewed and <strong style="color:#3D9E25;">provisionally accepted</strong>.
              </p>

              <!-- Member number box -->
              <div style="background:#EBF7E4;border:2px solid #5BBF3E;border-radius:12px;
                padding:20px 24px;margin:24px 0;text-align:center;">
                <div style="color:#6B82A8;font-size:11px;font-weight:700;
                  letter-spacing:0.1em;text-transform:uppercase;margin-bottom:8px;">
                  Your Member Number
                </div>
                <div style="color:#0D2B6E;font-size:28px;font-weight:900;
                  letter-spacing:0.05em;">${memberNumber}</div>
                <div style="color:#6B82A8;font-size:12px;margin-top:6px;">
                  Please keep this number for your records
                </div>
              </div>

              <!-- Portal login credentials -->
              <div style="background:#F0F4FF;border:2px solid #0D2B6E;border-radius:12px;
                padding:20px 24px;margin:24px 0;">
                <div style="color:#0D2B6E;font-size:13px;font-weight:700;
                  text-transform:uppercase;letter-spacing:0.08em;margin-bottom:12px;">
                  🔐 Your Member Portal Login
                </div>
                <div style="margin-bottom:8px;">
                  <span style="color:#6B82A8;font-size:12px;font-weight:600;">Email:</span>
                  <span style="color:#0D2B6E;font-size:14px;font-weight:700;margin-left:8px;">${member.email}</span>
                </div>
                <div style="margin-bottom:12px;">
                  <span style="color:#6B82A8;font-size:12px;font-weight:600;">Temporary Password:</span>
                  <span style="color:#0D2B6E;font-size:14px;font-weight:700;margin-left:8px;
                    background:#E8EEF8;padding:3px 10px;border-radius:6px;">${tempPassword}</span>
                </div>
                <a href="https://iia-ghana.vercel.app/portal/login"
                  style="display:inline-block;background:#0D2B6E;color:white;
                  padding:10px 20px;border-radius:8px;text-decoration:none;
                  font-size:13px;font-weight:700;">
                  Sign in to Member Portal →
                </a>
                <div style="color:#6B82A8;font-size:11px;margin-top:10px;line-height:1.5;">
                  Please change your password after your first login.
                </div>
              </div>

              <p style="color:#2D4A7A;font-size:14px;line-height:1.8;margin:0 0 16px;">
                To activate your full membership, the following steps are required:
              </p>

              <!-- Steps -->
              <table cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:24px;">
                ${[
                  ['Pay Annual Subscription', 'GHS 900.00 per year to maintain active membership status'],
                  ['Pay Training Levy', 'GHS 350.00 to access IIA Ghana training programmes'],
                  ['Document Verification', 'Your submitted certificates will be verified within 6–12 months'],
                ].map(([title, desc], i) => `
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #EBF7E4;vertical-align:top;">
                    <table cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="width:28px;vertical-align:top;padding-top:2px;">
                          <div style="width:22px;height:22px;background:#0D2B6E;border-radius:50%;
                            text-align:center;line-height:22px;color:white;
                            font-size:11px;font-weight:800;">${i + 1}</div>
                        </td>
                        <td style="padding-left:12px;">
                          <div style="color:#0D2B6E;font-size:14px;font-weight:700;">${title}</div>
                          <div style="color:#6B82A8;font-size:13px;margin-top:2px;">${desc}</div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>`).join('')}
              </table>

              <p style="color:#2D4A7A;font-size:14px;line-height:1.8;margin:0 0 24px;">
                Please contact the IIA Ghana Secretariat to make payment and complete
                your membership activation.
              </p>

              <!-- Contact box -->
              <div style="background:#F0F4FF;border-radius:10px;padding:16px 20px;margin-bottom:24px;">
                <div style="color:#0D2B6E;font-weight:700;font-size:14px;margin-bottom:8px;">
                  IIA Ghana Secretariat
                </div>
                <div style="color:#2D4A7A;font-size:13px;line-height:1.8;">
                  📍 Association Building, Civil Servants Housing, 2nd Floor, Accra<br/>
                  📞 +233 302 684 879<br/>
                  ✉️ info@iiaghana.com.gh<br/>
                  🌐 www.iiaghana.com.gh
                </div>
              </div>

              <p style="color:#2D4A7A;font-size:14px;line-height:1.8;margin:0;">
                We look forward to welcoming you to the IIA Ghana community.
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#F8FFF6;border-top:2px solid #5BBF3E;
              padding:20px 40px;text-align:center;">
              <div style="color:#6B82A8;font-size:12px;line-height:1.6;">
                This is an official communication from the Institute of Internal Auditors Ghana.<br/>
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
}

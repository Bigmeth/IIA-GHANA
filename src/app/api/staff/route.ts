import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { requireStaff } from '@/lib/staffAuth'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

async function setStaffPassword(email: string, password: string) {
  // Resolve the auth user by email, then update by id
  const { data: users } = await supabase.auth.admin.listUsers()
  const user = users?.users?.find(u => u.email === email)
  if (!user) return false
  await supabase.auth.admin.updateUserById(user.id, { password })
  return true
}

function generateTempPassword(): string {
  const num = Math.floor(1000 + Math.random() * 9000)
  return `IIA-Staff-${num}@Ghana`
}

async function audit(staff: { email: string }, action: string, target: string) {
  await supabase.from('audit_log').insert({
    staff_name: staff.email,
    action,
    entity:     'staff',
    entity_id:   target,
    details:     { by: staff.email, at: new Date().toISOString() },
  })
}

export async function POST(request: NextRequest) {
  try {
    const staff = await requireStaff(request)
    if (!staff) {
      return NextResponse.json({ error: 'Not authorised' }, { status: 401 })
    }
    if (staff.role !== 'super_admin') {
      return NextResponse.json(
        { error: 'Only a Super Admin can manage staff accounts' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const action: string = body.action

    /* ── Create a new staff account ── */
    if (action === 'create') {
      const fullName: string = (body.fullName || '').trim()
      const email:    string = (body.email || '').trim().toLowerCase()
      const role:     string = body.role || 'officer'

      if (!fullName || !email) {
        return NextResponse.json({ error: 'Name and email are required' }, { status: 400 })
      }

      // No duplicate staff rows
      const { data: existing } = await supabase
        .from('staff').select('email').eq('email', email).maybeSingle()
      if (existing) {
        return NextResponse.json({ error: 'A staff record already exists for that email' }, { status: 409 })
      }

      const tempPassword = generateTempPassword()

      // Create the auth account (ok if it already exists — we then just link)
      const { error: createErr } = await supabase.auth.admin.createUser({
        email:         email,
        password:      tempPassword,
        email_confirm: true,
        user_metadata: { role: 'staff', full_name: fullName },
      })
      if (createErr && !/already.*registered/i.test(createErr.message)) {
        return NextResponse.json({ error: 'Could not create login: ' + createErr.message }, { status: 500 })
      }
      if (createErr) {
        // Account exists — rotate its password so the admin can hand over fresh credentials
        await setStaffPassword(email, tempPassword)
      }

      const { error: insertErr } = await supabase.from('staff').upsert(
        { full_name: fullName, email, role, is_active: true },
        { onConflict: 'email' }
      )
      if (insertErr) {
        return NextResponse.json({ error: insertErr.message }, { status: 500 })
      }

      await audit(staff, `Added staff account (${role})`, email)
      return NextResponse.json({ success: true, tempPassword })
    }

    /* ── Activate / deactivate a staff account ── */
    if (action === 'toggle') {
      const email: string = (body.email || '').trim().toLowerCase()
      const active: boolean = !!body.active

      if (email === staff.email && !active) {
        return NextResponse.json({ error: 'You cannot deactivate your own account' }, { status: 400 })
      }

      const { error: updErr } = await supabase
        .from('staff').update({ is_active: active }).eq('email', email)
      if (updErr) {
        return NextResponse.json({ error: updErr.message }, { status: 500 })
      }

      await audit(staff, active ? 'Reactivated staff account' : 'Deactivated staff account', email)
      return NextResponse.json({ success: true })
    }

    /* ── Reset a staff password ── */
    if (action === 'reset') {
      const email: string = (body.email || '').trim().toLowerCase()
      const tempPassword = generateTempPassword()

      const ok = await setStaffPassword(email, tempPassword)
      if (!ok) {
        return NextResponse.json({ error: 'No login exists for that email' }, { status: 404 })
      }

      await audit(staff, 'Reset staff password', email)
      return NextResponse.json({ success: true, tempPassword })
    }

    return NextResponse.json({ error: 'Unknown action' }, { status: 400 })

  } catch (error) {
    console.error('Staff admin error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

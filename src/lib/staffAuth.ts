import { createClient } from '@supabase/supabase-js'

const url        = process.env.NEXT_PUBLIC_SUPABASE_URL!
const anonKey    = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

export interface StaffIdentity {
  email: string
  role:  string
}

/**
 * Verifies the caller of an API route is an active IIA Ghana staff member.
 * Reads the Supabase access token from the Authorization header, resolves
 * the auth user, then looks the email up in the staff table using the
 * service-role client (bypasses RLS). Returns null when not staff.
 */
export async function requireStaff(request: Request): Promise<StaffIdentity | null> {
  const header = request.headers.get('authorization') || ''
  const token  = header.replace(/^Bearer\s+/i, '')
  if (!token) return null

  // Verify the JWT with the anon client
  const anon = createClient(url, anonKey)
  const { data: { user } } = await anon.auth.getUser(token)
  if (!user?.email) return null

  // Look the email up in the staff table with the service client
  const admin = createClient(url, serviceKey)
  const { data: staff } = await admin
    .from('staff')
    .select('email, role')
    .eq('email', user.email)
    .eq('is_active', true)
    .maybeSingle()

  return staff ?? null
}

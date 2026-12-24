import { supabase } from './supabase'

// ── Upload a file to Supabase Storage and return the public URL ──
async function uploadFile(
  file: File,
  bucket: string,
  path: string
): Promise<string | null> {
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, { upsert: true })

  if (error) {
    console.error(`Upload error (${bucket}/${path}):`, error)
    return null
  }

  const { data: urlData } = supabase.storage
    .from(bucket)
    .getPublicUrl(data.path)

  return urlData.publicUrl
}

// ── Generate a unique reference number ──
function generateRefNumber(): string {
  const year   = new Date().getFullYear()
  const random = Math.floor(100000 + Math.random() * 900000)
  return `IIA-GH-${year}-${random}`
}

// ── Main submit function ──
export async function submitApplication(
  form: {
    firstName: string; lastName: string; otherNames: string
    dob: string; gender: string; nationality: string
    photo: File | null
    email: string; phone: string; altPhone: string
    homeAddress: string; city: string; region: string
    postalAddress: string; digitalAddress: string
    employer: string; jobTitle: string; department: string
    employerAddress: string; workPhone: string; workEmail: string
    supervisorName: string; supervisorTitle: string; supervisorEmail: string
    yearsExperience: string
    highestQualification: string; institution: string; yearGraduated: string
    otherQualifications: string; professionalCerts: string; certFiles: File[]
    membershipCategory: string; referredBy: string; referralMemberNo: string
    paymentMethod: string; paymentReceipt: File | null
    declareName: string; declareDate: string
    agreeEthics: boolean; agreeAccuracy: boolean
    employerDeclaration: File | null
  },
  onProgress?: (msg: string) => void
): Promise<{ success: boolean; refNumber?: string; error?: string }> {

  try {
    // ── FIX #1: Block duplicate applications ──
    // Check if this user or email already has a pending/approved/under-review application
    const { data: { session } } = await supabase.auth.getSession()
    const userId = session?.user?.id || null
    const email  = form.email.trim().toLowerCase()

    const { data: existing } = await supabase
      .from('members')
      .select('id, status')
      .or(
        userId
          ? `user_id.eq.${userId},email.eq.${email}`
          : `email.eq.${email}`
      )
      .not('status', 'eq', 'rejected')
      .maybeSingle()

    if (existing) {
      return {
        success: false,
        error:   'You already have an active application on file. Please log in to your portal to check its status.',
      }
    }

    const refNumber = generateRefNumber()
    const memberId  = `${Date.now()}`

    // ── Upload required files first (payment receipt + employer declaration) ──
    onProgress?.('Uploading payment receipt...')
    const paymentReceiptUrl = form.paymentReceipt
      ? await uploadFile(form.paymentReceipt, 'payment-receipts', `${memberId}/receipt.${form.paymentReceipt.name.split('.').pop()}`)
      : null

    onProgress?.('Uploading employer declaration...')
    const employerDeclarationUrl = form.employerDeclaration
      ? await uploadFile(form.employerDeclaration, 'declarations', `${memberId}/declaration.${form.employerDeclaration.name.split('.').pop()}`)
      : null

    // ── Upload optional files in parallel ──
    onProgress?.('Uploading documents...')
    const [photoUrl, ...certUrls] = await Promise.all([
      form.photo
        ? uploadFile(form.photo, 'member-photos', `${memberId}/photo.${form.photo.name.split('.').pop()}`)
        : Promise.resolve(null),
      ...form.certFiles.map((cert, i) =>
        uploadFile(cert, 'certificates', `${memberId}/cert-${i}.${cert.name.split('.').pop()}`)
      ),
    ])

    const validCertUrls = certUrls.filter((u): u is string => !!u)

    onProgress?.('Saving your application...')

    const { error } = await supabase.from('members').insert({
      ref_number:               refNumber,
      user_id:                  userId,

      first_name:               form.firstName.trim(),
      last_name:                form.lastName.trim(),
      other_names:              form.otherNames.trim() || null,
      date_of_birth:            form.dob || null,
      gender:                   form.gender || null,
      nationality:              form.nationality || null,
      photo_url:                photoUrl,

      email:                    email,
      phone:                    form.phone.trim(),
      alt_phone:                form.altPhone.trim() || null,
      home_address:             form.homeAddress.trim(),
      city:                     form.city.trim(),
      region:                   form.region || null,
      postal_address:           form.postalAddress.trim() || null,
      digital_address:          form.digitalAddress.trim() || null,

      employer:                 form.employer.trim(),
      job_title:                form.jobTitle.trim(),
      department:               form.department.trim() || null,
      employer_address:         form.employerAddress.trim() || null,
      work_phone:               form.workPhone.trim() || null,
      work_email:               form.workEmail.trim().toLowerCase() || null,
      supervisor_name:          form.supervisorName.trim() || null,
      supervisor_title:         form.supervisorTitle.trim() || null,
      supervisor_email:         form.supervisorEmail.trim().toLowerCase() || null,
      years_experience:         form.yearsExperience || null,

      highest_qualification:    form.highestQualification || null,
      institution:              form.institution.trim() || null,
      year_graduated:           form.yearGraduated.trim() || null,
      other_qualifications:     form.otherQualifications.trim() || null,
      professional_certs:       form.professionalCerts.trim() || null,
      cert_files_urls:          validCertUrls.length > 0 ? validCertUrls : null,

      membership_category:      form.membershipCategory || null,
      referred_by:              form.referredBy.trim() || null,
      referral_member_no:       form.referralMemberNo.trim() || null,

      payment_method:           form.paymentMethod || null,
      payment_receipt_url:      paymentReceiptUrl,
      payment_verified:         false,

      employer_declaration_url: employerDeclarationUrl,
      declaration_verified:     false,

      declare_name:             form.declareName.trim(),
      declare_date:             form.declareDate || null,
      agree_ethics:             form.agreeEthics,
      agree_accuracy:           form.agreeAccuracy,

      status:                   'pending',
    })

    if (error) {
      console.error('Supabase insert error:', error)
      return { success: false, error: error.message }
    }

    return { success: true, refNumber }

  } catch (err) {
    console.error('Submission error:', err)
    return { success: false, error: 'An unexpected error occurred. Please try again.' }
  }
}

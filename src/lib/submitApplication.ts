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
  const year = new Date().getFullYear()
  const random = Math.floor(100000 + Math.random() * 900000)
  return `IIA-GH-${year}-${random}`
}

// ── Main submit function ──
export async function submitApplication(form: {
  // Personal
  firstName: string; lastName: string; otherNames: string
  dob: string; gender: string; nationality: string
  photo: File | null

  // Contact
  email: string; phone: string; altPhone: string
  homeAddress: string; city: string; region: string
  postalAddress: string; digitalAddress: string

  // Employment
  employer: string; jobTitle: string; department: string
  employerAddress: string; workPhone: string; workEmail: string
  supervisorName: string; supervisorTitle: string; supervisorEmail: string
  yearsExperience: string

  // Qualifications
  highestQualification: string; institution: string; yearGraduated: string
  otherQualifications: string; professionalCerts: string; certFiles: File[]

  // Membership
  membershipCategory: string; referredBy: string; referralMemberNo: string
  paymentMethod: string; paymentReceipt: File | null

  // Declaration
  declareName: string; declareDate: string
  agreeEthics: boolean; agreeAccuracy: boolean
  employerDeclaration: File | null
}): Promise<{ success: boolean; refNumber?: string; error?: string }> {

  try {
    const refNumber = generateRefNumber()
    const memberId = `${Date.now()}`

    // ── Upload files concurrently ──
    const [
      photoUrl,
      paymentReceiptUrl,
      employerDeclarationUrl,
    ] = await Promise.all([
      form.photo
        ? uploadFile(form.photo, 'member-photos', `${memberId}/photo.${form.photo.name.split('.').pop()}`)
        : Promise.resolve(null),
      form.paymentReceipt
        ? uploadFile(form.paymentReceipt, 'payment-receipts', `${memberId}/receipt.${form.paymentReceipt.name.split('.').pop()}`)
        : Promise.resolve(null),
      form.employerDeclaration
        ? uploadFile(form.employerDeclaration, 'declarations', `${memberId}/declaration.${form.employerDeclaration.name.split('.').pop()}`)
        : Promise.resolve(null),
    ])

    // Upload certificates
    const certUrls: string[] = []
    for (const cert of form.certFiles) {
      const url = await uploadFile(cert, 'certificates', `${memberId}/cert-${Date.now()}.${cert.name.split('.').pop()}`)
      if (url) certUrls.push(url)
    }

    // ── Insert into members table ──
    // Also store user_id if logged in
    const { data: { session } } = await supabase.auth.getSession()
    const userId = session?.user?.id || null

    const { error } = await supabase.from('members').insert({
      ref_number:            refNumber,
      user_id:               userId,

      // Personal
      first_name:            form.firstName.trim(),
      last_name:             form.lastName.trim(),
      other_names:           form.otherNames.trim() || null,
      date_of_birth:         form.dob || null,
      gender:                form.gender || null,
      nationality:           form.nationality || null,
      photo_url:             photoUrl,

      // Contact
      email:                 form.email.trim().toLowerCase(),
      phone:                 form.phone.trim(),
      alt_phone:             form.altPhone.trim() || null,
      home_address:          form.homeAddress.trim(),
      city:                  form.city.trim(),
      region:                form.region || null,
      postal_address:        form.postalAddress.trim() || null,
      digital_address:       form.digitalAddress.trim() || null,

      // Employment
      employer:              form.employer.trim(),
      job_title:             form.jobTitle.trim(),
      department:            form.department.trim() || null,
      employer_address:      form.employerAddress.trim() || null,
      work_phone:            form.workPhone.trim() || null,
      work_email:            form.workEmail.trim().toLowerCase() || null,
      supervisor_name:       form.supervisorName.trim() || null,
      supervisor_title:      form.supervisorTitle.trim() || null,
      supervisor_email:      form.supervisorEmail.trim().toLowerCase() || null,
      years_experience:      form.yearsExperience || null,

      // Qualifications
      highest_qualification: form.highestQualification || null,
      institution:           form.institution.trim() || null,
      year_graduated:        form.yearGraduated.trim() || null,
      other_qualifications:  form.otherQualifications.trim() || null,
      professional_certs:    form.professionalCerts.trim() || null,
      cert_files_urls:       certUrls.length > 0 ? certUrls : null,

      // Membership
      membership_category:   form.membershipCategory || null,
      referred_by:           form.referredBy.trim() || null,
      referral_member_no:    form.referralMemberNo.trim() || null,

      // Payment
      payment_method:        form.paymentMethod || null,
      payment_receipt_url:   paymentReceiptUrl,
      payment_verified:      false,

      // Employer declaration
      employer_declaration_url: employerDeclarationUrl,
      declaration_verified:  false,

      // Declaration
      declare_name:          form.declareName.trim(),
      declare_date:          form.declareDate || null,
      agree_ethics:          form.agreeEthics,
      agree_accuracy:        form.agreeAccuracy,

      // Status
      status:                'pending',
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

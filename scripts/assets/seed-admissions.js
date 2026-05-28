'use strict'

/**
 * Seed script: inserts Admissions module records for biet-college tenant.
 * Usage: node scripts/seed-admissions.js
 * Requires MONGODB_URI in .env
 */

require('dotenv').config()
const mongoose = require('mongoose')
const { ulid }  = require('../src/layers/common/node_modules/ulid')

const {
  AdmissionsOverview,
  AdmissionsProgram,
  UGCourse,
  PGCourse,
  EligibilityEntry,
  AdmissionStep,
  ImportantDate,
  Prospectus,
  FeeDocument,
  Scholarship,
  AuditStatement,
  AdmissionsContact,
  WhyEnquire,
  EnquiryCategory,
  InfoBlock,
} = require('../src/app-modules/admissions-management/schemas/admissions.model')

// ── Constants ─────────────────────────────────────────────────────────────────

const TENANT_ID = 'biet-college'

// ── Data ──────────────────────────────────────────────────────────────────────

const OVERVIEW = {
  headline:    'Admissions 2026–27',
  subheadline: 'Applications open for the July 2026 intake',
  description: 'BIET welcomes applications for its undergraduate and postgraduate engineering programmes for the academic year 2026–27. Admissions are through KCET, COMEDK, and management quota seats. Our merit-based process ensures equal opportunity for all eligible candidates.',
  highlights: [
    'NAAC Accredited Institution — Grade A',
    'VTU affiliated programmes with strong industry exposure',
    'Scholarships available for meritorious and economically weaker students',
    'State-of-the-art laboratories and research facilities',
    'Dedicated placement cell with 300+ recruiting companies',
  ],
  image_url:  '',
  banner_url: '',
}

const PROGRAMS = [
  { level: 'UG',      name: 'Bachelor of Engineering (B.E.)', duration: '4 Years', seats: 360, description: 'Our flagship undergraduate engineering degree affiliated to Visvesvaraya Technological University (VTU), Belagavi. Choose from six specialisations aligned with industry demand.', eligibility: '10+2 / 2nd PUC with PCM. Valid KCET / COMEDK / JEE score.', order: 1 },
  { level: 'PG',      name: 'Master of Technology (M.Tech.)', duration: '2 Years', seats: 60,  description: 'Postgraduate programme for engineers seeking advanced specialisation in emerging technology domains, with research and industry collaboration.',                               eligibility: 'B.E. / B.Tech. in relevant discipline with minimum 50% aggregate. Valid GATE score preferred.', order: 2 },
  { level: 'Diploma', name: 'Diploma in Engineering',          duration: '3 Years', seats: 120, description: 'Lateral-entry pathway into engineering. Students who complete the diploma can seek direct admission to the 2nd year of B.E. programmes.',                                  eligibility: '10th pass with minimum 35% aggregate.', order: 3 },
]

const UG_COURSES = [
  { name: 'Computer Science & Engineering',          code: 'CSE', duration: '4 Years', seats: 120, description: 'Covers algorithms, AI/ML, cloud computing, cybersecurity, and software engineering with strong industry partnerships.', order: 1 },
  { name: 'Electronics & Communication Engineering', code: 'ECE', duration: '4 Years', seats: 60,  description: 'Focuses on VLSI, embedded systems, signal processing, wireless communication, and IoT.', order: 2 },
  { name: 'Mechanical Engineering',                  code: 'ME',  duration: '4 Years', seats: 60,  description: 'Covers thermodynamics, manufacturing, CAD/CAM, robotics, and renewable energy systems.', order: 3 },
  { name: 'Civil Engineering',                       code: 'CV',  duration: '4 Years', seats: 60,  description: 'Structural analysis, construction management, environmental engineering, and surveying.', order: 4 },
  { name: 'Electrical & Electronics Engineering',    code: 'EEE', duration: '4 Years', seats: 60,  description: 'Power systems, control systems, electrical machines, and smart grid technologies.', order: 5 },
  { name: 'Information Science & Engineering',       code: 'ISE', duration: '4 Years', seats: 60,  description: 'Database management, networking, web technologies, big data, and information security.', order: 6 },
]

const PG_COURSES = [
  { name: 'Computer Science & Engineering', code: 'M.Tech-CSE',  duration: '2 Years', seats: 24, description: 'Advanced coursework in machine learning, distributed systems, and software architecture.', order: 1 },
  { name: 'VLSI Design & Embedded Systems', code: 'M.Tech-VLSI', duration: '2 Years', seats: 18, description: 'Chip design, HDL programming, embedded C, and real-time operating systems.', order: 2 },
  { name: 'Structural Engineering',          code: 'M.Tech-STR',  duration: '2 Years', seats: 18, description: 'Advanced structural analysis, earthquake engineering, and construction project management.', order: 3 },
]

const ELIGIBILITY_ENTRIES = [
  { title: 'Academic Qualifications',   description: 'Candidates must have passed 10+2 (or equivalent 2nd PUC) from a recognised board with Physics, Chemistry, and Mathematics as compulsory subjects. A minimum aggregate of 45% marks is required (40% for SC/ST/OBC candidates as per government norms).', order: 1 },
  { title: 'Entrance Examination',      description: 'Candidates must have a valid score in one of the following: Karnataka Common Entrance Test (KCET), COMEDK UGET, or JEE Main. NRI and management quota seats are available without entrance exam scores.', order: 2 },
  { title: 'Age Limit',                 description: 'There is no upper age limit for admission to B.E. programmes. For M.Tech., candidates must hold a relevant B.E./B.Tech. degree with a minimum of 50% aggregate marks (45% for SC/ST).', order: 3 },
  { title: 'Domicile & Quota',          description: 'Karnataka domicile candidates are eligible for government quota seats through KCET. Non-domicile and all-India candidates may apply under the management quota or through COMEDK.', order: 4 },
  { title: 'Documents Required',        description: '10th and 12th mark sheets and pass certificates, KCET/COMEDK/JEE scorecard, Transfer Certificate, Migration Certificate (if applicable), Caste/Income certificate (if applicable), and six passport-size photographs.', order: 5 },
]

const ADMISSION_STEPS = [
  { order: 1, title: 'Check Eligibility',           description: 'Review the eligibility criteria for your preferred programme. Ensure you have the required academic qualifications and a valid entrance exam score.',                                   icon_name: 'ClipboardCheck' },
  { order: 2, title: 'Fill Online Application',      description: 'Complete the online application form at the BIET admissions portal. Upload scanned copies of all required documents and a recent passport-size photograph.',                            icon_name: 'FileText' },
  { order: 3, title: 'Pay Application Fee',          description: 'Pay the non-refundable application fee of ₹500 online via UPI, net banking, or debit/credit card. Keep the payment confirmation for your records.',                                    icon_name: 'CreditCard' },
  { order: 4, title: 'Counselling & Seat Allotment', description: 'Attend the KCET/COMEDK counselling process or the BIET management counselling as per your category. Seat allotment is based on merit and availability.',                             icon_name: 'Users' },
  { order: 5, title: 'Document Verification',        description: 'Report to the BIET admissions office with original documents for verification. Any discrepancy in documents may result in cancellation of provisional admission.',                       icon_name: 'ShieldCheck' },
  { order: 6, title: 'Fee Payment & Enrolment',      description: 'Pay the first-semester tuition and other fees at the accounts office. Collect your student ID, library card, and timetable. Classes commence as per the academic calendar.',            icon_name: 'GraduationCap' },
]

const IMPORTANT_DATES = [
  { event: 'KCET Examination',                  date: '2026-04-22', description: 'Karnataka Common Entrance Test for all government quota seats.',          category: 'Entrance Exam' },
  { event: 'COMEDK UGET',                        date: '2026-05-10', description: 'Common Entrance Test for private engineering colleges in Karnataka.',      category: 'Entrance Exam' },
  { event: 'JEE Main (Session 2)',               date: '2026-05-02', description: 'National-level exam for NRI / management quota applicants.',               category: 'Entrance Exam' },
  { event: 'Online Application Opens',           date: '2026-06-01', description: 'BIET management quota application portal goes live.',                      category: 'Application'   },
  { event: 'Application Deadline',               date: '2026-07-10', description: 'Last date to submit the completed application form with all documents.',    category: 'Application'   },
  { event: 'KCET Counselling Round 1',           date: '2026-07-15', description: 'First round of government quota seat allotment via KEA.',                  category: 'Counselling'   },
  { event: 'KCET Counselling Round 2',           date: '2026-07-28', description: 'Second round of government quota seat allotment via KEA.',                 category: 'Counselling'   },
  { event: 'Management Counselling',             date: '2026-08-05', description: 'BIET in-house counselling for management and NRI quota seats.',             category: 'Counselling'   },
  { event: 'Document Verification Deadline',     date: '2026-08-12', description: 'All admitted students must submit original documents by this date.',        category: 'Admission'     },
  { event: 'Fee Payment Deadline',               date: '2026-08-14', description: 'Last date to pay first-semester fees and confirm enrolment.',               category: 'Admission'     },
  { event: 'Commencement of Classes (2026–27)', date: '2026-08-18', description: 'First day of classes for all first-year students.',                         category: 'Academic'      },
]

const PROSPECTUS = {
  title:       'BIET Prospectus 2026–27',
  description: 'The official BIET admissions prospectus containing programme details, fee structure, eligibility criteria, facilities overview, and campus life information for the academic year 2026–27.',
  file_url:    '#',
  file_name:   'BIET-Prospectus-2026-27.pdf',
}

const FEE_DOCUMENTS = [
  { title: 'B.E. Tuition Fee Structure 2026–27', file_url: '#', file_name: 'BE-Fee-Structure-2026-27.pdf'   },
  { title: 'M.Tech. Fee Structure 2026–27',       file_url: '#', file_name: 'MTech-Fee-Structure-2026-27.pdf' },
  { title: 'Hostel & Mess Fee Structure 2026–27', file_url: '#', file_name: 'Hostel-Fee-2026-27.pdf'         },
]

const SCHOLARSHIPS = [
  // State
  { type: 'STATE', name: 'Post-Matric Scholarship (SC/ST)',        description: 'Sponsored by the Social Welfare Department, Government of Karnataka.',                       amount: '₹12,000 – ₹18,000 / year', eligibility: 'SC/ST students with family income below ₹2.5 lakh/year.', order: 1 },
  { type: 'STATE', name: 'Backward Class Post-Matric Scholarship', description: 'For OBC students from Karnataka.',                                                           amount: '₹7,000 – ₹10,000 / year',  eligibility: 'OBC students with family income below ₹1 lakh/year.',   order: 2 },
  { type: 'STATE', name: 'Minority Students Scholarship',          description: 'Karnataka Minorities Development Corporation scholarship.',                                   amount: '₹6,000 / year',             eligibility: 'Muslim, Christian, Jain, Buddhist, Parsi, Sikh students with income < ₹2L.', order: 3 },
  // Government of India
  { type: 'GOVERNMENT_OF_INDIA', name: 'Central Sector Scholarship',    description: 'Ministry of Education scholarship for meritorious students from low-income families.', amount: '₹20,000 / year',            eligibility: 'Top 20 percentile in Class XII with family income < ₹4.5 lakh/year.', order: 1 },
  { type: 'GOVERNMENT_OF_INDIA', name: "Prime Minister's Scholarship",  description: 'For wards of ex-servicemen and coast guard personnel.',                                  amount: '₹30,000 / year',            eligibility: 'Ward of ex-serviceman / coast guard personnel. Min. 60% in Class XII.', order: 2 },
  { type: 'GOVERNMENT_OF_INDIA', name: 'National Overseas Scholarship',  description: 'For SC/ST candidates pursuing higher education.',                                       amount: 'Full tuition + stipend',    eligibility: 'SC/ST candidates, selected through merit.', order: 3 },
  // Institutional
  { type: 'INSTITUTIONAL', name: 'BIET Merit Scholarship',       description: 'Awarded to the top 3 rank holders in each branch at the end of each academic year.',         amount: 'Full fee waiver',           eligibility: 'SGPA ≥ 9.0 in the previous academic year with no backlogs.',    order: 1 },
  { type: 'INSTITUTIONAL', name: 'BIET Sports Excellence Award', description: 'For students who represent the state or national level in recognised sports.',                amount: '₹25,000 / year',            eligibility: 'State/National level representation with minimum 60% attendance.', order: 2 },
  { type: 'INSTITUTIONAL', name: 'BIET Need-Based Grant',        description: 'For economically weaker students with strong academic performance.',                          amount: 'Up to 50% fee waiver',      eligibility: 'Family income < ₹3 lakh/year. Minimum CGPA 7.0.',               order: 3 },
  // Others
  { type: 'OTHERS', name: 'Vidyasiri Scholarship',                description: 'Eka Kalyana Karnataka scheme for students belonging to backward communities.',               amount: '₹8,000 / year',             eligibility: 'Students from EBC category with income < ₹1.5 lakh/year.',     order: 1 },
  { type: 'OTHERS', name: "Chief Minister's Special Scholarship", description: 'Special grant for meritorious students from rural Karnataka.',                               amount: '₹15,000 / year',            eligibility: 'Rural domicile. First-generation college student. Min. 80% in Class XII.', order: 2 },
]

const AUDIT_STATEMENTS = [
  { year: '2024-25', title: 'Annual Accounts & Audit Report 2024–25', file_url: '#', file_name: 'Audit-Report-2024-25.pdf' },
  { year: '2023-24', title: 'Annual Accounts & Audit Report 2023–24', file_url: '#', file_name: 'Audit-Report-2023-24.pdf' },
  { year: '2022-23', title: 'Annual Accounts & Audit Report 2022–23', file_url: '#', file_name: 'Audit-Report-2022-23.pdf' },
]

const WHY_ENQUIRE = {
  title: 'Why Enquire With BIET?',
  points: [
    'NAAC accredited with Grade A — recognised academic excellence',
    'VTU affiliated degrees accepted by top recruiters across India',
    'Dedicated admissions team available Mon–Sat, 9am to 5pm',
    'Zero hidden charges — complete fee transparency from day one',
    'Scholarship guidance for state, central, and institutional grants',
    'Campus tour available every Saturday — experience BIET first-hand',
  ],
}

const ENQUIRY_CATEGORIES = [
  { title: 'Admissions Process',       description: 'Questions about eligibility, application procedure, entrance exams, counselling, and seat allotment.' },
  { title: 'Fee & Scholarships',       description: 'Queries related to tuition fees, hostel charges, available scholarships, and fee payment schedules.' },
  { title: 'Programmes & Courses',     description: 'Information about B.E., M.Tech., and Diploma programmes, branches, and curriculum details.' },
  { title: 'Hostel & Facilities',      description: 'Questions about on-campus accommodation, mess facility, labs, library, and sports infrastructure.' },
  { title: 'Placements & Internships', description: 'Enquiries about placement statistics, recruiting companies, internship opportunities, and career support.' },
  { title: 'Other',                    description: 'Any other general enquiry not covered under the above categories.' },
]

const INFO_BLOCKS = [
  { type: 'PHONE',        description: '+91 8312 226001 / +91 8312 226002' },
  { type: 'EMAIL',        description: 'admissions@biet.ac.in' },
  { type: 'OFFICE_HOURS', description: 'Monday – Saturday: 9:00 AM – 5:00 PM (Closed on public holidays)' },
]

// Contacts are updated via mutation, but seeded here so they exist as stubs
const CONTACTS = [
  { role: 'Admissions Officer', name: '', phone: '', email: '', office_location: '' },
  { role: 'Principal',          name: '', phone: '', email: '', office_location: '' },
]

// ── Helpers ───────────────────────────────────────────────────────────────────

async function seedMany(label, items, insertFn) {
  let inserted = 0, skipped = 0
  for (const item of items) {
    const result = await insertFn(item)
    if (result === 'skip') skipped++
    else inserted++
  }
  console.log(`${label} — inserted: ${inserted}, skipped: ${skipped}`)
}

// ── Seed functions ────────────────────────────────────────────────────────────

async function seedOverview() {
  const exists = await AdmissionsOverview.findOne({ tenant_id: TENANT_ID })
  if (exists) { console.log('AdmissionsOverview — skipped (already exists)'); return }
  await AdmissionsOverview.create({ tenant_id: TENANT_ID, ...OVERVIEW })
  console.log('AdmissionsOverview — inserted')
}

async function seedPrograms() {
  await seedMany('AdmissionsPrograms', PROGRAMS, async item => {
    const exists = await AdmissionsProgram.findOne({ tenant_id: TENANT_ID, name: item.name })
    if (exists) return 'skip'
    await AdmissionsProgram.create({ tenant_id: TENANT_ID, program_id: ulid(), ...item })
  })
}

async function seedUGCourses() {
  await seedMany('UGCourses', UG_COURSES, async item => {
    const exists = await UGCourse.findOne({ tenant_id: TENANT_ID, code: item.code })
    if (exists) return 'skip'
    await UGCourse.create({ tenant_id: TENANT_ID, course_id: ulid(), ...item })
  })
}

async function seedPGCourses() {
  await seedMany('PGCourses', PG_COURSES, async item => {
    const exists = await PGCourse.findOne({ tenant_id: TENANT_ID, code: item.code })
    if (exists) return 'skip'
    await PGCourse.create({ tenant_id: TENANT_ID, course_id: ulid(), ...item })
  })
}

async function seedEligibilityEntries() {
  await seedMany('EligibilityEntries', ELIGIBILITY_ENTRIES, async item => {
    const exists = await EligibilityEntry.findOne({ tenant_id: TENANT_ID, title: item.title })
    if (exists) return 'skip'
    await EligibilityEntry.create({ tenant_id: TENANT_ID, entry_id: ulid(), ...item })
  })
}

async function seedAdmissionSteps() {
  await seedMany('AdmissionSteps', ADMISSION_STEPS, async item => {
    const exists = await AdmissionStep.findOne({ tenant_id: TENANT_ID, title: item.title })
    if (exists) return 'skip'
    await AdmissionStep.create({ tenant_id: TENANT_ID, step_id: ulid(), ...item })
  })
}

async function seedImportantDates() {
  await seedMany('ImportantDates', IMPORTANT_DATES, async item => {
    const exists = await ImportantDate.findOne({ tenant_id: TENANT_ID, event: item.event })
    if (exists) return 'skip'
    await ImportantDate.create({ tenant_id: TENANT_ID, date_id: ulid(), ...item })
  })
}

async function seedProspectus() {
  const exists = await Prospectus.findOne({ tenant_id: TENANT_ID })
  if (exists) { console.log('Prospectus — skipped (already exists)'); return }
  await Prospectus.create({ tenant_id: TENANT_ID, ...PROSPECTUS, uploaded_at: new Date() })
  console.log('Prospectus — inserted')
}

async function seedFeeDocuments() {
  await seedMany('FeeDocuments', FEE_DOCUMENTS, async item => {
    const exists = await FeeDocument.findOne({ tenant_id: TENANT_ID, title: item.title })
    if (exists) return 'skip'
    await FeeDocument.create({ tenant_id: TENANT_ID, fee_doc_id: ulid(), ...item, uploaded_at: new Date() })
  })
}

async function seedScholarships() {
  await seedMany('Scholarships', SCHOLARSHIPS, async item => {
    const exists = await Scholarship.findOne({ tenant_id: TENANT_ID, type: item.type, name: item.name })
    if (exists) return 'skip'
    await Scholarship.create({ tenant_id: TENANT_ID, scholarship_id: ulid(), ...item })
  })
}

async function seedAuditStatements() {
  await seedMany('AuditStatements', AUDIT_STATEMENTS, async item => {
    const exists = await AuditStatement.findOne({ tenant_id: TENANT_ID, year: item.year })
    if (exists) return 'skip'
    await AuditStatement.create({ tenant_id: TENANT_ID, audit_id: ulid(), ...item })
  })
}

async function seedWhyEnquire() {
  const exists = await WhyEnquire.findOne({ tenant_id: TENANT_ID })
  if (exists) { console.log('WhyEnquire — skipped (already exists)'); return }
  await WhyEnquire.create({ tenant_id: TENANT_ID, ...WHY_ENQUIRE })
  console.log('WhyEnquire — inserted')
}

async function seedEnquiryCategories() {
  await seedMany('EnquiryCategories', ENQUIRY_CATEGORIES, async item => {
    const exists = await EnquiryCategory.findOne({ tenant_id: TENANT_ID, title: item.title })
    if (exists) return 'skip'
    await EnquiryCategory.create({ tenant_id: TENANT_ID, category_id: ulid(), ...item })
  })
}

async function seedInfoBlocks() {
  await seedMany('InfoBlocks', INFO_BLOCKS, async item => {
    const exists = await InfoBlock.findOne({ tenant_id: TENANT_ID, type: item.type })
    if (exists) return 'skip'
    await InfoBlock.create({ tenant_id: TENANT_ID, block_id: ulid(), ...item })
  })
}

async function seedContacts() {
  await seedMany('AdmissionsContacts', CONTACTS, async item => {
    const exists = await AdmissionsContact.findOne({ tenant_id: TENANT_ID, role: item.role })
    if (exists) return 'skip'
    await AdmissionsContact.create({ tenant_id: TENANT_ID, contact_id: ulid(), ...item })
  })
}

// ── Main ──────────────────────────────────────────────────────────────────────

async function main() {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    console.error('ERROR: MONGODB_URI not set in .env')
    process.exit(1)
  }

  await mongoose.connect(uri)
  console.log('Connected to MongoDB\n')

  await seedOverview()
  await seedPrograms()
  await seedUGCourses()
  await seedPGCourses()
  await seedEligibilityEntries()
  await seedAdmissionSteps()
  await seedImportantDates()
  await seedProspectus()
  await seedFeeDocuments()
  await seedScholarships()
  await seedAuditStatements()
  await seedWhyEnquire()
  await seedEnquiryCategories()
  await seedInfoBlocks()
  await seedContacts()

  console.log('\nDone.')
  await mongoose.disconnect()
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})

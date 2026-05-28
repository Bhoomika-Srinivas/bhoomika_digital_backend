'use strict'

/**
 * Seed script: inserts AccreditationRecord documents for biet-college tenant.
 * Usage: node scripts/seed-accreditations.js
 * Requires MONGODB_URI in .env
 */

require('dotenv').config()
const mongoose = require('mongoose')
const { ulid }  = require('../src/layers/common/node_modules/ulid')

// ── Model ─────────────────────────────────────────────────────────────────────

const AccreditationSchema = new mongoose.Schema({
  accreditation_id: { type: String, index: true },
  tenant_id:        { type: String, required: true, index: true },
  created_by:       { type: String },
  type:             { type: String, required: true },
  section:          { type: String },
  sub_section:      { type: String },
  sub_sub_section:  { type: String },
  department:       { type: String },
  title:            { type: String, required: true },
  description:      { type: String },
  year:             { type: String },
  program:          { type: String },
  cycle:            { type: String },
  file_url:         { type: String, required: true },
  order:            { type: Number },
}, { timestamps: true })

const Accreditation = mongoose.model('Accreditation', AccreditationSchema)

// ── Constants ─────────────────────────────────────────────────────────────────

const TENANT_ID  = 'biet-college'
const CREATED_BY = 'seed-script'

// ── Records ───────────────────────────────────────────────────────────────────

const RECORDS = [
  // AICTE — EOA
  { type: 'AICTE', section: 'EOA', title: 'EOA_AICTE_BE_2025-26',   year: '2025-26', program: 'BE',  file_url: '#', order: 1  },
  { type: 'AICTE', section: 'EOA', title: 'EOA_AICTE_MCA_2025-26',  year: '2025-26', program: 'MCA', file_url: '#', order: 2  },
  { type: 'AICTE', section: 'EOA', title: 'EOA_AICTE_MBA_2025-26',  year: '2025-26', program: 'MBA', file_url: '#', order: 3  },
  { type: 'AICTE', section: 'EOA', title: 'EOA_AICTE_2024-25',      year: '2024-25', file_url: '#',  order: 4  },
  { type: 'AICTE', section: 'EOA', title: 'EOA_AICTE_2023-24',      year: '2023-24', file_url: '#',  order: 5  },
  { type: 'AICTE', section: 'EOA', title: 'EOA_AICTE_2022-23',      year: '2022-23', file_url: '#',  order: 6  },
  { type: 'AICTE', section: 'EOA', title: 'EOA_AICTE_2021-22',      year: '2021-22', file_url: '#',  order: 7  },
  { type: 'AICTE', section: 'EOA', title: 'EOA_AICTE_2020-21',      year: '2020-21', file_url: '#',  order: 8  },
  { type: 'AICTE', section: 'EOA', title: 'EOA_AICTE_2019-20',      year: '2019-20', file_url: '#',  order: 9  },
  { type: 'AICTE', section: 'EOA', title: 'EOA_AICTE_2018-19',      year: '2018-19', file_url: '#',  order: 10 },
  { type: 'AICTE', section: 'EOA', title: 'EOA_AICTE_2017-18',      year: '2017-18', file_url: '#',  order: 11 },

  // AICTE — IDEA LAB
  { type: 'AICTE', section: 'IDEA LAB', title: 'AICTE-IDEA LAB SCHEME',      file_url: '#', order: 1 },
  { type: 'AICTE', section: 'IDEA LAB', title: 'BIET AICTE-IDEA LAB TENDER', file_url: '#', order: 2 },
  { type: 'AICTE', section: 'IDEA LAB', title: 'NEWS ARTICLE',                file_url: '#', order: 3 },

  // AICTE — SPICES: Activities
  { type: 'AICTE', section: 'SPICES', sub_section: 'Activities', title: 'VTU Youth Fest',                                               file_url: '#', order: 1 },
  { type: 'AICTE', section: 'SPICES', sub_section: 'Activities', title: 'Inauguration of BIET Students Creativity Club and Ethnic day', file_url: '#', order: 2 },

  // AICTE — SPICES: Clubs
  { type: 'AICTE', section: 'SPICES', sub_section: 'Clubs', title: 'INSYNC Forum',     file_url: '#', order: 1 },
  { type: 'AICTE', section: 'SPICES', sub_section: 'Clubs', title: 'Electrical Forum', file_url: '#', order: 2 },

  // VTU
  { type: 'VTU', title: 'LoA_VTU_2024_25', year: '2024-25', file_url: '#', order: 1 },
  { type: 'VTU', title: 'LoA_VTU_2023_24', year: '2023-24', file_url: '#', order: 2 },
  { type: 'VTU', title: 'LoA_VTU_2022_23', year: '2022-23', file_url: '#', order: 3 },
  { type: 'VTU', title: 'LoA_VTU_2021_22', year: '2021-22', file_url: '#', order: 4 },
  { type: 'VTU', title: 'LoA_VTU_2020_21', year: '2020-21', file_url: '#', order: 5 },
  { type: 'VTU', title: 'LoA_VTU_2019_20', year: '2019-20', file_url: '#', order: 6 },
  { type: 'VTU', title: 'LoA_VTU_2018_19', year: '2018-19', file_url: '#', order: 7 },
  { type: 'VTU', title: 'LoA_VTU_2017_18', year: '2017-18', file_url: '#', order: 8 },

  // NAAC — Accreditation Certificates
  { type: 'NAAC', section: 'Accreditation Certificates', cycle: 'Cycle 2', title: "Cycle 2: Accredited with 'A' Grade valid for 08-07-2023 to 2028", file_url: '#', order: 1 },
  { type: 'NAAC', section: 'Accreditation Certificates', cycle: 'Cycle 1', title: "Cycle 1: Accredited with 'A' Grade valid for 27-11-2017 to 2022", file_url: '#', order: 2 },

  // NAAC — IQAC
  { type: 'NAAC', section: 'IQAC', title: 'IQAC Cell: Committee, Meeting Proceedings', file_url: '#', order: 1 },

  // NAAC — AQAR Reports
  { type: 'NAAC', section: 'AQAR Reports', title: 'AQAR 2017-18', year: '2017-18', file_url: '#', order: 1 },
  { type: 'NAAC', section: 'AQAR Reports', title: 'AQAR 2018-19', year: '2018-19', file_url: '#', order: 2 },
  { type: 'NAAC', section: 'AQAR Reports', title: 'AQAR 2019-20', year: '2019-20', file_url: '#', order: 3 },
  { type: 'NAAC', section: 'AQAR Reports', title: 'AQAR 2020-21', year: '2020-21', file_url: '#', order: 4 },
  { type: 'NAAC', section: 'AQAR Reports', title: 'AQAR 2023-24', year: '2023-24', file_url: '#', order: 5 },

  // NAAC — IIQA
  { type: 'NAAC', section: 'IIQA', title: 'IIQA For Cycle 2 Accreditation', file_url: '#', order: 1 },

  // NAAC — SSR Documents
  { type: 'NAAC', section: 'SSR Documents', title: 'Executive Summary',              file_url: '#', order: 1 },
  { type: 'NAAC', section: 'SSR Documents', title: 'Profile of the College',         file_url: '#', order: 2 },
  { type: 'NAAC', section: 'SSR Documents', title: 'Criterion 1 Curricular Aspects', file_url: '#', order: 3 },
  { type: 'NAAC', section: 'SSR Documents', title: 'Criterion 2 Teaching Learning',  file_url: '#', order: 4 },

  // NIRF
  { type: 'NIRF', title: 'BIET-OVERALL',         year: '2025', file_url: '#', order: 1  },
  { type: 'NIRF', title: 'BIET-MANAGEMENT',      year: '2025', file_url: '#', order: 2  },
  { type: 'NIRF', title: 'BIET-INNOVATION',      year: '2025', file_url: '#', order: 3  },
  { type: 'NIRF', title: 'BIET-SDG INSTITUTION', year: '2025', file_url: '#', order: 4  },
  { type: 'NIRF', title: 'BIET-ENGINEERING',     year: '2025', file_url: '#', order: 5  },
  { type: 'NIRF', title: 'BIET-MANAGEMENT',      year: '2024', file_url: '#', order: 6  },
  { type: 'NIRF', title: 'BIET-INNOVATION',      year: '2024', file_url: '#', order: 7  },
  { type: 'NIRF', title: 'BIET-ENGINEERING',     year: '2024', file_url: '#', order: 8  },
  { type: 'NIRF', title: 'ARIIA_NIRF',           year: '2023', file_url: '#', order: 9  },
  { type: 'NIRF', title: 'NIRF - ENGINEERING',   year: '2023', file_url: '#', order: 10 },
  { type: 'NIRF', title: 'NIRF - MANAGEMENT',    year: '2023', file_url: '#', order: 11 },

  // NBA — Accreditation Details
  { type: 'NBA', section: 'Accreditation Details', title: 'LoA-NBA-EEE-2025-2028',                  year: '2025-2028', file_url: '#', order: 1 },
  { type: 'NBA', section: 'Accreditation Details', title: 'LoA-CV-CS-EC-ME-2024-2027',              year: '2024-2027', file_url: '#', order: 2 },
  { type: 'NBA', section: 'Accreditation Details', title: 'NBA LoA CE, TX, ISE, BT, AY: 2023-2026', year: '2023-2026', file_url: '#', order: 3 },
  { type: 'NBA', section: 'Accreditation Details', title: 'NBA - LoA - EEE - AY: 2022-2025',       year: '2022-2025', file_url: '#', order: 4 },
  { type: 'NBA', section: 'Accreditation Details', title: 'NBA LoA CV-ME-CSE-ECE, AY: 2021-2024',  year: '2021-2024', file_url: '#', order: 5 },
  { type: 'NBA', section: 'Accreditation Details', title: 'NBA LoA 2008',                           year: '2008',      file_url: '#', order: 6 },

  // NBA — Institute Level — General
  { type: 'NBA', section: 'Institute Level', sub_section: 'General', title: 'Video Tour of Central Facilities', file_url: '#', order: 1 },
  { type: 'NBA', section: 'Institute Level', sub_section: 'General', title: 'Institute Presentation',           file_url: '#', order: 2 },
  { type: 'NBA', section: 'Institute Level', sub_section: 'General', title: 'Institutional Presentation',       file_url: '#', order: 3 },

  // NBA — Institute Level — Course Files
  { type: 'NBA', section: 'Institute Level', sub_section: 'Course Files', title: 'Chemistry',                          file_url: '#', order: 1 },
  { type: 'NBA', section: 'Institute Level', sub_section: 'Course Files', title: 'Mathematics',                        file_url: '#', order: 2 },
  { type: 'NBA', section: 'Institute Level', sub_section: 'Course Files', title: 'Civil Engineering',                  file_url: '#', order: 3 },
  { type: 'NBA', section: 'Institute Level', sub_section: 'Course Files', title: 'Electrical & Electronics Engineering', file_url: '#', order: 4 },

  // NBA — Institute Level — Laboratory Record and Manual — Physics Cycle
  { type: 'NBA', section: 'Institute Level', sub_section: 'Laboratory Record and Manual', sub_sub_section: 'Physics Cycle',   title: 'Engineering Physics Laboratory', file_url: '#', order: 1 },
  { type: 'NBA', section: 'Institute Level', sub_section: 'Laboratory Record and Manual', sub_sub_section: 'Physics Cycle',   title: 'Basic Electrical Laboratory',    file_url: '#', order: 2 },

  // NBA — Institute Level — Laboratory Record and Manual — Chemistry Cycle
  { type: 'NBA', section: 'Institute Level', sub_section: 'Laboratory Record and Manual', sub_sub_section: 'Chemistry Cycle', title: 'Engineering Chemistry Laboratory', file_url: '#', order: 1 },
  { type: 'NBA', section: 'Institute Level', sub_section: 'Laboratory Record and Manual', sub_sub_section: 'Chemistry Cycle', title: 'C Programming Laboratory',          file_url: '#', order: 2 },

  // NBA — Institute Level — First Year Time Table
  { type: 'NBA', section: 'Institute Level', sub_section: 'First Year Time Table', year: '2020-2021', title: 'CAY (2020-2021)',    file_url: '#', order: 1 },
  { type: 'NBA', section: 'Institute Level', sub_section: 'First Year Time Table', year: '2019-2020', title: 'CAY m1 (2019-2020)', file_url: '#', order: 2 },
  { type: 'NBA', section: 'Institute Level', sub_section: 'First Year Time Table', year: '2018-2019', title: 'CAY m2 (2018-2019)', file_url: '#', order: 3 },

  // NBA — Institute Level — First Year Faculty List
  { type: 'NBA', section: 'Institute Level', sub_section: 'First Year Faculty List', year: '2020-2021', title: 'CAY (2020-2021)',    file_url: '#', order: 1 },
  { type: 'NBA', section: 'Institute Level', sub_section: 'First Year Faculty List', year: '2019-2020', title: 'CAY m1 (2019-2020)', file_url: '#', order: 2 },
  { type: 'NBA', section: 'Institute Level', sub_section: 'First Year Faculty List', year: '2018-2019', title: 'CAY m2 (2018-2019)', file_url: '#', order: 3 },

  // NBA — Institute Level — Governing Bodies
  { type: 'NBA', section: 'Institute Level', sub_section: 'Governing Bodies', title: 'Governing Body',                   file_url: '#', order: 1 },
  { type: 'NBA', section: 'Institute Level', sub_section: 'Governing Bodies', title: 'Academic and Administrative Body', file_url: '#', order: 2 },

  // NBA — Institute Level — Feedback Forms — Faculty
  { type: 'NBA', section: 'Institute Level', sub_section: 'Feedback Forms', sub_sub_section: 'Faculty',    year: '2020-2021', title: 'CAY (2020-2021)',    file_url: '#', order: 1 },

  // NBA — Institute Level — Feedback Forms — Facilities
  { type: 'NBA', section: 'Institute Level', sub_section: 'Feedback Forms', sub_sub_section: 'Facilities', year: '2020-2021', title: 'CAY (2020-2021)',    file_url: '#', order: 1 },
  { type: 'NBA', section: 'Institute Level', sub_section: 'Feedback Forms', sub_sub_section: 'Facilities', year: '2019-2020', title: 'CAY m1 (2019-2020)', file_url: '#', order: 2 },
  { type: 'NBA', section: 'Institute Level', sub_section: 'Feedback Forms', sub_sub_section: 'Facilities', year: '2018-2019', title: 'CAY m2 (2018-2019)', file_url: '#', order: 3 },

  // NBA — Institute Level — Others
  { type: 'NBA', section: 'Institute Level', sub_section: 'Others', title: 'Proof Of Delegation Of Financial Powers', file_url: '#', order: 1 },

  // NBA — Department Level
  ...['Information Science & Engineering', 'Bio-Technology Engineering', 'Chemical Engineering', 'Textile Technology'].flatMap((dept, di) =>
    ['Faculty List', 'Placement List'].flatMap((sub, si) =>
      ['2022-2023', '2021-2022', '2020-2021', '2019-2020', '2018-2019'].map((yr, yi) => ({
        type: 'NBA', section: 'Department Level', sub_section: sub, department: dept,
        year: yr, title: yr, file_url: '#', order: di * 100 + si * 10 + yi + 1,
      }))
    )
  ),

  // AISHE
  { type: 'AISHE', title: 'AISHE Report 2022-23', year: '2022-23', file_url: '#', order: 1 },
  { type: 'AISHE', title: 'AISHE Report 2021-22', year: '2021-22', file_url: '#', order: 2 },
  { type: 'AISHE', title: 'AISHE Report 2020-21', year: '2020-21', file_url: '#', order: 3 },
  { type: 'AISHE', title: 'AISHE Report 2019-20', year: '2019-20', file_url: '#', order: 4 },
]

// ── Seed ──────────────────────────────────────────────────────────────────────

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI)
  console.log('Connected to MongoDB')

  let inserted = 0, skipped = 0
  for (const r of RECORDS) {
    const exists = await Accreditation.findOne({ tenant_id: TENANT_ID, type: r.type, title: r.title, section: r.section ?? null })
    if (exists) { skipped++; continue }
    await Accreditation.create({
      ...r,
      accreditation_id: ulid(),
      tenant_id:        TENANT_ID,
      created_by:       CREATED_BY,
    })
    inserted++
  }

  console.log(`Accreditations — inserted: ${inserted}, skipped: ${skipped}`)
  await mongoose.disconnect()
  console.log('Done.')
}

seed().catch(err => { console.error(err); process.exit(1) })

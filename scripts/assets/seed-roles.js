/**
 * Seed script: creates system roles with correct permission strings and seeds default settings.
 * Run once after first deploy: node scripts/seed-roles.js
 *
 * Requires env vars:
 *   MONGODB_URI   — MongoDB connection string
 *   TENANT_ID     — tenant to seed (default: "biet")
 */

require('dotenv').config();
const mongoose = require('mongoose');

const TENANT_ID = process.env.TENANT_ID || 'biet';
const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error('MONGODB_URI is required');
  process.exit(1);
}

// ─── Schemas (inline to avoid layer path dependency) ─────────────────────────

const roleSchema = new mongoose.Schema({
  role_id: { type: String, required: true },
  tenant_id: { type: String, required: true },
  name: { type: String, required: true },
  description: { type: String },
  permissions: [{ type: String }],
  is_system: { type: Boolean, default: false },
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });
roleSchema.index({ tenant_id: 1, name: 1 }, { unique: true });

const settingSchema = new mongoose.Schema({
  key: { type: String, required: true },
  tenant_id: { type: String, required: true },
  value: { type: String, required: true },
  category: { type: String, enum: ['security', 'operational'], required: true },
  sensitivity: { type: String, enum: ['high', 'low'], default: 'low' },
  updated_by: { type: String },
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });
settingSchema.index({ tenant_id: 1, key: 1 }, { unique: true });

const Role = mongoose.models.Role || mongoose.model('Role', roleSchema);
const Setting = mongoose.models.Setting || mongoose.model('Setting', settingSchema);

// ─── Role definitions ─────────────────────────────────────────────────────────

const ROLES = [
  {
    role_id: `role_super_admin_${TENANT_ID}`,
    name: 'super_admin',
    description: 'Full access to all resources',
    is_system: true,
    permissions: [
      'manage:users',
      'manage:all_departments',
      'manage:committees',
      'manage:placements',
      'manage:alumni',
      'content:create',
      'content:edit',
      'content:delete',
      'events:approve',
      'settings:setting:read',
      'settings:setting:create',
      'settings:setting:update',
      'settings:setting:delete',
      'audit:log:read',
      'user:user:invite',
      'user:user:deactivate',
      'user:user:update',
      'user:user:list',
      'user:user:read',
      'user:role:read',
      'user:role:create',
      'user:role:update',
      'user:role:assign',
    ],
  },
  {
    role_id: `role_dept_admin_${TENANT_ID}`,
    name: 'dept_admin',
    description: 'Department-scoped administrative access',
    is_system: true,
    permissions: [
      'manage:own_department',
      'content:create',
      'content:edit',
      'content:delete',
      'user:user:read',
    ],
  },
];

// ─── Default settings ─────────────────────────────────────────────────────────

const DEFAULT_SETTINGS = [
  { key: 'mfa_enabled',                value: 'true',  category: 'security', sensitivity: 'high' },
  { key: 'otp_type',                   value: 'email', category: 'security', sensitivity: 'high' },
  { key: 'password_min_length',        value: '8',     category: 'security', sensitivity: 'high' },
  { key: 'password_require_uppercase', value: 'true',  category: 'security', sensitivity: 'high' },
  { key: 'password_require_special',   value: 'true',  category: 'security', sensitivity: 'high' },
  { key: 'session_timeout_minutes',    value: '60',    category: 'security', sensitivity: 'high' },
  { key: 'max_login_attempts',         value: '5',     category: 'security', sensitivity: 'high' },
];

// ─── Main ─────────────────────────────────────────────────────────────────────

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log(`Connected to MongoDB. Seeding tenant: ${TENANT_ID}`);

  // Upsert roles
  for (const roleData of ROLES) {
    const result = await Role.findOneAndUpdate(
      { tenant_id: TENANT_ID, name: roleData.name },
      { $set: { ...roleData, tenant_id: TENANT_ID } },
      { upsert: true, new: true }
    );
    console.log(`✓ Role: ${result.name} (${result.role_id})`);
  }

  // Upsert settings (only insert if not exists — don't overwrite live values)
  for (const s of DEFAULT_SETTINGS) {
    const existing = await Setting.findOne({ tenant_id: TENANT_ID, key: s.key });
    if (!existing) {
      await Setting.create({ ...s, tenant_id: TENANT_ID });
      console.log(`✓ Setting created: ${s.key} = ${s.value}`);
    } else {
      console.log(`- Setting already exists, skipping: ${s.key}`);
    }
  }

  await mongoose.disconnect();
  console.log('Done.');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});

import { connectDB } from '../connection';
import { Admin } from '../models/admin.model';
import { config } from '@barberbot/config';
import bcrypt from 'bcryptjs';

async function seed() {
  await connectDB();

  // Create super admin if not exists
  const existing = await Admin.findOne({ role: 'superadmin' });
  if (existing) {
    console.info('Super admin already exists, skipping seed.');
    process.exit(0);
  }

  const passwordHash = await bcrypt.hash(config.superAdminPassword, 12);

  await Admin.create({
    name: config.superAdminName,
    email: config.superAdminEmail,
    phone: config.superAdminPhone,
    passwordHash,
    role: 'superadmin',
    salonId: null,
    isActive: true,
  });

  console.info(`Super admin created: ${config.superAdminEmail}`);
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});

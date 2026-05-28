require('dotenv').config();

const connectDB = require('../config/db');
const User = require('../models/User');

const seedAdmin = async () => {
  await connectDB();

  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME || 'Admin';
  const department = process.env.ADMIN_DEPARTMENT || 'Administration';

  if (!email || !password) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set before seeding an admin account.');
  }

  const existingAdmin = await User.findOne({ email: email.toLowerCase() });
  if (existingAdmin) {
    existingAdmin.role = 'admin';
    existingAdmin.name = name;
    existingAdmin.department = department;
    existingAdmin.password = password;
    await existingAdmin.save();
    console.log('Admin account updated.');
    return;
  }

  await User.create({
    name,
    email,
    department,
    password,
    role: 'admin'
  });

  console.log('Admin account created.');
};

seedAdmin()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error.message);
    process.exit(1);
  });

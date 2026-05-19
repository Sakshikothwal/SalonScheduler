const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const User = require('./models/User');
const Service = require('./models/Service');
const Staff = require('./models/Staff');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/saloon_booking');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Service.deleteMany({});
    await Staff.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@saloon.com',
      password: 'admin123',
      role: 'admin',
      phone: '9876543210'
    });
    console.log('Admin created:', admin.email);

    // Create customer user
    await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'customer123',
      role: 'customer',
      phone: '9876543211'
    });
    console.log('Customer created');

    // Create services
    const services = await Service.insertMany([
      { name: 'Classic Haircut', category: 'haircut', price: 300, duration: 30, description: 'Traditional scissors cut with styling' },
      { name: 'Hair Coloring', category: 'coloring', price: 1200, duration: 90, description: 'Full hair coloring with premium dyes' },
      { name: 'Hair Treatment', category: 'treatment', price: 800, duration: 60, description: 'Deep conditioning and keratin treatment' },
      { name: 'Beard Trim', category: 'beard', price: 150, duration: 20, description: 'Shape and style your beard' },
      { name: 'Facial', category: 'facial', price: 600, duration: 45, description: 'Rejuvenating facial with natural products' },
      { name: 'Hair Styling', category: 'styling', price: 400, duration: 45, description: 'Blowdry and professional styling' },
      { name: 'Highlights', category: 'coloring', price: 1500, duration: 120, description: 'Balayage or foil highlights' },
      { name: 'Scalp Massage', category: 'treatment', price: 350, duration: 30, description: 'Relaxing head and scalp massage' }
    ]);
    console.log('Services created:', services.length);

    // Create staff
    const staff = await Staff.insertMany([
      {
        name: 'Priya Sharma',
        email: 'priya@saloon.com',
        phone: '9876543212',
        specializations: ['haircut', 'coloring', 'styling'],
        experience: 7,
        bio: 'Expert in modern cuts and balayage coloring techniques',
        workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        workingHours: { start: '09:00', end: '18:00' },
        rating: 4.8,
        totalReviews: 120
      },
      {
        name: 'Rahul Verma',
        email: 'rahul@saloon.com',
        phone: '9876543213',
        specializations: ['beard', 'haircut', 'facial'],
        experience: 5,
        bio: 'Specialist in beard grooming and classic barbering',
        workingDays: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        workingHours: { start: '10:00', end: '19:00' },
        rating: 4.6,
        totalReviews: 89
      },
      {
        name: 'Meera Nair',
        email: 'meera@saloon.com',
        phone: '9876543214',
        specializations: ['treatment', 'facial', 'styling'],
        experience: 9,
        bio: 'Hair treatment expert with a passion for healthy hair care',
        workingDays: ['Monday', 'Wednesday', 'Friday', 'Saturday', 'Sunday'],
        workingHours: { start: '09:00', end: '17:00' },
        rating: 4.9,
        totalReviews: 200
      }
    ]);
    console.log('Staff created:', staff.length);

    console.log('\n✅ Seed complete!');
    console.log('Admin login: admin@saloon.com / admin123');
    console.log('Customer login: john@example.com / customer123');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();

export function seedDemoAccounts() {
  const existingUsers = localStorage.getItem('clinicalPathwayUsers');
  
  // Only seed if no users exist
  if (existingUsers) {
    return;
  }

  const demoAccounts = [
    {
      id: 'demo-doctor-1',
      email: 'doctor@demo.com',
      password: 'Demo123!',
      name: 'Dr. Ahmad Santoso',
      role: 'doctor' as const,
      institution: 'RSUP Dr. Sardjito Yogyakarta',
    },
    {
      id: 'demo-nurse-1',
      email: 'nurse@demo.com',
      password: 'Demo123!',
      name: 'Ns. Siti Rahayu',
      role: 'nurse' as const,
      institution: 'RSUP Dr. Sardjito Yogyakarta',
    },
    {
      id: 'demo-student-1',
      email: 'student@demo.com',
      password: 'Demo123!',
      name: 'Budi Hartono',
      role: 'medical_student' as const,
      institution: 'Universitas Gadjah Mada',
    },
    {
      id: 'demo-admin-1',
      email: 'admin@demo.com',
      password: 'Admin123!',
      name: 'Administrator',
      role: 'admin' as const,
      institution: 'Clinical Pathway Indonesia',
    },
  ];

  localStorage.setItem('clinicalPathwayUsers', JSON.stringify(demoAccounts));
  
  console.log('✅ Demo accounts seeded successfully!');
  console.log('📝 Login credentials:');
  console.log('   Doctor: doctor@demo.com / Demo123!');
  console.log('   Nurse: nurse@demo.com / Demo123!');
  console.log('   Student: student@demo.com / Demo123!');
  console.log('   Admin: admin@demo.com / Admin123!');
}

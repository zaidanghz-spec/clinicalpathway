// Seed demo accounts for testing
export function seedDemoAccounts() {
  const demoAccounts = [
    {
      id: 'demo-1',
      email: 'demo@doctor.com',
      password: 'demo123',
      name: 'Dr. Ahmad Susanto',
      role: 'doctor',
      institution: 'RSUP Dr. Cipto Mangunkusumo Jakarta',
    },
    {
      id: 'demo-2',
      email: 'nurse@demo.com',
      password: 'demo123',
      name: 'Siti Nurhaliza',
      role: 'nurse',
      institution: 'RS Hasan Sadikin Bandung',
    },
    {
      id: 'demo-3',
      email: 'student@demo.com',
      password: 'demo123',
      name: 'Budi Santoso',
      role: 'medical_student',
      institution: 'FK Universitas Indonesia',
    },
  ];

  // Check if demo accounts already exist
  const storedUsers = localStorage.getItem('clinicalPathwayUsers');
  
  if (!storedUsers) {
    // First time - seed demo accounts
    localStorage.setItem('clinicalPathwayUsers', JSON.stringify(demoAccounts));
  } else {
    // Add demo accounts if they don't exist
    const users = JSON.parse(storedUsers);
    const existingEmails = users.map((u: any) => u.email);
    
    demoAccounts.forEach(demoAccount => {
      if (!existingEmails.includes(demoAccount.email)) {
        users.push(demoAccount);
      }
    });
    
    localStorage.setItem('clinicalPathwayUsers', JSON.stringify(users));
  }
}

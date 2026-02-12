// DEBUG UTILITY: Testing localStorage for Authentication
// Run these functions in browser console to debug auth issues

export function testLocalStorage() {
  console.log('🧪 Testing localStorage...');
  
  try {
    // Test if localStorage is available
    const testKey = '_test_key';
    localStorage.setItem(testKey, 'test');
    const result = localStorage.getItem(testKey);
    localStorage.removeItem(testKey);
    
    if (result === 'test') {
      console.log('✅ localStorage is working!');
      return true;
    } else {
      console.error('❌ localStorage read/write failed');
      return false;
    }
  } catch (error) {
    console.error('❌ localStorage is not available:', error);
    return false;
  }
}

export function clearAuthData() {
  console.log('🗑️ Clearing all auth data...');
  localStorage.removeItem('clinical_pathway_user');
  localStorage.removeItem('registered_users');
  console.log('✅ Auth data cleared!');
  console.log('👉 Reload page to see login screen');
}

export function viewAuthData() {
  console.log('👀 Current auth data:');
  console.log('---');
  
  const currentUser = localStorage.getItem('clinical_pathway_user');
  const registeredUsers = localStorage.getItem('registered_users');
  
  console.log('📝 Current User:', currentUser ? JSON.parse(currentUser) : 'None');
  console.log('📋 Registered Users:', registeredUsers ? JSON.parse(registeredUsers) : []);
  console.log('---');
}

export function createTestUser() {
  console.log('🧪 Creating test user...');
  
  const testUser = {
    email: 'test@hospital.com',
    password: 'test123',
    name: 'Test User',
    institution: 'RS Test Jakarta'
  };
  
  const registeredUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
  registeredUsers.push(testUser);
  localStorage.setItem('registered_users', JSON.stringify(registeredUsers));
  
  console.log('✅ Test user created!');
  console.log('📧 Email: test@hospital.com');
  console.log('🔑 Password: test123');
}

// Export for browser console
if (typeof window !== 'undefined') {
  (window as any).debugAuth = {
    testLocalStorage,
    clearAuthData,
    viewAuthData,
    createTestUser,
  };
  
  console.log('🔧 Debug utilities loaded!');
  console.log('👉 Type "debugAuth.viewAuthData()" in console to see auth data');
  console.log('👉 Type "debugAuth.clearAuthData()" to clear all auth data');
  console.log('👉 Type "debugAuth.testLocalStorage()" to test localStorage');
  console.log('👉 Type "debugAuth.createTestUser()" to create a test user');
}

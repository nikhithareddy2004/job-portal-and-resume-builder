import axios from 'axios';

// Test configuration
const API_BASE_URL = 'http://localhost:5000/api';

console.log('🧪 Testing JobPortal Full Project Connectivity...\n');

// Test 1: Backend Health Check
async function testBackendHealth() {
  try {
    console.log('📍 Test 1: Backend Health Check');
    const response = await axios.get(`${API_BASE_URL}/test`);
    console.log('✅ Backend is reachable:', response.status);
    return true;
  } catch (error) {
    console.log('❌ Backend health check failed:', error.message);
    return false;
  }
}

// Test 2: User Registration
async function testUserRegistration() {
  try {
    console.log('\n📍 Test 2: User Registration');
    const userData = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'test123',
      role: 'candidate'
    };
    
    const response = await axios.post(`${API_BASE_URL}/auth/register`, userData);
    console.log('✅ User registration successful:', response.status);
    return response.data;
  } catch (error) {
    console.log('❌ Registration failed:', error.response?.data || error.message);
    return null;
  }
}

// Test 3: User Login
async function testUserLogin() {
  try {
    console.log('\n📍 Test 3: User Login');
    const loginData = {
      email: 'candidate@demo.com',
      password: 'demo123'
    };
    
    const response = await axios.post(`${API_BASE_URL}/auth/login`, loginData);
    console.log('✅ Login successful:', response.status);
    console.log('🔑 Token received:', response.data.token ? 'Yes' : 'No');
    return response.data.token;
  } catch (error) {
    console.log('❌ Login failed:', error.response?.data || error.message);
    return null;
  }
}

// Test 4: Jobs API
async function testJobsAPI(token) {
  try {
    console.log('\n📍 Test 4: Jobs API');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_BASE_URL}/jobs`, config);
    console.log('✅ Jobs API working:', response.status);
    console.log('📊 Jobs found:', response.data.length || 'Array received');
    return true;
  } catch (error) {
    console.log('❌ Jobs API failed:', error.response?.data || error.message);
    return false;
  }
}

// Test 5: Applications API
async function testApplicationsAPI(token) {
  try {
    console.log('\n📍 Test 5: Applications API');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_BASE_URL}/applications/candidate`, config);
    console.log('✅ Applications API working:', response.status);
    console.log('📄 Applications found:', response.data.length || 'Array received');
    return true;
  } catch (error) {
    console.log('❌ Applications API failed:', error.response?.data || error.message);
    return false;
  }
}

// Test 6: Frontend Accessibility
async function testFrontendAccess() {
  try {
    console.log('\n📍 Test 6: Frontend Accessibility');
    const response = await axios.get('http://localhost:5173');
    console.log('✅ Frontend accessible:', response.status);
    return true;
  } catch (error) {
    console.log('❌ Frontend not accessible:', error.message);
    return false;
  }
}

// Run all tests
async function runFullTest() {
  console.log('🚀 Starting JobPortal Full System Test...\n');
  
  const results = {
    backendHealth: await testBackendHealth(),
    frontendAccess: await testFrontendAccess(),
  };
  
  // Test with demo user
  const token = await testUserLogin();
  if (token) {
    results.jobsAPI = await testJobsAPI(token);
    results.applicationsAPI = await testApplicationsAPI(token);
  }
  
  // Summary
  console.log('\n📊 TEST SUMMARY:');
  console.log('================');
  Object.entries(results).forEach(([test, passed]) => {
    console.log(`${passed ? '✅' : '❌'} ${test}`);
  });
  
  const passedTests = Object.values(results).filter(Boolean).length;
  const totalTests = Object.keys(results).length;
  console.log(`\n🎯 Overall: ${passedTests}/${totalTests} tests passed`);
  
  if (passedTests === totalTests) {
    console.log('🎉 JobPortal is fully operational!');
  } else {
    console.log('⚠️ Some issues detected. Check the logs above.');
  }
}

// Run the test
runFullTest().catch(console.error);

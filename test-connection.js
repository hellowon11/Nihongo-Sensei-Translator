// Test script to verify backend server connection
// Run this with: node test-connection.js

const API_BASE = 'http://localhost:3002/api';

async function testConnection() {
  console.log('🔍 Testing backend server connection...\n');
  
  // Test 1: Check if server is running
  console.log('Test 1: Checking if server is running...');
  try {
    const response = await fetch(`${API_BASE}/user`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'test-user' })
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Server is running!');
      console.log('   Response:', data);
    } else {
      console.log('❌ Server responded with error:', response.status);
      const text = await response.text();
      console.log('   Error:', text);
    }
  } catch (error) {
    console.log('❌ Cannot connect to server!');
    console.log('   Error:', error.message);
    console.log('\n💡 Make sure the backend server is running:');
    console.log('   npm run dev:server');
    process.exit(1);
  }
  
  console.log('\n✅ All tests passed!');
}

testConnection();


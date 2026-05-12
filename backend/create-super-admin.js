// Simple script to create a super admin account
// Run with: node create-super-admin.js

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('\n=== Create Super Admin Account ===\n');

rl.question('Enter email: ', (email) => {
  rl.question('Enter password: ', (password) => {
    rl.close();

    const data = JSON.stringify({ email, password });

    const http = require('http');
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: '/auth/create-super-admin',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
      }
    };

    const req = http.request(options, (res) => {
      let responseData = '';

      res.on('data', (chunk) => {
        responseData += chunk;
      });

      res.on('end', () => {
        if (res.statusCode === 201) {
          console.log('\n✅ Super Admin account created successfully!');
          console.log('Email:', email);
          console.log('\nYou can now login at: http://localhost:3001/login\n');
        } else {
          console.log('\n❌ Failed to create account');
          console.log('Status:', res.statusCode);
          console.log('Response:', responseData);
          console.log('\nNote: Account might already exist.\n');
        }
      });
    });

    req.on('error', (error) => {
      console.error('\n❌ Error:', error.message);
      console.log('\nMake sure the backend server is running on port 3000\n');
    });

    req.write(data);
    req.end();
  });
});

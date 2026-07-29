const axios = require('axios');

(async () => {
  try {
    const email = `itest${Math.floor(Math.random()*100000)}@example.com`;
    const body = { name: 'Integration Test', email, password: 'Password123' };
    const res = await axios.post('http://localhost:5000/api/users/register', body, { timeout: 15000 });
    console.log('STATUS:', res.status);
    console.log(JSON.stringify(res.data, null, 2));
  } catch (err) {
    if (err.response) {
      console.error('STATUS:', err.response.status);
      console.error(JSON.stringify(err.response.data, null, 2));
    } else {
      console.error('ERROR:', err.message);
    }
    process.exit(1);
  }
})();
const http = require('http');
const data = JSON.stringify({ name: 'CLI Test', email: 'cli_test+1@example.com', password: 'Password123' });

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/users/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data),
  },
};

const req = http.request(options, (res) => {
  console.log('STATUS:', res.statusCode);
  let body = '';
  res.on('data', (chunk) => (body += chunk));
  res.on('end', () => {
    console.log('BODY:', body);
  });
});

req.on('error', (e) => {
  console.error('REQUEST ERROR:', e.message);
});

req.write(data);
req.end();

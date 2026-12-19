const http = require('http');
const { isProduction } = require('../config/env'); // loads backend/.env

// This script INSERTS fake enquiries into whatever database the API is connected to.
if (isProduction() && process.env.ALLOW_TEST_FORMS_IN_PRODUCTION !== 'true') {
  console.error('Refusing to run: test:api writes test enquiries into the database. Do not run it against production.');
  process.exit(1);
}

const PORT = Number(process.env.PORT || 5000);

function request(method, path, body = null) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const req = http.request(
      {
        hostname: process.env.HOST && process.env.HOST !== '0.0.0.0' ? process.env.HOST : '127.0.0.1',
        port: PORT,
        path,
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(data ? { 'Content-Length': Buffer.byteLength(data) } : {}),
        },
      },
      (res) => {
        let raw = '';
        res.on('data', (chunk) => { raw += chunk; });
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, body: JSON.parse(raw) });
          } catch {
            resolve({ status: res.statusCode, body: raw });
          }
        });
      }
    );
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

async function run() {
  console.log('1. Checking GET /api/health ...');
  const health = await request('GET', '/api/health');
  console.log('   Status:', health.status, health.body);
  if (health.status !== 200) {
    throw new Error('Health check failed. Ensure MySQL is running and backend/.env is configured.');
  }

  const stamp = Date.now();
  console.log('2. Testing POST /api/enquiries/course ...');
  const courseRes = await request('POST', '/api/enquiries/course', {
    full_name: 'Test Student',
    email: `student.${stamp}@example.com`,
    whatsapp_number: '9876543210',
    city: 'Coimbatore',
    qualification: 'B.E CSE',
    interested_course: 'Python Full Stack Development',
    preferred_learning_mode: 'Online',
    duration_preference: 'Regular Track (Weekdays)',
    skill_level: 'Beginner',
    message: 'Automated local verification test',
  });
  console.log('   Status:', courseRes.status, courseRes.body);

  console.log('3. Testing POST /api/enquiries/service ...');
  const serviceRes = await request('POST', '/api/enquiries/service', {
    full_name: 'Test Client',
    company_name: 'Test Corp',
    email: `client.${stamp}@example.com`,
    whatsapp_number: '9876543211',
    service_required: 'Business Website Development',
    project_description: 'Automated local verification test for business website quote.',
    preferred_contact_method: 'WhatsApp',
  });
  console.log('   Status:', serviceRes.status, serviceRes.body);

  if (courseRes.status === 201 && serviceRes.status === 201) {
    console.log('\nSUCCESS: Health check, Course Enquiry, and Service Enquiry all inserted into MySQL!');
  } else {
    process.exitCode = 1;
  }
}

run().catch((err) => {
  console.error('TEST FAILED:', err.message);
  process.exit(1);
});

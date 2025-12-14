const https = require('https');

const BASE_URL = 'https://hr-analytics-engine.onrender.com';

console.log('í¾‰ FINAL DEPLOYMENT VERIFICATION\n');
console.log('Backend URL:', BASE_URL);
console.log('='.repeat(50));

const tests = [
  { path: '/', name: 'Root' },
  { path: '/api/health', name: 'Health' },
  { path: '/api/employees', name: 'Employees' }
];

let passed = 0;
let total = tests.length;

tests.forEach((test, index) => {
  const url = BASE_URL + test.path;
  
  https.get(url, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      try {
        const json = JSON.parse(data);
        console.log(`âœ… ${test.name}: HTTP ${res.statusCode}`);
        
        if (test.path === '/api/employees') {
          console.log(`   Count: ${json.count} employees`);
          console.log(`   Data: ${json.data.length} records`);
        } else if (test.path === '/api/health') {
          console.log(`   Status: ${json.status}`);
          console.log(`   Database: ${json.db}`);
        }
        
        passed++;
        
        if (index === tests.length - 1) {
          console.log('\n' + '='.repeat(50));
          console.log(`í¾¯ RESULT: ${passed}/${total} tests passed`);
          if (passed === total) {
            console.log('íº€ BACKEND IS PRODUCTION READY!');
            console.log('\ní±‰ NEXT: Update frontend with this URL and deploy to Vercel');
            console.log('í±‰ Frontend config: REACT_APP_API_URL=https://hr-analytics-engine.onrender.com');
          }
        }
      } catch (e) {
        console.log(`âŒ ${test.name}: Failed to parse JSON`);
      }
    });
  }).on('error', (err) => {
    console.log(`âŒ ${test.name}: ${err.message}`);
  });
});

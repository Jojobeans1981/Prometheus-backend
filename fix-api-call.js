const fs = require('fs');
const filePath = 'src/components/TalentRiskDashboard.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// Replace fetch('/api/employees') with fetch(`${process.env.REACT_APP_API_URL || ''}/api/employees`)
content = content.replace(
  /fetch\(['"]\/api\/employees['"]\)/,
  'fetch(`${process.env.REACT_APP_API_URL || ""}/api/employees`)'
);

fs.writeFileSync(filePath, content);
console.log('Fixed API call in TalentRiskDashboard.tsx');

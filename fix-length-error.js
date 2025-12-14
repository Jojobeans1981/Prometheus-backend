const fs = require('fs');
const filePath = 'src/components/TalentRiskDashboard.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// Split by lines
const lines = content.split('\n');

// Fix line 253 (approx) - employees.data.length should be (employees?.data || []).length
const fixedLines = lines.map((line, index) => {
  if (line.includes('employees.data.length') && !line.includes('employees?.data')) {
    return line.replace('employees.data.length', '(employees?.data || []).length');
  }
  return line;
});

fs.writeFileSync(filePath, fixedLines.join('\n'));
console.log('Fixed employees.data.length error');

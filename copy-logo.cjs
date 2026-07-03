const fs = require('fs');
const src = 'C:\\Users\\yurek\\AppData\\Roaming\\Qoder\\SharedClientCache\\cache\\images\\395fb6f2\\8ha014hj-8bc4bfd6.png';
const dest = 'c:\\Users\\yurek\\OneDrive\\Desktop\\kuwait\\public\\arec-logo.png';
fs.copyFileSync(src, dest);
console.log('Logo copied successfully');

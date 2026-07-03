const https = require('https');
const fs = require('fs');
const url = 'https://actionrealestateco.com/wp-content/uploads/2026/01/undefined__1_-removebg-preview.png';

https.get(url, (res) => {
  console.log('Status:', res.statusCode);
  console.log('Location:', res.headers.location);
  console.log('Content-Type:', res.headers['content-type']);
  
  if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
    console.log('Redirecting to:', res.headers.location);
    https.get(res.headers.location, (res2) => {
      const data = [];
      res2.on('data', (chunk) => data.push(chunk));
      res2.on('end', () => {
        fs.writeFileSync('./public/arec-logo.png', Buffer.concat(data));
        console.log('Downloaded:', data.length, 'bytes');
      });
    });
  } else {
    const data = [];
    res.on('data', (chunk) => data.push(chunk));
    res.on('end', () => {
      fs.writeFileSync('./public/arec-logo.png', Buffer.concat(data));
      console.log('Downloaded:', data.length, 'bytes');
    });
  }
}).on('error', (err) => {
  console.error('Error:', err.message);
});

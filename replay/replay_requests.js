const fs = require('fs');
const fetch = require('node-fetch'); // ถ้า Node เวอร์ชันใหม่ไม่ต้องก็ได้

(async () => {
  const requests = JSON.parse(fs.readFileSync('requests.json', 'utf-8'));

  for (const req of requests) {
    console.log(`Replaying ${req.method} ${req.url}`);
    const res = await fetch(req.url, {
      method: req.method,
      headers: { 'Content-Type': 'application/json' },
      body: req.postData ? JSON.stringify(req.postData) : undefined
    });
    console.log(`Status: ${res.status}`);
    const text = await res.text();
    console.log(text);
  }
})();

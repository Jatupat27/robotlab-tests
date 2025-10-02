// replay/replay_with_10_emails.js
const fs = require('fs');
const axios = require('axios');
function sleep(ms){ return new Promise(r=>setTimeout(r, ms)); }

(async () => {
  if (!fs.existsSync('captured_requests.json')) { console.error('captured_requests.json ไม่พบ'); process.exit(1); }
  const captured = JSON.parse(fs.readFileSync('captured_requests.json','utf8'));
  const req = captured.find(r => r.method === 'POST' && r.postData);
  if (!req) { console.error('ไม่พบ POST request'); process.exit(1); }

  const url = req.url;
  const headers = {};
  const allowed = ['content-type','accept','authorization','x-csrf-token','x-xsrf-token','cookie'];
  for (const k in req.headers) if (allowed.includes(k.toLowerCase())) headers[k] = req.headers[k];

  let template = req.postData;
  try { template = JSON.parse(req.postData); } catch(e) {}

  const emails = Array.from({length:10}, (_,i) => `testuser${i+1}+robotlab@example.com`);
  const results = [];

  for (let i=0;i<emails.length;i++){
    let body = (typeof template === 'object') ? JSON.parse(JSON.stringify(template)) : template;
    if (typeof body === 'object') body.email = emails[i];
    else body = body.replace(/(email=)[^&]*/, `$1${encodeURIComponent(emails[i])}`);

    console.log(`Sending ${i+1}/10 -> ${emails[i]}`);
    try {
      const res = await axios.post(url, body, { headers, validateStatus: ()=>true, timeout: 30000 });
      console.log('=>', res.status);
      results.push({ email: emails[i], status: res.status, data: res.data });
    } catch(err) {
      console.log('=> ERROR', err.message);
      results.push({ email: emails[i], error: err.message });
    }

    console.log('Waiting 30s ... (ตามหมายเหตุ)');
    await sleep(30000);
  }

  fs.writeFileSync('results/replay_10emails_results.json', JSON.stringify(results, null, 2));
  console.log('Saved results/replay_10emails_results.json');
})();

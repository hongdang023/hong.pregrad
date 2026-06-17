const https = require('https');
https.get('https://maps.app.goo.gl/qP6NTD8KmbPwKjUH6', (res) => {
  console.log(res.headers.location);
});

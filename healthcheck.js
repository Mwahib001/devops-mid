import http from 'http';

const options = {
  hostname: 'localhost',
  port: 3001,
  path: '/calculator',
  method: 'GET',
  timeout: 5000
};

const req = http.request(options, (res) => {
  if (res.statusCode === 200) {
    process.exit(0);
  } else {
    process.exit(1);
  }
});

req.on('error', (err) => {
  console.error('Health check error:', err.message);
  process.exit(1);
});

req.on('timeout', () => {
  req.destroy();
  console.error('Health check timeout');
  process.exit(1);
});

req.end();
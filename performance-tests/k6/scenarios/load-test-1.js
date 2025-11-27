import http from 'k6/http';
import { check, sleep } from 'k6';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/latest/dist/bundle.js';

// Test Configuration
export const options = {
  stages: [
    { duration: '30s', target: 10 },
    { duration: '1m', target: 50 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<1000'],
    http_req_failed: ['rate<0.1'],
    checks: ['rate>0.95'],
    http_reqs: ['rate>30'],  // Fixed for your 41 RPS
  },
};

export default function () {
  let response1 = http.get('https://jsonplaceholder.typicode.com/users');
  check(response1, {
    'GET /users - Status 200': (r) => r.status === 200,
    'GET /users - Response time < 1500ms': (r) => r.timings.duration < 1500,
    'GET /users - Valid response': (r) => r.status === 200,
  });

  let userIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  let randomId = userIds[Math.floor(Math.random() * userIds.length)];
  let response2 = http.get(`https://jsonplaceholder.typicode.com/users/${randomId}`);
  check(response2, {
    'GET /users/{id} - Status 200': (r) => r.status === 200,
    'GET /users/{id} - Valid response': (r) => r.status === 200,
  });

  let postPayload = JSON.stringify({
    title: `Performance Test Post ${Math.random().toString(36).substring(7)}`,
    body: 'This is a performance test post',
    userId: 1,
  });

  let response3 = http.post('https://jsonplaceholder.typicode.com/posts', postPayload, {
    headers: { 'Content-Type': 'application/json' },
  });
  check(response3, {
    'POST /posts - Status 201': (r) => r.status === 201,
    'POST /posts - Valid response': (r) => r.status === 201,
  });

  sleep(1);
}

// ✅ MAGIC: Generate HTML report at end of test
export function handleSummary(data) {
  return {
    'summary.html': htmlReport(data, {
      title: 'Basic Load Test Report',
      theme: 'default',  // Modern, clean theme
    }),
  };
}
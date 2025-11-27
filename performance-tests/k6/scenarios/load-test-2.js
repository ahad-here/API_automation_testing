import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '1m', target: 50 },    // Ramp up to 50 VUs
    { duration: '2m', target: 200 },   // Stay at 200 VUs for 2 minutes
    { duration: '1m', target: 200 },   // Peak load
    { duration: '30s', target: 0 },    // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(90)<300', 'p(95)<500'], // 90th < 300ms, 95th < 500ms
    http_req_failed: ['rate<0.5'],    // Error rate < 0.5%
    http_reqs: ['rate>1000'],         // At least 1000 requests per second
  },
};

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export default function () {
  // Concurrent operations simulation
  let responses = http.batch([
    ['GET', `${BASE_URL}/users`],
    ['GET', `${BASE_URL}/posts`],
    ['GET', `${BASE_URL}/comments`],
    ['GET', `${BASE_URL}/users/1`],
    ['POST', `${BASE_URL}/posts`, JSON.stringify({
      title: `Stress Test ${Math.random()}`,
      body: 'Stress test payload',
      userId: 1,
    }), { headers: { 'Content-Type': 'application/json' } }],
  ]);

  // Check all responses
  check(responses[0], { 'GET /users': (r) => r.status === 200 });
  check(responses[1], { 'GET /posts': (r) => r.status === 200 });
  check(responses[2], { 'GET /comments': (r) => r.status === 200 });
  check(responses[3], { 'GET /users/1': (r) => r.status === 200 });
  check(responses[4], { 'POST /posts': (r) => r.status === 201 });

  sleep(0.2); // Reduced think time for stress test
}
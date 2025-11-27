const request = require('supertest');
const config = require('../../config/base-url');

const api = request(config.baseUrl);

describe('💬 COMMENTS API Endpoints', () => {
    test('GET /comments - Should return list of comments', async () => {
        const response = await api.get('/comments').expect(200);
        expect(response.body.length).toBe(500);
        console.log(`✅ Retrieved ${response.body.length} comments`);
    });

    test('GET /comments/1 - Should return single comment', async () => {
        const response = await api.get('/comments/1').expect(200);
        expect(response.body.id).toBe(1);
        expect(response.body.name).toBe('id labore ex et quam laborum'); // Fixed name
        console.log(`✅ Comment retrieved: ${response.body.name}`);
    });
});
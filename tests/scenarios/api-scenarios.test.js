const request = require('supertest');
const config = require('../../config/base-url');

const api = request(config.baseUrl);

describe('🧪 Data-Driven API Test Scenarios', () => {
    const testUsers = [
        { name: 'User 1', email: 'user1@test.com' },
        { name: 'User 2', email: 'user2@test.com' },
        { name: 'User 3', email: 'user3@test.com' }
    ];

    test.each(testUsers)('Create user scenario: $name', async (user) => {
        const response = await api
            .post('/users')
            .send({
                name: user.name,
                username: user.name.toLowerCase().replace(' ', ''),
                email: user.email
            })
            .expect(201);

        expect(response.body.name).toBe(user.name);
        expect(response.body.email).toBe(user.email);
        expect(response.body.id).toBeDefined();

        console.log(`✅ Created user: ${user.name}`);
    });
});
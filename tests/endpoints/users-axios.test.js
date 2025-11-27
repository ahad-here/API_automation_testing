const axios = require('axios');
const config = require('../../config/base-url');

const BASE_URL = config.baseUrl;

describe('USERS API Endpoints with Axios', () => {
    
    test('GET /users - Should return list of users', async () => {
        const response = await axios.get(`${BASE_URL}/users`);
        
        expect(response.status).toBe(200);
        expect(Array.isArray(response.data)).toBe(true);
        expect(response.data.length).toBeGreaterThan(0);
        
        console.log(`✅ Retrieved ${response.data.length} users`);
    });

    test('GET /users/1 - Should return user with ID 1', async () => {
        const response = await axios.get(`${BASE_URL}/users/1`);
        
        expect(response.status).toBe(200);
        expect(response.data.id).toBe(1);
        expect(response.data.name).toBe('Leanne Graham');
        
        console.log(`✅ User found: ${response.data.name}`);
    });

    test('POST /users - Should create new user', async () => {
        const newUser = {
            name: 'Axios Test User',
            username: 'axiustest',
            email: 'axios@test.com'
        };

        const response = await axios.post(`${BASE_URL}/users`, newUser);
        
        expect(response.status).toBe(201);
        expect(response.data.name).toBe(newUser.name);
        
        console.log(`✅ Created user ID: ${response.data.id}`);
    });
});
const request = require('supertest');
const config = require('../../config/base-url');

const api = request(config.baseUrl);

describe('🧪 USERS API Endpoints - CRUD Operations', () => {
    
    /** GET /users - List all users */
    test('GET /users - Should return list of users', async () => {
        const response = await api.get('/users')
            .expect(200)
            .expect(res => {
                expect(Array.isArray(res.body)).toBe(true);
                expect(res.body.length).toBe(10); // JSONPlaceholder has exactly 10 users
                expect(res.body[0]).toHaveProperty('id');
                expect(res.body[0]).toHaveProperty('name');
                expect(res.body[0]).toHaveProperty('email');
            });
        
        console.log(`✅ Retrieved ${response.body.length} users`);
    }, 10000);

    /** GET /users/{id} - Get single user */
    test('GET /users/1 - Should return user with ID 1', async () => {
        const response = await api.get('/users/1')
            .expect(200)
            .expect(res => {
                expect(res.body.id).toBe(1);
                expect(res.body.name).toBe('Leanne Graham');
                expect(res.body.email).toBe('Sincere@april.biz'); // Fixed email
            });
        
        console.log(`✅ User found: ${response.body.name} (${response.body.email})`);
    });

    /** POST /users - Should create new user */
    test('POST /users - Should create new user (JSONPlaceholder behavior)', async () => {
        const newUser = {
            name: 'Test User',
            username: 'testuser',
            email: 'test@example.com'
        };

        const response = await api
            .post('/users')
            .send(newUser)
            .expect(201)
            .expect(res => {
                expect(res.body.name).toBe(newUser.name);
                expect(res.body.email).toBe(newUser.email);
                expect(res.body.id).toBeDefined(); // Auto-generated ID
            });
        
        console.log(`✅ Created user ID: ${response.body.id}`);
    });

    /** PUT /users/{id} - Should return updated user structure */
    test('PUT /users/1 - Should return updated user structure', async () => {
        const updatedUser = {
            name: 'Updated Leanne Graham',
            username: 'updateduser',
            email: 'updated@example.com'
        };

        const response = await api
            .put('/users/1')
            .send(updatedUser)
            .expect(200)
            .expect(res => {
                expect(res.body.name).toBe(updatedUser.name);
                expect(res.body.email).toBe(updatedUser.email);
                expect(res.body.id).toBe(1);
            });
        
        console.log(`✅ PUT request successful - returns updated structure`);
    });

    /** DELETE /users/{id} - Should return success */
    test('DELETE /users/1 - Should return success', async () => {
        const response = await api
            .delete('/users/1')
            .expect(200);
        
        expect(response.body).toEqual({});
        console.log(`✅ DELETE request successful`);
    });

    /** NEGATIVE TEST - Invalid user ID */
    test('GET /users/999 - Should handle invalid user ID', async () => {
        const response = await api.get('/users/999')
            .expect(404); // JSONPlaceholder returns 404 for invalid IDs
        
        expect(response.body).toEqual({});
        console.log(`✅ Invalid ID test passed (404 Not Found)`);
    });
});
const request = require('supertest');
const config = require('../../config/base-url');

const api = request(config.baseUrl);

describe('📝 POSTS API Endpoints', () => {
    test('GET /posts - Should return list of posts', async () => {
        const response = await api.get('/posts').expect(200);
        expect(response.body.length).toBe(100);
        console.log(`✅ Retrieved ${response.body.length} posts`);
    });

    test('POST /posts - Should create new post', async () => {
        const newPost = {
            title: 'Test Post',
            body: 'This is a test post',
            userId: 1
        };

        const response = await api
            .post('/posts')
            .send(newPost)
            .expect(201)
            .expect(res => {
                expect(res.body.title).toBe(newPost.title);
                expect(res.body.userId).toBe(newPost.userId);
            });
        
        console.log(`✅ Created post ID: ${response.body.id}`);
    });
});
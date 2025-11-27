const Frisby = require('frisby');
const config = require('../config/base-url');

class ApiHelper {
    static getBaseUrl() {
        return config.baseUrl;
    }

    static createGetRequest(endpoint) {
        return Frisby.create(endpoint)
            .get(`${this.getBaseUrl()}${endpoint}`);
    }

    static createPostRequest(endpoint, data) {
        return Frisby.create(endpoint)
            .post(`${this.getBaseUrl()}${endpoint}`, data);
    }

    static createPutRequest(endpoint, id, data) {
        return Frisby.create(endpoint)
            .put(`${this.getBaseUrl()}${endpoint}/${id}`, data);
    }

    static createDeleteRequest(endpoint, id) {
        return Frisby.create(endpoint)
            .delete(`${this.getBaseUrl()}${endpoint}/${id}`);
    }

    static expectStatus(response, statusCode) {
        return response.expect('status', statusCode);
    }

    static expectJson(response) {
        return response.expect('header', 'Content-Type', /application\/json/);
    }
}

module.exports = ApiHelper;
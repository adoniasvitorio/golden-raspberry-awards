import request from 'supertest';
import assert from 'assert';
import { describe, it } from 'node:test';

import app from '../src/app';

describe('Not Found Route', () => {
    it('should return 404 for an invalid route', async () => {
        const response = await request(app).get('/api/awards/invalid-route');
        assert.strictEqual(response.status, 404, 'Response status should be 404 for not found route');
        assert.deepStrictEqual(response.body, { message: 'Not Found' }, 'Response body should indicate route not found');
    });
});
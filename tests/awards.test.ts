import request from 'supertest';
import assert from 'assert';
import { describe, it } from 'node:test';

import app from '../src/app';

const expectedResponse = {
    "min": [
        {
            "producer": "Joel Silver",
            "interval": 1,
            "previousWin": 1990,
            "followingWin": 1991
        }
    ],
    "max": [
        {
            "producer": "Matthew Vaughn",
            "interval": 13,
            "previousWin": 2002,
            "followingWin": 2015
        }
    ]
}

describe('GET /api/awards/intervals', () => {
    it('should return min and max award intervals', async () => {
        const response = await request(app).get('/api/awards/intervals');
        assert.strictEqual(response.status, 200, 'Response status should be 200');
        assert.deepStrictEqual(response.body, expectedResponse, 'Response body should match expected structure and values');
    });
});
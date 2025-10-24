import request from 'supertest';
import assert from 'assert';
import { describe, it } from 'node:test';

import app from '../src/app';

describe('GET /api/movies', () => {
  it('should return a list of movies', async () => {
    const response = await request(app).get('/api/movies');
    assert.strictEqual(response.status, 200, 'Response status should be 200');
    assert.ok(Array.isArray(response.body), 'Response body should be an array');
    assert.ok(response.body.length > 0, 'Movies list should not be empty');
  });

  it('should return a list of winning movies', async () => {
    const response = await request(app).get('/api/movies/winners');
    assert.strictEqual(response.status, 200, 'Response status should be 200');
    assert.ok(Array.isArray(response.body));
  });
});
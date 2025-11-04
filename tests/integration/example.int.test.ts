import request from 'supertest';
import app from '../../src/app';

describe('Integration Tests', () => {
  it('should return a 200 status for the root endpoint', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
  });

  // Add more integration tests as needed
});
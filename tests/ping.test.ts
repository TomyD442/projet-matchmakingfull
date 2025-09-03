import request from 'supertest';
import app from '../src/app';

describe('GET /ping', () => {
  it('should pong', async () => {
    const res = await request(app).get('/ping');
    expect(res.status).toBe(200);
    expect(res.body?.data?.pong).toBe(true);
  });
});

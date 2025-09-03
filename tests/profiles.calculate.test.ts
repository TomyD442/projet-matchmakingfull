import request from 'supertest';
import app from '../src/app';

describe('POST /api/v1/profiles/calculate', () => {
  it('should calculate compatibility', async () => {
    const payload = {
      user: { age: 28, type_lien_recherche: 'Stable', religion: 'A', energie: 'Calme', intimite: 'Chaleureuse' },
      candidate: { age: 27, type_lien_recherche: 'Stable', religion: 'A', energie: 'Calme', intimite: 'Chaleureuse' }
    };
    const res = await request(app).post('/api/v1/profiles/calculate').send(payload);
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('success');
    expect(typeof res.body.data.score).toBe('number');
  });
});

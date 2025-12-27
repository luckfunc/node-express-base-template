import request from 'supertest';
import app from '../src/app';

describe('Health endpoint', () => {
  it('returns ok with uptime', async () => {
    const res = await request(app).get('/health');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.uptime).toBeGreaterThan(0);
  });
});

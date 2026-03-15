const request = require('supertest');
const app = require('../app');

describe('App', () => {
  it('GET / trả về status 200 hoặc 302 (redirect)', async () => {
    const res = await request(app).get('/');
    expect([200, 302]).toContain(res.status);
  });
});

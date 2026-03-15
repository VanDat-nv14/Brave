const request = require('supertest');
const app = require('../app');

describe('App - Routes cơ bản', () => {
  it('GET / redirect về /home (302)', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('/home');
  });

  it('GET /login trả về trang login (200)', async () => {
    const res = await request(app).get('/login');
    expect(res.status).toBe(200);
  });

  it('GET /logout redirect về /login (302)', async () => {
    const res = await request(app).get('/logout');
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('/login');
  });

  it('GET /home trả về 200', async () => {
    const res = await request(app).get('/home');
    expect(res.status).toBe(200);
  });

  it('GET /product trả về 200', async () => {
    const res = await request(app).get('/product');
    expect(res.status).toBe(200);
  });
});

describe('App - Auth & Login', () => {
  it('POST /login với sai thông tin trả về 200 và không redirect', async () => {
    const res = await request(app)
      .post('/login')
      .send({ email: 'sai@test.com', password: 'wrong' });
    expect(res.status).toBe(200);
    expect(res.headers.location).toBeUndefined();
  });

  it('POST /login với admin đúng redirect về /admin (302)', async () => {
    const res = await request(app)
      .post('/login')
      .send({ email: 'admin@brave.com', password: 'admin' });
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('/admin');
  });

  it('POST /login với customer đúng redirect về /home (302)', async () => {
    const res = await request(app)
      .post('/login')
      .send({ email: 'customer@brave.com', password: 'customer' });
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('/home');
  });
});

describe('App - Bảo vệ Admin', () => {
  it('GET /admin khi chưa đăng nhập redirect về /login (302)', async () => {
    const res = await request(app).get('/admin');
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('/login');
  });

  it('GET /admin khi đã đăng nhập admin trả về 200', async () => {
    const agent = request.agent(app);
    await agent.post('/login').send({ email: 'admin@brave.com', password: 'admin' });
    const res = await agent.get('/admin');
    expect(res.status).toBe(200);
  });

  it('GET /admin/user khi đã đăng nhập admin trả về 200', async () => {
    const agent = request.agent(app);
    await agent.post('/login').send({ email: 'admin@brave.com', password: 'admin' });
    const res = await agent.get('/admin/user');
    expect(res.status).toBe(200);
  });

  it('GET /admin/getuserlist trả về JSON khi đã đăng nhập admin', async () => {
    const agent = request.agent(app);
    await agent.post('/login').send({ email: 'admin@brave.com', password: 'admin' });
    const res = await agent.get('/admin/getuserlist');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});

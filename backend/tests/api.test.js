const request = require('supertest');
const app = require('../src/index');
const prisma = require('../src/prisma/client');

describe('API Tests', () => {
  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('GET /api/companies', () => {
    it('should return a list of companies', async () => {
      const res = await request(app).get('/api/companies');
      expect(res.statusCode).toEqual(200);
      expect(Array.isArray(res.body)).toBeTruthy();
    });

    it('should filter companies by search query', async () => {
      const res = await request(app).get('/api/companies?search=vin');
      expect(res.statusCode).toEqual(200);
      const allMatches = res.body.every(c => c.name.toLowerCase().includes('vin'));
      expect(allMatches).toBeTruthy();
    });
  });

  describe('POST /api/contacts', () => {
    it('should fail with status 500 when companyId is missing', async () => {
      const res = await request(app).post('/api/contacts').send({
        name: 'Invalid User',
        email: 'invalid@example.com'
      });
      expect(res.statusCode).toBeGreaterThanOrEqual(400);
    });
  });
});

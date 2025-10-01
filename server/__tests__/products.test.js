const request = require('supertest');
const app = require('../app');
const cartItems = require('../data/products.json');

describe('GET /products', () => {
  it('should return a list of products', async () => {
    const res = await request(app).get('/products');

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(cartItems.length);

    res.body.forEach((item, index) => {
      expect(item).toHaveProperty('id');
      expect(item).toHaveProperty('title');
      expect(item).toHaveProperty('description');
      expect(item).toHaveProperty('price');
      expect(item).toHaveProperty('thumbnail');

      // matching data from products.json
      expect(item).toEqual(cartItems[index]);
    });
  });
});

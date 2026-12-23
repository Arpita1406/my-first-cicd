
const test = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const app = require('./app');

test('Homepage should return status 200', async () => {
  const response = await request(app).get('/');

  assert.strictEqual(response.statusCode, 200);
});

test('Homepage should display welcome message', async () => {
  const response = await request(app).get('/');

  assert.strictEqual(
    response.text,
    'Hello! My CI/CD pipeline is working automatically!'
  );
});

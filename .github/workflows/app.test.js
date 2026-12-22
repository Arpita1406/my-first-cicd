const test = require('node:test');
const assert = require('node:assert');

test('My first CI test', () => {
    assert.strictEqual(1 + 1, 2);
});
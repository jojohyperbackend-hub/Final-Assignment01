import { describe, it } from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

describe('sum', () => {
  it('harus mengembalikan hasil penjumlahan dua angka positif', () => {
    assert.strictEqual(sum(1, 2), 3);
  });

  it('harus mengembalikan hasil penjumlahan dengan angka nol', () => {
    assert.strictEqual(sum(0, 5), 5);
  });

  it('harus mengembalikan hasil penjumlahan dua angka negatif', () => {
    assert.strictEqual(sum(-1, -2), -3);
  });

  it('harus mengembalikan hasil penjumlahan angka positif dan negatif', () => {
    assert.strictEqual(sum(10, -4), 6);
  });
});
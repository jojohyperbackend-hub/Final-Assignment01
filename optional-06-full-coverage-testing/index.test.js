import { describe, it } from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

describe('sum', () => {
  // Kondisi normal
  it('harus mengembalikan hasil penjumlahan dua angka positif', () => {
    assert.strictEqual(sum(1, 2), 3);
  });

  it('harus mengembalikan hasil penjumlahan dengan angka nol', () => {
    assert.strictEqual(sum(0, 0), 0);
  });

  it('harus mengembalikan hasil penjumlahan angka besar', () => {
    assert.strictEqual(sum(100, 200), 300);
  });

  // Kondisi bukan angka
  it('harus mengembalikan 0 jika parameter pertama bukan angka', () => {
    assert.strictEqual(sum('a', 2), 0);
  });

  it('harus mengembalikan 0 jika parameter kedua bukan angka', () => {
    assert.strictEqual(sum(1, 'b'), 0);
  });

  it('harus mengembalikan 0 jika kedua parameter bukan angka', () => {
    assert.strictEqual(sum('a', 'b'), 0);
  });

  it('harus mengembalikan 0 jika parameter berupa boolean', () => {
    assert.strictEqual(sum(true, 2), 0);
  });

  it('harus mengembalikan 0 jika parameter berupa null', () => {
    assert.strictEqual(sum(null, 2), 0);
  });

  it('harus mengembalikan 0 jika parameter berupa undefined', () => {
    assert.strictEqual(sum(undefined, 2), 0);
  });

  // Kondisi angka negatif
  it('harus mengembalikan 0 jika parameter pertama negatif', () => {
    assert.strictEqual(sum(-1, 2), 0);
  });

  it('harus mengembalikan 0 jika parameter kedua negatif', () => {
    assert.strictEqual(sum(1, -2), 0);
  });

  it('harus mengembalikan 0 jika kedua parameter negatif', () => {
    assert.strictEqual(sum(-1, -2), 0);
  });
});
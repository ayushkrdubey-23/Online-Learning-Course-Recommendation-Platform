import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { jaccard, normalize } from '../services/recommendationService.js'

describe('recommendation service', () => {
  describe('jaccard similarity', () => {
    it('returns 1 for identical sets', () => {
      assert.strictEqual(jaccard(['a', 'b'], ['a', 'b']), 1)
    })
    it('returns 0 for disjoint sets', () => {
      assert.strictEqual(jaccard(['a'], ['b']), 0)
    })
    it('handles empty sets', () => {
      assert.strictEqual(jaccard([], []), 0)
      assert.strictEqual(jaccard(['a'], []), 0)
    })
    it('is case-insensitive', () => {
      assert.strictEqual(jaccard(['React'], ['react']), 1)
    })
    it('computes partial overlap', () => {
      assert.strictEqual(jaccard(['a', 'b', 'c'], ['b', 'c', 'd']), 0.5)
    })
  })

  describe('normalize', () => {
    it('scales value to 0-100', () => {
      assert.strictEqual(normalize(50, 0, 100), 50)
      assert.strictEqual(normalize(0, 0, 100), 0)
      assert.strictEqual(normalize(100, 0, 100), 100)
    })
    it('returns 0 when min equals max', () => {
      assert.strictEqual(normalize(5, 5, 5), 0)
    })
  })
})

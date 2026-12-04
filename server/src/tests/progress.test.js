import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { computePercentage } from '../services/progressService.js'

describe('progress service', () => {
  describe('computePercentage', () => {
    it('returns 0 when no lessons', () => {
      assert.strictEqual(computePercentage(0, 0), 0)
    })
    it('returns 0 when nothing completed', () => {
      assert.strictEqual(computePercentage(0, 10), 0)
    })
    it('returns 100 when all completed', () => {
      assert.strictEqual(computePercentage(10, 10), 100)
    })
    it('rounds correctly', () => {
      assert.strictEqual(computePercentage(1, 3), 33)
      assert.strictEqual(computePercentage(2, 3), 67)
    })
  })
})

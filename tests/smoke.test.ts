import { expect, test } from 'vitest'

import { SCHEMA_VERSION } from '../src/core/index'

test('T-003 core exports SCHEMA_VERSION 1', () => {
  expect(SCHEMA_VERSION).toBe(1)
})

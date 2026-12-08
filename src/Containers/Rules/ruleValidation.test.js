import { describe, expect, it } from 'vitest';
import { leaveRulesSchema, mileageRulesSchema } from './ruleValidation';
describe('Organisatieregels valideren', () => {
  it('bewaart expliciet nul als geldige instelling', async () => {
    expect(await leaveRulesSchema.isValid({ maximumLeaves: 0, carryForward: 0, maximumCarryForward: 0 })).toBe(true);
    expect(await mileageRulesSchema.isValid({ mileageRate: 0 })).toBe(true);
  });
  it.each(['', 'abc', '-1', Infinity])('weigert ongeldig kilometertarief %s', async mileageRate => {
    expect(await mileageRulesSchema.isValid({ mileageRate })).toBe(false);
  });
  it('weigert onmogelijke percentages en fracties van dagen', async () => {
    expect(await leaveRulesSchema.isValid({ maximumLeaves: 25, carryForward: 101, maximumCarryForward: 0 })).toBe(false);
    expect(await leaveRulesSchema.isValid({ maximumLeaves: 1.5, carryForward: 0, maximumCarryForward: 0 })).toBe(false);
  });
});

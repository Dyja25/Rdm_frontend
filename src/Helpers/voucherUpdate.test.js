import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import axios from 'axios';
import { updateExpense } from '../Containers/Expense/ExpenseAction';
import { updateMileage } from '../Containers/Mileage/MileageAction';
vi.mock('axios', () => ({ default: { put: vi.fn() } }));
describe.each([[updateExpense, 'expenseId', 'UPDATE_EXPENSE'], [updateMileage, 'mileageId', 'UPDATE_MILEAGE']])('Declaratieregel wijzigen zonder schijnsucces', (action, idField, actionPrefix) => {
  beforeEach(() => {
    vi.stubGlobal('sessionStorage', { getItem: () => 'local-test-token' });
    vi.spyOn(console, 'log').mockImplementation(() => {});
    axios.put.mockReset();
  });
  afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });
  it('stuurt precies één object met record-ID en bevestigt de teruggegeven identiteit', async () => {
    const payload = { [idField]: 'QA-1', amount: 12 };
    axios.put.mockResolvedValue({ data: payload });
    const dispatch = vi.fn(), callback = vi.fn();
    await action(payload, callback)(dispatch);
    expect(axios.put).toHaveBeenCalledTimes(1);
    expect(axios.put.mock.calls[0][1]).toEqual(payload);
    expect(dispatch).toHaveBeenCalledWith({ type: `${actionPrefix}_SUCCESS`, payload });
    expect(callback).toHaveBeenCalledWith('Success');
  });
  it('behandelt een HTTP 200 zonder juiste record-ID als fout en herhaalt niets', async () => {
    axios.put.mockResolvedValue({ data: {} });
    const dispatch = vi.fn(), callback = vi.fn();
    await action({ [idField]: 'QA-1' }, callback)(dispatch);
    expect(axios.put).toHaveBeenCalledTimes(1);
    expect(dispatch.mock.calls.map(([event]) => event.type)).toEqual([`${actionPrefix}_REQUEST`, `${actionPrefix}_FAILURE`]);
    expect(callback).toHaveBeenCalledWith('error');
  });
});

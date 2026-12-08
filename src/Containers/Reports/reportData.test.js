import { describe, expect, it } from 'vitest';
import { normalizeReportData } from './reportData';
import { reportRows, reportSheet } from './reportExports';
import { reportReducer } from './ReportReducer';
import * as types from './ReportActionType';

describe('Betrouwbare rapportgegevens', () => {
  it('ondersteunt lijsten en benoemde lijstantwoorden', () => {
    expect(normalizeReportData({ content: [{ recruitmentId: 'REQ-1' }] })).toHaveLength(1);
    expect(normalizeReportData([])).toEqual([]);
  });
  it.each([null, {}, 'offline', [null], [4]])('weigert ongeldige gegevens %j', (value) => {
    expect(() => normalizeReportData(value)).toThrow();
  });
  it('exporteert gevulde regels, nullen en nulwaarden zonder kolomverschuiving', () => {
    const record = { requirementName: 'QA, test', jobOrder: 'REQ-1', offered: 0, closedPosition: 2, onBoardNo: null };
    expect(reportRows([record])[0]).toMatchObject({ Requirement: 'QA, test', Submitted: 0, Selected: 2, Onboarded: '' });
    const sheet = reportSheet([record]);
    expect(sheet.A2.v).toBe('QA, test'); expect(sheet.G2.v).toBe(0); expect(sheet.H2.v).toBe(2);
  });
  it('laat een laat antwoord van de vorige periode de huidige periode niet overschrijven', () => {
    const request = (requestId) => ({ type: types.GET_SALES_REPORTS_REQUEST, meta: { requestId } });
    const state = reportReducer(reportReducer(undefined, request(1)), request(2));
    expect(reportReducer(state, { type: types.GET_SALES_REPORTS_SUCCESS, payload: [{ jobOrder: 'OLD' }], meta: { requestId: 1 } })).toBe(state);
    const next = reportReducer(state, { type: types.GET_SALES_REPORTS_SUCCESS, payload: [{ jobOrder: 'NEW' }], meta: { requestId: 2 } });
    expect(next.reportsSales[0].jobOrder).toBe('NEW');
  });
  it('wist oude exportgegevens en reset fouten bij opnieuw laden', () => {
    const state = reportReducer({ reportsSales: [{ jobOrder: 'OLD' }], fetchingSalesReportsError: true }, { type: types.GET_SALES_REPORTS_REQUEST, meta: { requestId: 3 } });
    expect(state.reportsSales).toEqual([]); expect(state.fetchingSalesReportsError).toBe(false);
    expect(reportReducer(state, { type: types.GET_SALES_REPORTS_FAILURE, meta: { requestId: 3 } }).fetchingSalesReportsError).toBe(true);
  });
});

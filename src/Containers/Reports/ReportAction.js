import * as types from "./ReportActionType";
import axios from "axios";
import { normalizeReportData } from "./reportData";
import dayjs from "dayjs";
import { base_url } from "../../Config/Auth";
/**
 * set report viewType to me or organization
 */
export const setReportViewType = (viewType) => (dispatch) => {
  dispatch({
    type: types.SET_REPORT_VIEW_TYPE,
    payload: viewType,
  });
};

/**
 * set selected time range from time interval report
 */
export const setSelectedTimeIntervalReport = (selectedTime) => (dispatch) => {
  dispatch({
    type: types.CHANGE_SELECTED_TIME_INTERVAL_REPORT,
    payload: selectedTime,
  });
};

/**
 * set current Time  report
 */
export const setTimeRangeReport = (startDate, endDate) => (dispatch) => {
  dispatch({
    type: types.SET_TIME_INTERVAL_REPORT,
    payload: {
      startDate: dayjs(startDate).toISOString(),
      endDate: dayjs(endDate).toISOString(),
    },
  });
};

/**
 * set which report type to be displayed eg: report/ account / opportunity
 */
export const setSelectedReportType = (type) => (dispatch) => {
  dispatch({
    type: types.SET_SELECTED_REPORT_TYPE,
    payload: type,
  });
};

let reportRequest = 0;
const fetchReport = (path, id, reportType, startDate, endDate, actionTypes) => async (dispatch) => {
  const requestId = ++reportRequest;
  const token = sessionStorage.getItem('token');
  dispatch({ type: actionTypes[0], meta: { requestId } });
  try {
    if (!id || !startDate || !endDate) throw new Error('Gebruiker en rapportperiode ontbreken.');
    const response = await axios.get(`${base_url}${path}/${encodeURIComponent(id)}`, {
      params: { type: reportType, startDate, endDate }, timeout: 20000,
      headers: { Authorization: `Bearer ${token || ''}` },
    });
    if (sessionStorage.getItem('token') !== token) return;
    dispatch({ type: actionTypes[1], payload: normalizeReportData(response.data), meta: { requestId } });
  } catch (error) {
    if (sessionStorage.getItem('token') !== token) return;
    dispatch({ type: actionTypes[2], payload: error, meta: { requestId } });
  }
};
export const myViewReport = (id, type, start, end) => fetchReport('/reports/user', id, type, start, end,
  [types.GET_MY_VIEW_REPORT_REQUEST, types.GET_MY_VIEW_REPORT_SUCCESS, types.GET_MY_VIEW_REPORT_FAILURE]);
export const getSalesReports = (id, type, start, end) => fetchReport('/reports/user/sales', id, type, start, end,
  [types.GET_SALES_REPORTS_REQUEST, types.GET_SALES_REPORTS_SUCCESS, types.GET_SALES_REPORTS_FAILURE]);
export const organisationReport = (id, type, start, end) => fetchReport('/reports/organization', id, type, start, end,
  [types.GET_ORGANISATION_REPORT_REQUEST, types.GET_ORGANISATION_REPORT_SUCCESS, types.GET_ORGANISATION_REPORT_FAILURE]);

export const setSubSelectedReportType = (type) => (dispatch) =>
  dispatch({
    type: types.SET_SUB_SELECTED_REPORT_TYPE,
    payload: type,
  });

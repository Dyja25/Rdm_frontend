import { useCallback, useEffect, useMemo, useState, useRef } from "react";
import { useSelector } from "react-redux";
import { message } from "antd";
import { rdmRecruitmentApi } from "./rdmRecruitmentApi";

const initialState = {
  customers: [],
  contacts: [],
  opportunities: [],
  requirements: [],
  candidates: [],
  workflows: [],
  publishedWorkflows: [],
  stages: [],
  departments: [],
  sectors: [],
  roles: [],
  talentRoles: [],
  designations: [],
  skills: [],
  currencies: [],
  recruiters: [],
  salesUsers: [],
  partners: [],
  documentTypes: [],
  educationTypes: [],
  taskTypes: [],
  eventTypes: [],
  warnings: [],
};

const workspaceCache = {
  key: null,
  data: null,
  updatedAt: 0,
  promise: null,
};

const loadWorkspaceData = async (context, force = false) => {
  const key = `${context.userId}:${context.organizationId}:${context.includeSubmissions}:${context.sessionToken}`;
  if (!force && workspaceCache.key === key) {
    if (workspaceCache.data && Date.now() - workspaceCache.updatedAt < 60000) return workspaceCache.data;
    if (workspaceCache.promise) return workspaceCache.promise;
  }

  const request = rdmRecruitmentApi.fetchWorkspaceData(context);
  workspaceCache.key = key;
  workspaceCache.data = null;
  workspaceCache.promise = request;

  try {
    const result = await request;
    if (workspaceCache.key === key && workspaceCache.promise === request) { workspaceCache.data = result; workspaceCache.updatedAt = Date.now(); }
    return result;
  } finally {
    if (workspaceCache.key === key && workspaceCache.promise === request) workspaceCache.promise = null;
  }
};

export default function useRecruitmentWorkspaceData({ autoLoad = true, includeSubmissions = false } = {}) {
  const userDetails = useSelector((state) => state.auth?.userDetails || {});
  const userId = userDetails.userId || userDetails.user_id || userDetails.id;
  const organizationId = userDetails.organizationId || userDetails.orgId || userDetails.organization_id || userDetails.organization?.organizationId;
  const context = useMemo(() => ({
    userId,
    organizationId,
    employeeId: userDetails.employeeId || userDetails.employee_id || userId,
    currency: userDetails.currency || "EUR",
    country: userDetails.country,
    countryName: userDetails.countryName || userDetails.country_name,
    countryDialCode: userDetails.countryDialCode || "+31",
  }), [userId, organizationId, userDetails.employeeId, userDetails.employee_id, userDetails.currency, userDetails.country, userDetails.countryName, userDetails.country_name, userDetails.countryDialCode]);

  const requestVersion = useRef(0);
  const sessionToken = useSelector((state) => state.auth?.token) || sessionStorage.getItem("token");
  const [data, setData] = useState(initialState);
  const [loading, setLoading] = useState(Boolean(autoLoad));
  const [error, setError] = useState(null);

  const load = useCallback(async (force = false) => {
    const version = ++requestVersion.current;
    if (!userId || !organizationId) {
      setData(initialState);
      setError("Je accountgegevens zijn onvolledig. Log opnieuw in of neem contact op met de beheerder.");
      setLoading(false);
      return initialState;
    }
    setLoading(true);
    setError(null);
    try {
      const nextData = await loadWorkspaceData({ userId, organizationId, includeSubmissions, sessionToken }, force);
      const stableData = { ...initialState, ...nextData };
      if (version === requestVersion.current) {
        setData(stableData);
        if (stableData.warnings.length) message.warning(stableData.warnings.join(" "), 8);
      }
      return stableData;
    } catch (err) {
      const errorMessage = err?.response?.data?.message || err?.response?.data || err?.message || "RDM-data kon niet worden geladen.";
      if (version === requestVersion.current) {
        setData(initialState);
        setError(typeof errorMessage === "string" ? errorMessage : "Gegevens konden niet worden geladen. Probeer opnieuw.");
        message.error("Gegevens konden niet worden geladen. Probeer opnieuw.");
      }
      return initialState;
    } finally {
      if (version === requestVersion.current) setLoading(false);
    }
  }, [userId, organizationId, includeSubmissions, sessionToken]);

  const refresh = useCallback(() => load(true), [load]);

  useEffect(() => {
    if (autoLoad) load(false);
    return () => { requestVersion.current += 1; };
  }, [autoLoad, load]);

  return { data, loading, error, refresh, context, userDetails };
}

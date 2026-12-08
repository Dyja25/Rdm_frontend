import axios from "axios";
import dayjs from "dayjs";
import { collectPages, mapConcurrent, asBoolean, submissionState } from "./recruitmentData";
import { requireVacancyStateConfirmation } from './vacancyState';
import { saveStageMutationVerified } from './stageMutations';
import { linkTalentVerified } from './talentSubmission';
import { base_url } from "../../../Config/Auth";

const readToken = () => sessionStorage.getItem("token") || "";

const authHeaders = () => {
  const token = readToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const extractResponseData = (response) => {
  if (response?.data !== undefined) return response.data;
  return response;
};

export const normalizeArray = (value) => {
  const data = extractResponseData(value);
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.content)) return data.content;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.list)) return data.list;
  if (Array.isArray(data?.rows)) return data.rows;
  if (Array.isArray(data?.result)) return data.result;
  if (Array.isArray(data?.results)) return data.results;
  if (data && typeof data === "object") {
    const nested = Object.values(data).find(Array.isArray);
    return Array.isArray(nested) ? nested : [];
  }
  return [];
};

export const getId = (entity, keys = []) => {
  if (!entity) return undefined;
  if (typeof entity === "string" || typeof entity === "number") return entity;
  for (const key of keys) {
    if (entity[key] !== undefined && entity[key] !== null && entity[key] !== "") return entity[key];
  }
  return entity.id || entity.value || entity.key;
};
export const getEntityId = getId;

export const getName = (entity, fallback = "-") => {
  if (!entity) return fallback;
  if (typeof entity === "string" || typeof entity === "number") return String(entity);
  return (
    entity.fullName ||
    [entity.firstName, entity.middleName, entity.lastName].filter(Boolean).join(" ") ||
    entity.name ||
    entity.opportunityName ||
    entity.requirementName ||
    entity.jobOrder ||
    entity.recruitmentProcessName ||
    entity.processName ||
    entity.stageName ||
    entity.customerName ||
    entity.companyName ||
    entity.partnerName ||
    entity.vendorName ||
    entity.roleType ||
    entity.designationType ||
    entity.departmentName ||
    entity.emailId ||
    entity.label ||
    fallback
  );
};
export const getEntityName = getName;

export const extractCreatedId = (response, keys = []) => {
  const data = extractResponseData(response);
  return getId(data, keys) || getId(data?.data, keys) || getId(data?.result, keys) || (typeof data === "string" ? data : undefined);
};

export const formatApiError = (error, fallback = "RDM actie mislukt.") => {
  const data = error?.response?.data;
  if (typeof data === "string") return data.trim() || fallback;
  if (data?.message) return data.message;
  if (data?.error) return data.error;
  if (error?.message) return error.message;
  return fallback;
};

export const getDocumentDownloadUrl = (documentId) => (documentId ? `${base_url}/document/${documentId}` : "");

export const uploadDocumentFile = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  const response = await axios.post(`${base_url}/document/upload`, formData, {
    headers: { ...authHeaders(), "Content-Type": "multipart/form-data" },
    timeout: 45000,
  });
  return extractResponseData(response);
};


export const safeRequest = async (method, path, data, options = {}) => {
  const response = await axios({
    method,
    url: `${base_url}${path}`,
    data,
    headers: { ...authHeaders(), ...(options.headers || {}) },
    timeout: options.timeout ?? 15000,
  });
  return extractResponseData(response);
};

export const safeMasterdataRequest = async (label, call, fallback = []) => {
  try {
    const result = await call();
    return normalizeArray(result);
  } catch (error) {
    console.warn(`[Recruitment 2.0] ${label} kon niet worden geladen`, error?.response?.status || error?.message || error);
    return fallback;
  }
};

const get = (path) => safeRequest("get", path);
const post = (path, data) => safeRequest("post", path, data);
const put = (path, data) => safeRequest("put", path, data);
const del = (path) => safeRequest("delete", path);

const NO_FALLBACK = Symbol("NO_FALLBACK");
const withFallback = async (calls, fallback = NO_FALLBACK) => {
  let lastError;
  for (const call of calls) {
    try {
      return await call();
    } catch (error) {
      if (![404, 405].includes(error?.response?.status)) throw error;
      lastError = error;
    }
  }
  if (fallback !== NO_FALLBACK) return fallback;
  throw lastError;
};
const safeArray = (label, call) => safeMasterdataRequest(label, call, []);

const asDateTime = (value, fallback = dayjs()) => {
  const parsed = value ? dayjs(value) : dayjs(fallback);
  return parsed.isValid() ? parsed.format("YYYY-MM-DDT00:00:00[Z]") : dayjs().format("YYYY-MM-DDT00:00:00[Z]");
};

export const buildOptions = (items, idKeys, labelGetter) =>
  normalizeArray(items)
    .map((item) => ({ value: getEntityId(item, idKeys), label: labelGetter ? labelGetter(item) : getEntityName(item), item }))
    .filter((option) => option.value !== undefined && option.value !== null && option.value !== "");

export const normalizeCustomer = (item) => ({
  ...item,
  id: getEntityId(item, ["customerId", "id"]),
  customerId: getEntityId(item, ["customerId", "id"]),
  name: item.name || item.customerName || item.companyName || "Klant",
  email: item.email || item.emailId,
  phone: item.phone || item.phoneNumber || item.mobileNumber,
});

export const normalizeContact = (item) => ({
  ...item,
  id: getEntityId(item, ["contactId", "id"]),
  contactId: getEntityId(item, ["contactId", "id"]),
  customerId: item.customerId,
  fullName: item.fullName || [item.firstName, item.middleName, item.lastName].filter(Boolean).join(" ") || item.name || item.emailId || "Contact",
  email: item.email || item.emailId,
  phone: item.phone || item.phoneNumber || item.mobileNumber,
  designation: item.designation || item.designationType || item.roleType,
  department: item.department || item.departmentName,
});

export const normalizeOpportunity = (item) => ({
  ...item,
  id: getEntityId(item, ["opportunityId", "id"]),
  opportunityId: getEntityId(item, ["opportunityId", "id"]),
  name: item.opportunityName || item.name || "Opportunity",
  customerId: item.customerId,
  customerName: item.customerName || item.accountName,
  contactId: item.contact || item.contactId,
  description: item.description || "",
  currency: item.currency,
  proposalAmount: item.proposalAmount,
  startDate: item.startDate,
  endDate: item.endDate,
});

export const normalizeRequirement = (item, opportunity) => {
  const opportunityId = getEntityId(opportunity, ["opportunityId", "id"]);
  return {
    ...item,
    id: getEntityId(item, ["recruitmentId", "requirementId", "id"]),
    recruitmentId: getEntityId(item, ["recruitmentId", "requirementId", "id"]),
    title: item.requirementName || item.jobTitle || item.title || item.name || item.jobOrder || "Vacature",
    opportunityId: item.opportunityId || opportunityId,
    opportunityName: item.opportunityName || opportunity?.opportunityName || opportunity?.name,
    customerId: item.customerId || opportunity?.customerId,
    customerName: item.customerName || opportunity?.customerName || opportunity?.accountName,
    contactId: item.contactId || item.sponserId || opportunity?.contact || opportunity?.contactId,
    positions: Number(item.number || item.positions || item.availablePositions || 0),
    workflowId: item.recruitmentProcessId || item.processId || item.workflowId,
    workflowName: item.processName || item.recruitmentProcessName || item.workflowName,
    category: item.category,
    role: item.role || item.roleType || item.designationType,
    department: item.department || item.departmentName,
    location: item.location || item.city || item.address?.[0]?.city || item.address?.[0]?.address1,
    skills: normalizeArray(item.skills || item.definationId || item.address?.[0]?.skills),
    submissions: normalizeArray(item.submissions || item.profiles || item.candidates),
    closeInd: asBoolean(item.closeInd),
    status: item.status || (asBoolean(item.closeInd) ? "Closed" : "Open"),
  };
};

export const normalizeTalent = (item) => ({
  ...item,
  id: getEntityId(item, ["candidateId", "profileId", "id"]),
  candidateId: getEntityId(item, ["candidateId", "profileId", "id"]),
  fullName: item.fullName || [item.firstName, item.middleName, item.lastName].filter(Boolean).join(" ") || item.name || "Talent",
  role: item.role || item.roleType || item.designation || item.designationType,
  email: item.emailId || item.email,
  phone: item.mobileNumber || item.phoneNumber || item.phone,
  skills: normalizeArray(item.skills || item.definationId || item.address?.[0]?.skills),
  availableDate: item.availableDate || item.avilableDate,
});


export const normalizeSkill = (item) => ({
  ...item,
  id: getEntityId(item, ["definationId", "skillSetDetailsId", "skillId", "id"]),
  definationId: getEntityId(item, ["definationId", "id"]),
  skillSetDetailsId: getEntityId(item, ["skillSetDetailsId", "skillId", "id"]),
  name: item.name || item.skillName || item.definationName || item.label || "Skill",
  skillName: item.skillName || item.name || item.definationName || "Skill",
  definationName: item.definationName || item.name || item.skillName || "Skill",
});

export const normalizePartner = (item) => ({
  ...item,
  id: getEntityId(item, ["partnerId", "vendorId", "id"]),
  partnerId: getEntityId(item, ["partnerId", "vendorId", "id"]),
  name: item.partnerName || item.vendorName || item.name || item.companyName || "Vendor",
  email: item.email || item.emailId,
  phone: item.phoneNo || item.phoneNumber || item.phone || item.mobileNumber,
  website: item.url || item.website,
  status: item.status,
  sectorId: item.sectorId,
  country: item.country,
});

export const normalizePartnerContact = (item) => ({
  ...item,
  id: getEntityId(item, ["contactId", "partnerContactId", "id"]),
  contactId: getEntityId(item, ["contactId", "partnerContactId", "id"]),
  partnerId: item.partnerId,
  fullName: item.fullName || [item.firstName, item.middleName, item.lastName].filter(Boolean).join(" ") || item.name || item.emailId || "Contact",
  email: item.email || item.emailId,
  phone: item.phoneNumber || item.mobileNumber || item.phone,
  designation: item.designation || item.designationType || item.roleType,
  department: item.department || item.departmentName,
});

export const normalizeWorkflow = (item) => ({
  ...item,
  id: getEntityId(item, ["recruitmentProcessId", "processId", "id"]),
  recruitmentProcessId: getEntityId(item, ["recruitmentProcessId", "processId", "id"]),
  name: item.recruitmentProcessName || item.processName || item.name || "Workflow",
  publishInd: asBoolean(item.publishInd),
  category: item.category || item.categoryName,
});

export const normalizeStage = (item) => ({
  ...item,
  id: getEntityId(item, ["stageId", "recruitmentStageId", "id"]),
  stageId: getEntityId(item, ["stageId", "recruitmentStageId", "id"]),
  name: item.stageName || item.name || "Stage",
  probability: Number(item.probability ?? item.stageSequence ?? 0),
  sequence: Number(item.stageSequence ?? item.probability ?? 0),
  recruitmentProcessId: item.recruitmentProcessId || item.processId,
  publishInd: asBoolean(item.publishInd),
});

export const normalizeSubmission = (item, vacancy, talentLookup = {}) => {
  const candidateId = item.candidateId || item.candidate?.candidateId || (talentLookup[item.contactId] ? item.contactId : undefined);
  const talent = talentLookup[candidateId] || {};
  const approveInd = asBoolean(item.approveInd);
  const rejectInd = asBoolean(item.rejectInd);
  const onboardInd = asBoolean(item.onboardInd);
  const status = submissionState(item);
  return {
    ...item,
    id: getEntityId(item, ["profileId", "recruitmentProfileId", "candidateRecruitmentId", "id"]) || `${vacancy?.recruitmentId || "vac"}-${candidateId || item.stageId || "unlinked"}`,
    profileId: item.profileId || item.recruitmentProfileId,
    recruitmentId: item.recruitmentId || vacancy?.recruitmentId,
    candidateId,
    talentName: item.fullName || item.candidateName || talent.fullName || [item.firstName, item.lastName].filter(Boolean).join(" ") || "Talent",
    vacancyTitle: vacancy?.title || item.requirementName || item.jobOrder || "Vacature",
    customerName: vacancy?.customerName || item.customerName || vacancy?.opportunityName || "-",
    stageId: item.stageId,
    stageName: item.stageName || item.stage || "Onbekend",
    status,
    approveInd,
    rejectInd,
    onboardInd,
    onboardDate: item.onboardDate,
    skills: normalizeArray(item.skills || talent.skills),
    availability: item.availableDate || talent.availableDate,
  };
};

export const hasRequiredStageIdentity = (record, vacancy) => {
  const safeRecord = record || {};
  const safeVacancy = vacancy || {};

  return Boolean(
    (safeRecord.profileId || safeRecord.recruitmentProfileId) &&
    (safeRecord.recruitmentId || safeVacancy.recruitmentId)
  );
};

export const buildStageUpdatePayload = (record = {}, stageId, vacancy = {}) => ({
  opportunityId: record.opportunityId || vacancy.opportunityId,
  stageId,
  recruitmentProcessId: record.recruitmentProcessId || vacancy.workflowId || vacancy.recruitmentProcessId,
  recruitmentId: record.recruitmentId || vacancy.recruitmentId,
  profileId: record.profileId || record.recruitmentProfileId,
});

export const buildStatusPayload = (record = {}, statusType, vacancy = {}) => {
  const base = {
    opportunityId: record.opportunityId || vacancy.opportunityId,
    candidateId: record.candidateId || record.contactId,
    recruitmentId: record.recruitmentId || vacancy.recruitmentId,
    profileId: record.profileId || record.recruitmentProfileId,
  };
  if (statusType === "approve" || statusType === "selected") return { ...base, approveInd: true, rejectInd: false };
  if (statusType === "reject" || statusType === "rejected") return { ...base, rejectInd: true, approveInd: false };
  if (statusType === "clear") return { ...base, rejectInd: false, approveInd: false };
  return base;
};

export const buildStageNotePayload = (record = {}, note, context = {}) => ({
  stageId: record.stageId,
  reviewer: context.userName || context.employeeName || context.userId || "",
  score: record.score || 0,
  userId: context.userId,
  note,
  profileId: record.profileId || record.recruitmentProfileId,
});

export const buildStageMailPayload = (record = {}, _message, context = {}) => ({
  opportunityId: record.opportunityId,
  userId: context.userId,
  tagUserId: context.userId,
  profileId: record.profileId || record.recruitmentProfileId,
  stageId: record.stageId,
  contactId: record.contactId || record.candidateId,
  candidateId: record.candidateId || record.contactId,
});

export const buildOnboardingPayload = (record = {}, values = {}) => ({
  onboardDate: dayjs(values.onboardDate || new Date()).toISOString(),
  onboardInd: true,
  profileId: record.profileId || record.recruitmentProfileId,
  candidateId: record.candidateId || record.contactId,
  recruitmentId: record.recruitmentId,
  opportunityId: record.opportunityId,
});

export function buildOpportunityPayload(values, context = {}) {
  return {
    opportunityName: values.opportunityName || values.name || "",
    startDate: asDateTime(values.startDate),
    endDate: asDateTime(values.endDate || values.startDate),
    proposalAmount: values.proposalAmount || "",
    currency: values.currency || context.currency || "EUR",
    description: values.description || "",
    salesUserIds: values.salesUserIds || values.assignedTo || context.employeeId || context.userId || "",
    customerId: values.customerId || "",
    contact: values.contact || values.contactId || "",
    userId: context.userId,
    orgId: context.organizationId,
  };
}

export function buildRequirementPayload(values, context = {}) {
  const skills = normalizeArray(values.skills || values.definationId);
  const existingAddress = normalizeArray(values.address)[0] || {};
  const address = [{
    addressType: values.addressType || existingAddress.addressType || "Work",
    addressId: values.addressId || existingAddress.addressId || "",
    address1: values.address1 ?? existingAddress.address1 ?? values.location ?? "",
    address2: values.address2 ?? existingAddress.address2 ?? "",
    town: values.town ?? existingAddress.town ?? "",
    street: values.street ?? existingAddress.street ?? "",
    state: values.state ?? existingAddress.state ?? "",
    city: values.city || values.location || (values.city === undefined ? existingAddress.city : "") || "",
    postalCode: values.postalCode ?? existingAddress.postalCode ?? "",
    houseNo: values.houseNo ?? existingAddress.houseNo ?? "",
    country: values.country ?? existingAddress.country ?? context.country ?? "",
    latitude: values.latitude ?? existingAddress.latitude ?? "",
    longitude: values.longitude ?? existingAddress.longitude ?? "",
    skills,
  }];
  const type = values.type || (values.typeData === true ? "Permanent" : values.typeData === false ? "Contractor" : "Permanent");
  const category = values.category || (values.typeData1 === true ? "White" : values.typeData1 === false ? "Blue" : "White");
  return {
    requirementName: values.requirementName || values.title || "",
    jobOrder: values.jobOrder || values.jobId || "",
    role: values.role || values.roleTypeId || values.designationTypeId || "",
    department: values.department || values.departmentId || "",
    workPreference: values.workPreference || "Remote",
    number: values.number || values.positions || 1,
    experience: values.experience || "",
    closeByDate: asDateTime(values.closeByDate),
    avilableDate: asDateTime(values.avilableDate || values.availableDate),
    endDate: asDateTime(values.endDate || dayjs().add(1, "year")),
    partnerId: normalizeArray(values.partnerId),
    sponserId: values.sponserId || values.customerContactId || undefined,
    recruitersId: normalizeArray(values.recruitersId),
    description: values.description || "",
    billing: values.billing || values.rate || "",
    currency: values.currency || context.currency || "EUR",
    recruitmentProcessId: values.recruitmentProcessId || values.workflowId,
    opportunityId: context.opportunityId || values.opportunityId,
    type,
    typeData: type === "Permanent",
    category,
    typeData1: category === "White",
    userId: context.userId,
    address,
    skills,
    definationId: skills,
  };
}


export function buildRequirementUpdatePayload(current = {}, values = {}, context = {}) {
  const merged = { ...current, ...values };
  const payload = buildRequirementPayload(merged, {
    ...context,
    opportunityId: merged.opportunityId || current.opportunityId || context.opportunityId,
  });
  return {
    ...current,
    ...payload,
    recruitmentId: current.recruitmentId || current.requirementId || current.id || values.recruitmentId,
    requirementId: current.requirementId || current.recruitmentId || current.id || values.requirementId,
    opportunityId: merged.opportunityId || current.opportunityId || context.opportunityId,
    closeInd: values.closeInd ?? current.closeInd,
    publishInd: values.publishInd ?? current.publishInd,
    liveInd: values.liveInd ?? current.liveInd,
  };
}

export function buildCustomerPayload(values = {}, context = {}) {
  const address = Array.isArray(values.address)
    ? values.address
    : [{ address1: values.address || values.address1 || "", address2: "", street: "", city: values.city || "", country: values.country || context.countryName || "" }];
  const billingAddress = Array.isArray(values.billingAddress)
    ? values.billingAddress
    : values.billingAddress
      ? [{ address1: values.billingAddress, address2: "", street: "", city: "", country: values.country || context.countryName || "" }]
      : [];
  return {
    ...values,
    name: values.name || values.customerName || "",
    url: values.url || values.website || values.site || "",
    website: values.website || values.url || "",
    email: values.email || values.emailId || "",
    emailId: values.emailId || values.email || "",
    phoneNumber: values.phoneNumber || values.phone || values.mobileNumber || "",
    phone: values.phone || values.phoneNumber || "",
    country: values.country || context.countryName || "",
    countryDialCode: values.countryDialCode || context.countryDialCode || "",
    sectorId: values.sectorId || values.sector || "",
    category: values.category || "Customer",
    userId: values.userId || context.userId,
    orgId: values.orgId || context.organizationId,
    notes: values.notes || "",
    department: values.department || "",
    address,
    billingAddress,
    vatNo: values.vatNo || values.vatNumber || values.btwNumber || values.taxNumber || "",
    vatNumber: values.vatNumber || values.btwNumber || values.taxNumber || "",
  };
}

export function buildContactPayload(values = {}, context = {}) {
  return {
    ...values,
    salutation: values.salutation || "",
    firstName: values.firstName || "",
    middleName: values.middleName || "",
    lastName: values.lastName || "",
    emailId: values.emailId || values.email || "",
    email: values.email || values.emailId || "",
    phoneNumber: values.phoneNumber || values.phone || "",
    mobileNumber: values.mobileNumber || values.phoneNumber || values.phone || "",
    countryDialCode: values.countryDialCode || context.countryDialCode || "",
    countryDialCode1: values.countryDialCode1 || context.countryDialCode || "",
    departmentId: values.departmentId || values.department || "",
    designationTypeId: values.designationTypeId || values.designation || values.roleTypeId || "",
    customerId: values.customerId || context.customerId,
    userId: values.userId || context.userId,
    linkedinPublicUrl: values.linkedinPublicUrl || values.linkedin_public_url || values.linkedin || values.linkedIn || "",
    linkedin_public_url: values.linkedin_public_url || values.linkedinPublicUrl || values.linkedin || values.linkedIn || "",
    tagWithCompany: values.tagWithCompany || "",
    description: values.description || "",
    departmentDetails: values.departmentDetails || "",
    address: normalizeArray(values.address).length
      ? normalizeArray(values.address)
      : [{
          addressType: "",
          address1: "",
          address2: "",
          town: "",
          street: "",
          city: "",
          postalCode: "",
          houseNo: "",
          country: context.countryName || "",
          latitude: "",
          longitude: "",
        }],
    notes: values.notes || "",
  };
}



export const buildCustomerNotePayload = (values = {}, context = {}) => ({
  customerId: values.customerId || context.customerId,
  notes: values.notes || values.note || "",
  type: values.type || "",
  userId: values.userId || context.userId,
});

export const buildContactNotePayload = (values = {}, context = {}) => ({
  contactId: values.contactId || context.contactId,
  notes: values.notes || values.note || "",
  type: values.type || "",
  userId: values.userId || context.userId,
});

export const buildOpportunityNotePayload = (values = {}, context = {}) => ({
  opportunityId: values.opportunityId || context.opportunityId,
  notes: values.notes || values.note || "",
  type: values.type || "",
  userId: values.userId || context.userId,
});

export function buildPartnerPayload(values = {}, context = {}) {
  const address = normalizeArray(values.address).length
    ? normalizeArray(values.address)
    : [{
        address1: values.address1 || values.address || "",
        address2: values.address2 || "",
        street: values.street || "",
        city: values.city || values.location || "",
        state: values.state || "",
        postalCode: values.postalCode || "",
        houseNo: values.houseNo || "",
        country: values.country || context.countryName || context.country || "",
      }];

  return {
    ...values,
    partnerName: values.partnerName || values.vendorName || values.name || "",
    vendorName: values.vendorName || values.partnerName || values.name || "",
    url: values.url || values.website || "",
    website: values.website || values.url || "",
    email: values.email || values.emailId || "",
    emailId: values.emailId || values.email || "",
    phoneNo: values.phoneNo || values.phoneNumber || values.phone || "",
    phoneNumber: values.phoneNumber || values.phoneNo || values.phone || "",
    countryDialCode: values.countryDialCode || context.countryDialCode || "+31",
    userId: values.userId || context.userId,
    organizationId: values.organizationId || context.organizationId,
    sectorId: values.sectorId || "",
    sectorDescription: values.sectorDescription || "",
    notes: values.notes || "",
    taxRegistrationNumber: values.taxRegistrationNumber || values.vatNumber || "",
    businessRegistrationNumber: values.businessRegistrationNumber || "",
    bankName: values.bankName || "",
    accountNumber: values.accountNumber || "",
    country: values.country || context.country || context.countryName || "",
    status: values.status ?? "true",
    address,
  };
}

export function buildPartnerContactPayload(values = {}, context = {}) {
  return {
    ...values,
    salutation: values.salutation || "",
    firstName: values.firstName || "",
    middleName: values.middleName || "",
    lastName: values.lastName || "",
    emailId: values.emailId || values.email || "",
    email: values.email || values.emailId || "",
    phoneNumber: values.phoneNumber || values.phone || values.mobileNumber || "",
    mobileNumber: values.mobileNumber || values.phoneNumber || values.phone || "",
    departmentId: values.departmentId || values.department || "",
    designationTypeId: values.designationTypeId || values.designation || values.roleTypeId || "",
    partnerId: values.partnerId || context.partnerId,
    userId: values.userId || context.userId,
    linkedin_public_url: values.linkedin_public_url || values.linkedin || values.linkedIn || "",
  };
}

export function buildPartnerSkillPayload(values = {}, context = {}) {
  return {
    ...values,
    partnerId: values.partnerId || context.partnerId,
    skillName: values.skillName || values.name || values.definationName || "",
    definationName: values.definationName || values.skillName || values.name || "",
    level: values.level || values.proficiency || "",
    userId: values.userId || context.userId,
  };
}

export const buildSkillPayload = (values = {}, context = {}) => ({
  ...values,
  name: values.name || values.skillName || values.definationName || "",
  editInd: values.editInd ?? true,
  userId: values.userId || context.userId,
  orgId: values.orgId || context.organizationId,
  organizationId: values.organizationId || context.organizationId,
});

export const buildCandidateSkillPayload = (values = {}, context = {}) => ({
  ...values,
  candidateId: values.candidateId || context.candidateId,
  skillName: values.skillName || values.name || values.definationName || "",
  definationName: values.definationName || values.skillName || values.name || "",
  userId: values.userId || context.userId,
});

export const normalizeActivity = (item = {}) => ({
  ...item,
  id: getEntityId(item, ["activityId", "taskId", "eventId", "callId", "id"]),
  activityType: item.activityType || item.activity || item.type || item.taskType || item.eventType || item.callType || item.kind || "Activity",
  title: item.taskName || item.eventSubject || item.callPurpose || item.subject || item.topic || item.title || item.activityType || "Activity",
  description: item.description || item.notes || item.eventDescription || item.callDescription || item.taskDescription || "",
  creationDate: item.creationDate || item.createdAt || item.startDate || item.callDate || item.date,
  startDate: item.startDate || item.callDate,
  endDate: item.endDate,
  status: item.taskStatus || item.status,
  priority: item.priority,
});

const withTime = (date, fallbackHour = 9) => {
  const parsed = date ? dayjs(date) : dayjs().hour(fallbackHour).minute(0).second(0).millisecond(0);
  return parsed.isValid() ? parsed.toISOString() : dayjs().hour(fallbackHour).minute(0).second(0).millisecond(0).toISOString();
};

export const buildCandidateActivityPayload = (kind, values = {}, context = {}) => {
  const candidateId = values.candidateId || context.candidateId;
  const userId = values.userId || context.userId;
  const startDate = withTime(values.startDate || values.date, 9);
  const endDate = withTime(values.endDate || values.startDate || values.date, 10);
  const ownerIds = normalizeArray(values.ownerIds).length ? normalizeArray(values.ownerIds) : [userId].filter(Boolean);

  if (kind === "task") {
    return {
      ...values,
      taskName: values.taskName || values.title || "Recruitment opvolging",
      taskStatus: values.taskStatus || "To Start",
      priority: values.priority || "High",
      taskType: values.taskType || "Email",
      taskTypeId: values.taskTypeId || "",
      startDate,
      endDate,
      startTime: 0,
      endTime: 0,
      notes: values.notes || values.description || "",
      taskDescription: values.taskDescription || values.description || values.notes || "",
      taskCandidateId: candidateId,
      candidateId,
      ownerIds,
    };
  }

  if (kind === "event") {
    return {
      ...values,
      eventSubject: values.eventSubject || values.title || "Recruitment event",
      eventType: values.eventType || "Meeting",
      eventTypeId: values.eventTypeId || "",
      startDate,
      endDate,
      startTime: 0,
      endTime: 0,
      eventDescription: values.eventDescription || values.description || values.notes || "",
      eventCandidateId: candidateId,
      candidateId,
      ownerIds,
    };
  }

  return {
    ...values,
    callType: values.callType || "Outbound",
    callCategory: values.callCategory || "New",
    callPurpose: values.callPurpose || values.title || "Recruitment call",
    callDate: startDate,
    startDate,
    endDate,
    startTime: 0,
    endTime: 0,
    callDescription: values.callDescription || values.description || values.notes || "",
    callCandidateId: candidateId,
    candidateId,
    ownerIds,
  };
};

export function buildCandidatePayload(values, context = {}) {
  const skills = normalizeArray(values.skills || values.definationId);
  return {
    allowance: values.allowance ?? "",
    dgr: values.dgr ?? "",
    instrument: values.instrument ?? "",
    interest: values.interest ?? "",
    sectorId: values.sectorId || "",
    roleTypeId: values.roleTypeId || values.role || "",
    workpreference: values.workpreference || values.workPreference || "Remote",
    partnerId: values.partnerId || "",
    experience: values.experience || "",
    currentCtc: values.currentCtc || "",
    salutation: values.salutation || "",
    firstName: values.firstName || "",
    middleName: values.middleName || "",
    lastName: values.lastName || "",
    noticeDetail: values.noticeDetail || "",
    channel: values.channel || "Self",
    definationId: skills,
    skills,
    countryDialCode: context.countryDialCode || values.countryDialCode || "+31",
    phoneNumber: values.phoneNumber || values.mobileNumber || values.phone || "",
    mobileNumber: values.mobileNumber || values.phoneNumber || values.phone || "",
    countryDialCode1: context.countryDialCode || values.countryDialCode1 || "+31",
    emailId: values.emailId || values.email || "",
    documentId: values.documentId || "",
    linkedin_public_url: values.linkedin_public_url || values.linkedIn || values.linkedin || "",
    designation: values.designation || values.designationTypeId || "",
    departmentId: values.departmentId || values.department || "",
    notes: values.notes || "",
    country: context.country || values.country || "",
    availableDate: values.availableDate || values.availableFrom ? dayjs(values.availableDate || values.availableFrom).toISOString() : null,
    benifit: values.benifit || "",
    tag_with_company: values.tag_with_company || "",
    billing: values.billing || values.rate || values.expectation || 0,
    currency: values.currency || context.currency || "EUR",
    userId: context.userId,
    active: values.active ?? "true",
    workType: values.workType || "Contract",
    whatsapp: values.whatsapp || "Same",
    share: values.share ?? "false",
    category: values.category || "White",
    dateOfBirth: values.dateOfBirth ? dayjs(values.dateOfBirth).toISOString() : null,
    gender: values.gender || "",
    nationality: values.nationality || context.countryName || "",
    idProof: values.idProof || "",
    idNumber: values.idNumber || "",
    CostType: values.CostType || "",
    address: values.address || [{ addressType: "Home", address1: values.location || "", city: values.location || "", country: context.countryName || "", skills }],
  };
}

export const rdmRecruitmentApi = {
  // Commission per customer / vendor (backend: commercial module).
  async fetchCustomerCommissions(orgId) { return orgId ? normalizeArray(await get(`/customer/commission/${orgId}`)) : []; },
  async fetchPartnerCommissions(orgId) { return orgId ? normalizeArray(await get(`/partner/commission/${orgId}`)) : []; },
  async createCustomerCommission(payload) { return post("/customer/commission", payload); },
  async createPartnerCommission(payload) { return post("/partner/commission", payload); },
  // Attendance registered with the Start/Stop button in the top bar.
  async fetchAttendance(userId) {
    if (!userId) return [];
    const response = await get(`/attendance/${userId}`);
    if (!Array.isArray(response) && ![response?.data, response?.content, response?.items].some(Array.isArray)) {
      throw new Error("De server geeft nog geen aanwezigheidsregistraties terug. Tijdregistratie kan daardoor niet betrouwbaar worden geladen.");
    }
    return normalizeArray(response);
  },
  async saveAttendance(userId, startInd) { return post("/attendance", { userId, startInd }); },
  // Job boards (Monster) and advanced publishing features.
  async fetchJobBoards() { return normalizeArray(await get("/job/board")); },
  async fetchMonsterCredentials(orgId) { return orgId ? get(`/monster/credentials/${orgId}`) : null; },
  async saveMonsterCredentials(payload) { return post("/monster/credentials", payload); },
  async fetchAdvanceFeatures(orgId) { return orgId ? normalizeArray(await get(`/advance/feature/${orgId}`)) : []; },
  async fetchPublishedJobs(orgId) { return orgId ? normalizeArray(await get(`/Job/publish/${orgId}`)) : []; },
  normalizeArray,
  getId,
  getName,
  getEntityId,
  getEntityName,
  extractResponseData,
  extractCreatedId,
  getDocumentDownloadUrl,
  uploadDocumentFile,
  safeRequest,
  safeMasterdataRequest,
  buildSkillPayload,
  buildCandidateSkillPayload,
  buildCandidateActivityPayload,
  buildCustomerNotePayload,
  buildContactNotePayload,
  buildOpportunityNotePayload,
  buildStageUpdatePayload,
  buildStatusPayload,
  buildStageNotePayload,
  buildStageMailPayload,
  buildOnboardingPayload,
  hasRequiredStageIdentity,

  async fetchCustomers(userId) { return userId ? normalizeArray(await get(`/customer/user/${userId}`)).map(normalizeCustomer) : []; },
  async fetchAllCustomers() { return normalizeArray(await get(`/customer/all-customer`)).map(normalizeCustomer); },
  async fetchCustomerById(customerId) { return customerId ? normalizeCustomer(await get(`/customer/${customerId}`)) : null; },
  async createCustomer(data, context) { return post("/customer", buildCustomerPayload(data, context)); },
  async updateCustomer(customerId, data, context) { return put(`/customer/${customerId}`, buildCustomerPayload(data, context)); },
  async fetchCustomerNotes(customerId) { return customerId ? normalizeArray(await get(`/customer/note/${customerId}`)) : []; },
  async addCustomerNote(data, context) { return post("/customer/notes", buildCustomerNotePayload(data, context)); },
  async fetchCustomerContacts(customerId) { return customerId ? normalizeArray(await get(`/customer/contacts/${customerId}`)).map(normalizeContact) : []; },
  async createCustomerContact(data, context) { return withFallback([() => post("/customer/contact", buildContactPayload(data, context)), () => post("/contact", buildContactPayload(data, context))]); },

  async fetchContacts(userId) { return userId ? normalizeArray(await get(`/contact/user/${userId}`)).map(normalizeContact) : []; },
  async fetchAllContacts() { return normalizeArray(await get(`/contact/all-contact`)).map(normalizeContact); },
  async fetchContactById(contactId) { return contactId ? normalizeContact(await get(`/contact/${contactId}`)) : null; },
  async createContact(data, context) { return post("/contact", buildContactPayload(data, context)); },
  async updateContact(contactId, data, context) { return put(`/contact/${contactId}`, buildContactPayload(data, context)); },
  async fetchContactNotes(contactId) { return contactId ? normalizeArray(await get(`/contact/notes/${contactId}`)) : []; },
  async addContactNote(data, context) { return post("/contact/notes", buildContactNotePayload(data, context)); },

  async fetchOpportunities(userId) { return userId ? normalizeArray(await get(`/opportunity/user/${userId}`)).map(normalizeOpportunity) : []; },
  async fetchOpportunityById(opportunityId) { return opportunityId ? normalizeOpportunity(await get(`/opportunity/${opportunityId}`)) : null; },
  async createOpportunity(values, context) { return post("/opportunity", buildOpportunityPayload(values, context)); },
  async updateOpportunity(opportunityId, values, context) { return put(`/opportunity/${opportunityId}`, buildOpportunityPayload(values, context)); },
  async fetchOpportunityNotes(opportunityId) { return opportunityId ? normalizeArray(await get(`/notes/opportunity/${opportunityId}`)) : []; },
  async addOpportunityNote(data, context) { return post("/opportunity/notes", buildOpportunityNotePayload(data, context)); },
  async fetchOpportunityDocuments(opportunityId) { return opportunityId ? normalizeArray(await get(`/opportunity/document/${opportunityId}`)) : []; },

  async fetchRequirementsByOpportunity(opportunityId) { return opportunityId ? normalizeArray(await get(`/link/recruitment/opportunity/${opportunityId}`)).map((item) => normalizeRequirement(item)) : []; },
  async fetchClosedRequirementsByOpportunity(opportunityId) { return opportunityId ? normalizeArray(await get(`/link/recruitment/close/opportunity/${opportunityId}`)).map((item) => normalizeRequirement(item)) : []; },
  async fetchAllRequirements(organizationId, pageNo = 0) { return organizationId ? normalizeArray(await get(`/link/recruitment/all/recruitment/${organizationId}/${pageNo}`)).map((item) => normalizeRequirement(item)) : []; },
  async fetchOpenDashboardRequirements(userId) {
    if (!userId) return [];
    const rows = await withFallback([
      () => get(`/recruit/dashboard/open/${userId}?type=sales`),
      () => get(`/recruit/dashboard/open-recruitment/${userId}`),
    ]);
    return normalizeArray(rows).map((item) => normalizeRequirement(item));
  },
  async fetchJobOrdersByOpportunity(opportunityId) { return opportunityId ? normalizeArray(await get(`/recriutment/jobOrder/${opportunityId}`)) : []; },
  async fetchCustomerRequirements(customerId) { return customerId ? normalizeArray(await get(`/link/recruitment/customer/${customerId}`)).map((item) => normalizeRequirement(item)) : []; },
  async createRequirement(values, context) {
    const result = await post("/link/recruitment/opportunity", buildRequirementPayload(values, context));
    if (asBoolean(result?.jobOrderInd)) throw new Error("Dit Job ID bestaat al. Kies een ander Job ID.");
    if ((typeof result === "string" && result.trim()) || result?.recruitmentId) return result;
    throw new Error("De vacature is niet bevestigd als opgeslagen. Controleer de vacaturelijst voordat je opnieuw opslaat.");
  },
  async updateRequirement(values, context) { return put("/recriutment/update/recruitment", values.recruitmentId || values.requirementId ? values : buildRequirementUpdatePayload({}, values, context)); },
  async closeRequirement(recruitmentId, payload = {}) { return requireVacancyStateConfirmation(await put(`/recruitment/close/${recruitmentId}`, payload), true); },
  async openRequirement(recruitmentId, payload = {}) { return requireVacancyStateConfirmation(await put(`/recruitment/open/${recruitmentId}`, payload), false); },

  async fetchCandidates(userId, pageNo = 0) { return userId ? normalizeArray(await get(`/candidate/user/${userId}/${pageNo}`)).map(normalizeTalent) : []; },
  async fetchAllCandidates(pageNo = 0) { return normalizeArray(await get(`/candidate/all-candidate/${pageNo}`)).map(normalizeTalent); },
  async fetchCandidateById(candidateId) {
    if (!candidateId) return null;
    const record = await get(`/candidate/${candidateId}`);
    if (!record || !record.candidateId || String(record.candidateId) !== String(candidateId)) return null;
    return normalizeTalent(record);
  },
  async createCandidate(values, context) {
    const result = await post("/candidate", buildCandidatePayload(values, context));
    if (asBoolean(result?.candidateInd)) throw new Error("Er bestaat al een talent met dit e-mailadres. Zoek het bestaande profiel in de talentenlijst.");
    if (result?.candidateId) return result;
    throw new Error("De talentopslag is niet bevestigd. Controleer de talentenlijst voordat je opnieuw opslaat.");
  },
  async updateCandidate(candidateId, values, context) {
    const current = await rdmRecruitmentApi.fetchCandidateById(candidateId);
    if (!current) throw new Error('Het bestaande profiel kon niet worden gecontroleerd. Vernieuw de gegevens voordat je opslaat.');
    const payload = buildCandidatePayload(values, context);
    // Suraj replaces the record and loses encrypted email fields when omitted.
    // Keep the address even when the server's duplicate check rejects the update.
    if (!String(payload.emailId || '').trim()) {
      payload.emailId = current.emailId || current.email || '';
    }
    if (!String(payload.emailId).trim()) throw new Error('Vul het e-mailadres van dit talent in voordat je opslaat.');
    const result = await put(`/candidate/${candidateId}`, payload);
    if (asBoolean(result?.candidateInd)) throw new Error('De server weigert dit e-mailadres. Het profiel is niet opgeslagen. Als dit het huidige adres is, moet de beheerder de duplicaatcontrole laten corrigeren.');
    return result;
  },
  async uploadCandidateDocument(data) { return post("/candidate/document", data); },
  async fetchCandidateDocuments(candidateId) { return candidateId ? normalizeArray(await get(`/candidate/document/${candidateId}`)) : []; },
  async deleteCandidateDocument(documentId) { return del(`/candidate/document/${documentId}`); },
  async fetchCandidateNotes(candidateId) { return candidateId ? normalizeArray(await get(`/candidate/notes/${candidateId}`)) : []; },
  async addCandidateNote(data) { return post("/candidate/notes", data); },
  async fetchCandidateEducation(candidateId) { return candidateId ? normalizeArray(await get(`/candidate/education-details/${candidateId}`)) : []; },
  async addCandidateEducation(data) { return post("/candidate/education-details", data); },
  async updateCandidateEducation(data) { return put("/candidate/education-details", data); },
  async deleteCandidateEducation(id) { return del(`/candidate/education-details/${id}`); },
  async fetchCandidateTraining(candidateId) { return candidateId ? normalizeArray(await get(`/candidate/candidate-training/${candidateId}`)) : []; },
  async addCandidateTraining(data) { return post("/candidate/candidate-training", data); },
  async updateCandidateTraining(data) { return put("/candidate/candidate-training", data); },
  async deleteCandidateTraining(id) { return del(`/candidate/candidate-training/${id}`); },
  async fetchCandidateEmployment(candidateId) { return candidateId ? normalizeArray(await get(`/candidate/employment-history/${candidateId}`)) : []; },
  async addCandidateEmployment(data) { return post("/candidate/employment-history", data); },
  async updateCandidateEmployment(data) { return put("/candidate/employment-history", data); },
  async deleteCandidateEmployment(id) { return del(`/candidate/employment-history/${id}`); },
  async fetchCandidateBank(candidateId) { return candidateId ? normalizeArray(await get(`/candidate/bank-details/${candidateId}`)) : []; },
  async addCandidateBank(data) { return post("/candidate/bank-details", data); },
  async updateCandidateBank(data) { return put("/candidate/bank-details", data); },
  async deleteCandidateBank(id) { return del(`/candidate/bank-details/${id}`); },
  async fetchCandidateActivity(candidateId) { return candidateId ? normalizeArray(await get(`/activity/candidate/${candidateId}`)).map(normalizeActivity) : []; },
  async addCandidateActivity(kind, values, context = {}) {
    const normalizedKind = kind === "event" || kind === "call" ? kind : "task";
    const endpoint = normalizedKind === "event" ? "/event" : normalizedKind === "call" ? "/call" : "/task";
    return post(endpoint, buildCandidateActivityPayload(normalizedKind, values, context));
  },

  async fetchRecruitmentCandidates(recruitmentId) { return recruitmentId ? normalizeArray(await get(`/recriutment/candidate/${recruitmentId}`)) : []; },
  async fetchCandidateRecruitments(candidateId) { return candidateId ? normalizeArray(await get(`/candidate/recruitment/${candidateId}`)) : []; },
  async fetchCandidateDossierRecruitments(candidateId) {
    const linked = await this.fetchCandidateRecruitments(candidateId);
    return mapConcurrent(linked, async row => {
      if (!row.recruitmentId) return row;
      try {
        const profiles = await this.fetchRecruitmentCandidates(row.recruitmentId);
        const profile = profiles.find(item => row.profileId
          ? String(item.profileId) === String(row.profileId)
          : String(item.candidateId) === String(candidateId));
        return profile ? { ...row, ...profile } : row;
      } catch { return { ...row, stageLoadError: true }; }
    });
  },
  async submitTalentToVacancy(data) {
    return linkTalentVerified({
      fetchCandidates: (recruitmentId) => this.fetchRecruitmentCandidates(recruitmentId),
      linkCandidates: (payload) => put('/link/recriutment/contcat', payload),
      updateStage: (payload) => this.updateRecruitmentStage(payload),
    }, data);
  },
  async updateRecruitmentStage(data) { return put("/recriutment/update/stage", data); },
  async updateRecruitmentStatus(data) { return saveStageMutationVerified({ write: (payload) => put('/update/recriutment/status', payload), read: (id) => this.fetchRecruitmentCandidates(id) }, data, 'status'); },
  async addStageNote(data) { return post("/note/stage", data); },
  async fetchStageNotes(profileId) { return profileId ? normalizeArray(await get(`/note/${profileId}`)) : []; },
  async sendStageMail(data) { return post("/sendMail/stage", data); },
  async startOnboarding(data) { return saveStageMutationVerified({ write: (payload) => put('/recruitment/candidate/onboarding', payload), read: (id) => this.fetchRecruitmentCandidates(id) }, data, 'onboarding'); },
  async markStarted() { throw new Error("Started-status heeft geen bevestigd apart RDM-endpoint. Gebruik onboarding of statuswijziging totdat backendflow bevestigd is."); },

  async fetchWorkflows(organizationId, { publishedOnly = false } = {}) {
    if (!organizationId) return [];
    const path = publishedOnly ? `/admin/process/${organizationId}` : `/admin/setting/process/${organizationId}`;
    return normalizeArray(await get(path)).map(normalizeWorkflow);
  },
  async fetchWorkflowStages(processId) { return processId ? normalizeArray(await get(`/recruitment/process/${processId}`)).map(normalizeStage) : []; },
  async fetchAllWorkflowStages() { return normalizeArray(await get("/all/process")).map(normalizeStage); },
  async createWorkflow(data, organizationId) { return post("/recruitment/process", { recruitmentProcessName: data.recruitmentProcessName || data.name, organizationId }); },
  async updateWorkflowName(data) { return put("/employee/recruitment-details", data); },
  async toggleWorkflowPublish(data) { return put("/recruitment/process/unpublish", data); },
  async createWorkflowStage(data) { return post("/recruitment/process/stage", data); },
  async updateWorkflowStage(data) { return put("/employee/recriutment-stage", data); },
  async toggleStagePublish(data) { return put("/recruitment/stages/unpublish", data); },

  async fetchDepartments() { return normalizeArray(await get("/department")); },
  async fetchSectors() { return normalizeArray(await get('/sector')); },
  async fetchRoles(organizationId) { return organizationId ? normalizeArray(await get(`/roleType/${organizationId}`)) : []; },
  async fetchTalentRoles(organizationId) { return organizationId ? withFallback([() => get(`/roleTypeExternal/${organizationId}`).then(normalizeArray), () => get(`/roleType/${organizationId}`).then(normalizeArray)], []) : []; },
  async fetchDesignations() { return normalizeArray(await get("/designation")); },
  async fetchSkills(organizationId) {
    return withFallback([
      () => organizationId ? get(`/candidate/defination/${organizationId}`).then((rows) => normalizeArray(rows).map(normalizeSkill)) : Promise.resolve([]),
      () => get("/candidate/skillSet").then((rows) => normalizeArray(rows).map(normalizeSkill)),
    ]);
  },
  async createSkill(data, context = {}) { return post("/candidate/defination", buildSkillPayload(data, context)); },
  async updateSkill(data) { return put("/candidate/definations", { definationId: data.definationId || data.id, name: data.name || data.skillName || data.definationName, editInd: "true" }); },
  async searchSkills(name) { return name ? normalizeArray(await get(`/candidate/defination/search/${encodeURIComponent(name)}`)).map(normalizeSkill) : []; },
  async fetchSkillCount(organizationId) { return organizationId ? get(`/candidate/defination/count/${organizationId}`) : 0; },
  async fetchCandidateSkills(candidateId) { return candidateId ? normalizeArray(await get(`/candidate/skill-set/${candidateId}`)).map(normalizeSkill) : []; },
  async addCandidateSkill(data, context = {}) { return post("/candidate/skillSet", buildCandidateSkillPayload(data, context)); },
  async updateCandidateSkill(skillSetDetailsId, data, context = {}) { return put(`/candidate/skill/${skillSetDetailsId}`, buildCandidateSkillPayload(data, context)); },
  async deleteCandidateSkill(skillSetDetailsId) { return del(`/candidate/skilsset/${skillSetDetailsId}`); },
  async fetchCurrencies() { return normalizeArray(await get("/currencies")); },
  async fetchRecruiters() { return normalizeArray(await get("/employee/all-recruiter")); },
  async fetchSalesUsers() { return normalizeArray(await get("/employee/all-sales-management")); },
  async fetchPartners(userId, pageNo = 0) { return userId ? normalizeArray(await get(`/partner/user/${userId}/${pageNo}`)).map(normalizePartner) : []; },
  async fetchPartnerById(partnerId) { return partnerId ? normalizePartner(await get(`/partner/${partnerId}`)) : null; },
  async createPartner(data, context) { return post("/partner", buildPartnerPayload(data, context)); },
  async updatePartner(partnerId, data, context) { return put(`/partner/${partnerId}`, buildPartnerPayload(data, context)); },
  async deletePartner(partnerId, context = {}) { return put(`/partner/delete/${partnerId}`, { deleteInd: true, liveInd: false, userId: context.userId }); },
  async fetchPartnerContacts(partnerId) { return partnerId ? normalizeArray(await get(`/partner/contact/${partnerId}`)).map(normalizePartnerContact) : []; },
  async createPartnerContact(data, context) { return post("/partner/contact", buildPartnerContactPayload(data, context)); },
  async updatePartnerContact(contactId, data, context) { return put(`/partner/contact/${contactId}`, buildPartnerContactPayload(data, context)); },
  async fetchPartnerNotes(partnerId) { return partnerId ? normalizeArray(await get(`/partner/note/${partnerId}`)) : []; },
  async addPartnerNote(data) { return post("/partner/notes", data); },
  async fetchPartnerDocuments(partnerId) { return partnerId ? normalizeArray(await get(`/partner/document/${partnerId}`)) : []; },
  async addPartnerDocument(data) { return post("/partner/document", data); },
  async deletePartnerDocument(documentId) { return del(`/partner/document/${documentId}`); },
  async fetchPartnerOpportunities(partnerId) {
    return partnerId
      ? withFallback([
          () => get(`/partner/opportunity/${partnerId}`),
          () => get(`/partner/oppotunity/${partnerId}`),
        ], []).then((rows) => normalizeArray(rows).map(normalizeOpportunity))
      : [];
  },
  async fetchPartnerSkills(partnerId) { return partnerId ? normalizeArray(await get(`/partner/skill-set/${partnerId}`)) : []; },
  async addPartnerSkill(data, context) { return post("/partner/skillSet", buildPartnerSkillPayload(data, context)); },
  async deletePartnerSkill(skillSetDetailsId) { return del(`/partner/skilsset/${skillSetDetailsId}`); },
  async fetchDocumentTypes() { return normalizeArray(await get("/document")); },
  async createDocumentType(data) { return post("/document", data); },
  async updateDocumentType(data) { return put("/document", { ...data, editInd: "true" }); },
  async fetchEducationTypes() { return normalizeArray(await get("/educationType")); },
  async fetchTaskTypes() { return normalizeArray(await get("/taskType")); },
  async fetchEventTypes() { return normalizeArray(await get("/eventType")); },
  async createEducationType(data) { return post("/educationType", data); },
  async updateEducationType(data) { return put("/educationType/update", { ...data, editInd: "true" }); },
  async createDepartment(data, context = {}) { return post("/department", { ...data, userId: context.userId, organizationId: context.organizationId }); },
  async updateDepartment(data) { return put("/department", { ...data, editInd: "true" }); },
  async createRole(data, context = {}) { return post("/roleType", { ...data, userId: context.userId, organizationId: context.organizationId, editInd: data.editInd || false }); },
  async updateRole(data) { return put("/roleType", { ...data, editInd: "true" }); },
  async deleteRole(roleTypeId) { return del(`/roleType/${roleTypeId}`); },

  async fetchWorkspaceData({ userId, organizationId, includeSubmissions = false }) {
    const warnings = [];
    const optional = async (label, call) => {
      try { return await call(); }
      catch (error) {
        if (error?.response?.status === 401) throw error;
        warnings.push(`${label} kon niet worden geladen.`);
        return [];
      }
    };
    const [customers, contacts, opportunities, candidates, workflows, stages, partners, allRequirements,
      departments, roles, skills, currencies, recruiters, salesUsers, documentTypes, educationTypes, taskTypes, eventTypes, designations, sectors] = await Promise.all([
      this.fetchCustomers(userId), this.fetchContacts(userId), this.fetchOpportunities(userId),
      collectPages((page) => this.fetchCandidates(userId, page), { identity: (row) => row.candidateId }),
      this.fetchWorkflows(organizationId), this.fetchAllWorkflowStages(),
      collectPages((page) => this.fetchPartners(userId, page), { identity: (row) => row.partnerId }),
      collectPages((page) => this.fetchAllRequirements(organizationId, page), { identity: (row) => row.recruitmentId }),
      optional("Afdelingen", () => this.fetchDepartments()), optional("Functies", () => this.fetchRoles(organizationId)),
      optional("Vaardigheden", () => this.fetchSkills(organizationId)), optional("Valuta", () => this.fetchCurrencies()),
      optional("Recruiters", () => this.fetchRecruiters()), optional("Accountmanagers", () => this.fetchSalesUsers()),
      optional("Documenttypen", () => this.fetchDocumentTypes()), optional("Opleidingstypen", () => this.fetchEducationTypes()),
      optional("Taaktypen", () => this.fetchTaskTypes()), optional("Afspraaktypen", () => this.fetchEventTypes()),
      optional("Functies voor werkervaring", () => this.fetchDesignations()),
      optional('Sectoren', () => this.fetchSectors()),
    ]);
    const opportunityLookup = Object.fromEntries(opportunities.map((row) => [String(row.opportunityId), row]));
    const workflowLookup = Object.fromEntries(workflows.map((row) => [String(row.recruitmentProcessId), row]));
    let requirements = allRequirements;
    if (!requirements.length) {
      requirements = (await mapConcurrent(opportunities, (row) => this.fetchRequirementsByOpportunity(row.opportunityId))).flat();
      if (!requirements.length) requirements = await this.fetchOpenDashboardRequirements(userId);
    }
    requirements = requirements.map((row) => {
      const vacancy = normalizeRequirement(row, opportunityLookup[String(row.opportunityId)]);
      return { ...vacancy, workflowName: vacancy.workflowName || workflowLookup[String(vacancy.workflowId)]?.name };
    });
    if (includeSubmissions) {
      const talentLookup = Object.fromEntries(candidates.map((row) => [row.candidateId, row]));
      requirements = await mapConcurrent(requirements, async (vacancy) => {
        const rows = await this.fetchRecruitmentCandidates(vacancy.recruitmentId);
        const submissions = rows.map((row) => normalizeSubmission({ ...row,
          stageName: row.stageName || stages.find((stage) => String(stage.stageId) === String(row.stageId))?.name,
        }, vacancy, talentLookup));
        return { ...vacancy, submissions };
      });
    }
    return { customers, contacts, opportunities, candidates, workflows,
      publishedWorkflows: workflows.filter((row) => row.publishInd), stages, requirements,
      departments, sectors, roles, talentRoles: roles, designations, skills, currencies, recruiters,
      salesUsers, partners, documentTypes, educationTypes, taskTypes, eventTypes, warnings };
  },
};

export default rdmRecruitmentApi;

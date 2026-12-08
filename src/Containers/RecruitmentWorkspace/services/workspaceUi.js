import { buildOptions, getEntityId, getEntityName, normalizeArray, normalizeStage } from "./rdmRecruitmentApi";

export const optionValue = (value) => (value === undefined || value === null ? undefined : value);

export const toSelectOptions = (items, idKeys, labelGetter) => buildOptions(items, idKeys, labelGetter);

export const skillOptions = (skills) =>
  normalizeArray(skills).map((skill) => {
    const value = getEntityId(skill, ["definationId", "skillId", "id"]) || skill.skillName || skill.name || skill;
    return { value, label: skill.skillName || skill.definationName || skill.name || String(value), item: skill };
  }).filter((option) => option.value);

export const workflowOptions = (workflows) => toSelectOptions(workflows, ["recruitmentProcessId", "processId", "id"], (item) => item.recruitmentProcessName || item.name || item.processName || "Workflow");
export const departmentOptions = (departments) => toSelectOptions(departments, ["departmentId", "id"], (item) => item.departmentName || item.name || "Afdeling");
export const roleOptions = (roles) => toSelectOptions(roles, ["roleTypeId", "designationTypeId", "id"], (item) => item.roleType || item.designationType || item.name || "Rol");
export const customerOptions = (customers) => toSelectOptions(customers, ["customerId", "id"], (item) => item.name || item.customerName || item.companyName || "Klant");
export const contactOptions = (contacts) => toSelectOptions(contacts, ["contactId", "id"], (item) => item.fullName || [item.firstName, item.middleName, item.lastName].filter(Boolean).join(" ") || item.emailId || item.email || "Contact");
export const opportunityOptions = (opportunities) => toSelectOptions(opportunities, ["opportunityId", "id"], (item) => item.opportunityName || item.name || "Opportunity");
export const recruiterOptions = (recruiters) => toSelectOptions(recruiters, ["employeeId", "userId", "id"], (item) => item.fullName || item.employeeName || item.emailId || "Recruiter");
export const partnerOptions = (partners) => toSelectOptions(partners, ["partnerId", "vendorId", "id"], (item) => item.partnerName || item.vendorName || item.name || "Vendor");
export const candidateOptions = (candidates) => toSelectOptions(candidates, ["candidateId", "id"], (item) => item.fullName || [item.firstName, item.lastName].filter(Boolean).join(" ") || item.emailId || "Talent");

export const stagesForWorkflow = (stages, workflowId) =>
  normalizeArray(stages)
    .map(normalizeStage)
    .filter((stage) => String(stage.recruitmentProcessId || "") === String(workflowId || ""))
    .sort((a, b) => (a.sequence || a.probability || 0) - (b.sequence || b.probability || 0));

export const findById = (items, id, keys) => normalizeArray(items).find((item) => String(getEntityId(item, keys)) === String(id));

export const emptyText = (label = "Geen data gevonden") => label;


export const getDisplayName = getEntityName;

// Dutch display labels for fixed backend enum values (the value itself is sent to RDM).
export const ENUM_LABELS = {
  Permanent: "Vast",
  Contractor: "Contract",
  Remote: "Op afstand",
  Hybrid: "Hybride",
  Office: "Op kantoor",
  White: "White collar",
  Blue: "Blue collar",
};
export const enumOptions = (values, t = (text) => text) => values.map((value) => ({ value, label: t(ENUM_LABELS[value] || value) }));

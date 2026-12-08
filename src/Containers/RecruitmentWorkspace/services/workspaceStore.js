// Deprecated compatibility module.
// Recruitment 2.0 no longer uses localStorage/mockdata as primary storage.
// Use rdmRecruitmentApi.js + useRecruitmentWorkspaceData.js for live RDM backend data.

export function getWorkspaceState() {
  return {
    customers: [],
    contacts: [],
    opportunities: [],
    vacancies: [],
    talents: [],
    pipelines: [],
  };
}

export function saveWorkspaceState(nextState) {
  return nextState;
}

export function resetWorkspaceState() {
  return getWorkspaceState();
}

export function getCustomerName() { return "-"; }
export function getContactName() { return "-"; }
export function getOpportunityName() { return "-"; }
export function getPipeline() { return null; }
export function getTalent() { return null; }

export function createCustomerWithContact() {
  throw new Error("Recruitment 2.0 gebruikt nu rdmRecruitmentApi.createCustomer/createCustomerContact.");
}

export function createTalent() {
  throw new Error("Recruitment 2.0 gebruikt nu rdmRecruitmentApi.createCandidate.");
}

export function createOpportunityAndVacancies() {
  throw new Error("Recruitment 2.0 gebruikt nu rdmRecruitmentApi.createOpportunity/createRequirement.");
}

export function submitTalentToVacancy() {
  throw new Error("Recruitment 2.0 gebruikt nu rdmRecruitmentApi.submitTalentToVacancy.");
}

export function moveTalentStage() {
  throw new Error("Recruitment 2.0 gebruikt nu rdmRecruitmentApi.updateRecruitmentStage.");
}

export function savePipeline() {
  throw new Error("Recruitment 2.0 gebruikt nu echte RecruitPro workflow endpoints.");
}

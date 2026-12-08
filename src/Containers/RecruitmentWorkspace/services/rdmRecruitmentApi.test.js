import { afterEach, describe, expect, it, vi } from "vitest";
import {
  buildContactPayload,
  buildRequirementPayload,
  normalizeArray,
  normalizeRequirement,
  normalizeSubmission,
  rdmRecruitmentApi,
  normalizeActivity,
  buildCandidateActivityPayload,
  formatApiError,
} from "./rdmRecruitmentApi";

describe("Recruitment 2.0 API normalisatie", () => {
  it('bewaart de ingevulde locatie wanneer het aparte plaatsveld leeg is', () => {
    expect(buildRequirementPayload({ location: 'Utrecht', city: '', address1: '' }).address[0].city).toBe('Utrecht');
    expect(buildRequirementPayload({ location: '', city: '', address: [{ city: 'Oud' }] }).address[0].city).toBe('');
  });
  afterEach(() => vi.restoreAllMocks());
  it('reads the stage for the exact linked profile without borrowing another candidate stage', async () => {
    vi.spyOn(rdmRecruitmentApi, 'fetchCandidateRecruitments').mockResolvedValue([{ recruitmentId: 'R-1', profileId: 'P-1' }]);
    vi.spyOn(rdmRecruitmentApi, 'fetchRecruitmentCandidates').mockResolvedValue([{profileId: 'OTHER', candidateId: 'C-2', stageName: 'Selected'}, {profileId: 'P-1', candidateId: 'C-1', stageName: 'Interview'}]);
    expect(await rdmRecruitmentApi.fetchCandidateDossierRecruitments('C-1')).toEqual([{recruitmentId: 'R-1', profileId: 'P-1', candidateId: 'C-1', stageName: 'Interview'}]);
  });
  it('preserves the linked vacancy and marks unavailable stages on a read failure', async () => {
    vi.spyOn(rdmRecruitmentApi, 'fetchCandidateRecruitments').mockResolvedValue([{ recruitmentId: 'R-1', profileId: 'P-1' }]);
    vi.spyOn(rdmRecruitmentApi, 'fetchRecruitmentCandidates').mockRejectedValue(new Error('offline'));
    expect(await rdmRecruitmentApi.fetchCandidateDossierRecruitments('C-1')).toEqual([{recruitmentId: 'R-1', profileId: 'P-1', stageLoadError: true}]);
  });
  it.each(['', '   '])('keeps errors visible when the server returns an empty response', data => {
    expect(formatApiError({ response: { data } }, 'Opslaan mislukt.')).toBe('Opslaan mislukt.');
  });
  it('reads the original candidate activity topic and activity fields', () => {
    expect(normalizeActivity({activity: 'Task', topic: 'Testopvolging', status: 'To Start'})).toMatchObject({activityType: 'Task', title: 'Testopvolging', status: 'To Start'});
  });
  it('sends the task description under the field consumed by the original backend', () => {
    expect(buildCandidateActivityPayload('task', {title: 'Testopvolging', description: 'Fictieve omschrijving'}, {candidateId: 'C-1', userId: 'U-1'})).toMatchObject({taskName: 'Testopvolging', taskDescription: 'Fictieve omschrijving', candidateId: 'C-1'});
  });

  it("gebruikt een profiel-ID nooit als kandidaat-ID", () => {
    const orphan = normalizeSubmission({ profileId: "PROFILE-1", stageName: "Selected" }, { recruitmentId: "REQ-1" }, {});
    expect(orphan.profileId).toBe("PROFILE-1");
    expect(orphan.candidateId).toBeUndefined();
    const linked = normalizeSubmission({ profileId: "PROFILE-1", candidateId: "CANDIDATE-1" }, { recruitmentId: "REQ-1" }, {});
    expect(linked.candidateId).toBe("CANDIDATE-1");
  });

  it("normaliseert de gangbare backend-wrappers naar een lijst", () => {
    expect(normalizeArray({ data: [{ id: 1 }] })).toEqual([{ id: 1 }]);
    expect(normalizeArray({ content: [{ id: 2 }] })).toEqual([{ id: 2 }]);
    expect(normalizeArray(undefined)).toEqual([]);
  });

  it("behoudt de recruitmentidentiteit en het aantal posities", () => {
    expect(normalizeRequirement({
      recruitmentId: "REQ-ID",
      requirementName: "STW-QA Developer",
      jobOrder: "REQ-002",
      number: "6",
      recruitmentProcessId: "FLOW-1",
    })).toMatchObject({
      id: "REQ-ID",
      recruitmentId: "REQ-ID",
      title: "STW-QA Developer",
      positions: 6,
      workflowId: "FLOW-1",
    });
  });

  it("bouwt een klantcontact zonder verzonnen opportunitykoppeling", () => {
    const payload = buildContactPayload({
      firstName: "STW-QA",
      lastName: "Contact",
      customerId: "CUSTOMER-1",
    }, { userId: "USER-1", countryName: "Nederland" });

    expect(payload.customerId).toBe("CUSTOMER-1");
    expect(payload.opportunityId).toBeUndefined();
    expect(payload.address).toHaveLength(1);
  });

  it("valt voor open vacatures terug op dezelfde bron als het dashboard", async () => {
    const arrayMethods = [
      "fetchCustomers", "fetchContacts", "fetchOpportunities", "fetchCandidates",
      "fetchWorkflows", "fetchAllWorkflowStages", "fetchDepartments", "fetchRoles",
      "fetchSkills", "fetchCurrencies", "fetchRecruiters", "fetchSalesUsers",
      "fetchPartners", "fetchDocumentTypes", "fetchEducationTypes", "fetchTaskTypes",
      "fetchEventTypes", "fetchAllRequirements", "fetchDesignations", "fetchSectors",
    ];
    arrayMethods.forEach((method) => vi.spyOn(rdmRecruitmentApi, method).mockResolvedValue([]));
    rdmRecruitmentApi.fetchRoles.mockResolvedValue([{ roleTypeId: 'ROLE-1', roleType: 'Talentrol' }]);
    rdmRecruitmentApi.fetchDesignations.mockResolvedValue([{ designationTypeId: 'DESIGNATION-1', designationType: 'Werkfunctie' }]);
    vi.spyOn(rdmRecruitmentApi, "fetchOpenDashboardRequirements").mockResolvedValue([
      { recruitmentId: "REQ-1", requirementName: "Developer", number: 6 },
      { recruitmentId: "REQ-2", requirementName: "Consultant", number: 2 },
    ]);

    const result = await rdmRecruitmentApi.fetchWorkspaceData({ userId: "USER-1", organizationId: "ORG-1" });

    expect(result.requirements).toHaveLength(2);
    expect(result.requirements.reduce((sum, item) => sum + item.positions, 0)).toBe(8);
    expect(rdmRecruitmentApi.fetchOpenDashboardRequirements).toHaveBeenCalledWith("USER-1");
    expect(result.designations).toEqual([{ designationTypeId: 'DESIGNATION-1', designationType: 'Werkfunctie' }]);
    expect(result.roles).toEqual([{ roleTypeId: 'ROLE-1', roleType: 'Talentrol' }]);
  });

  it("verbreedt een lege gebruikerspool niet naar alle kandidaten", async () => {
    const methods = [
      "fetchCustomers", "fetchContacts", "fetchOpportunities", "fetchCandidates",
      "fetchWorkflows", "fetchAllWorkflowStages", "fetchDepartments", "fetchRoles",
      "fetchSkills", "fetchCurrencies", "fetchRecruiters", "fetchSalesUsers",
      "fetchPartners", "fetchDocumentTypes", "fetchEducationTypes", "fetchTaskTypes",
      "fetchEventTypes", "fetchAllRequirements", "fetchOpenDashboardRequirements", "fetchDesignations", "fetchSectors",
    ];
    methods.forEach((method) => vi.spyOn(rdmRecruitmentApi, method).mockResolvedValue([]));
    vi.spyOn(rdmRecruitmentApi, "fetchAllCandidates").mockResolvedValue([
      { candidateId: "CANDIDATE-1", fullName: "STW-QA Pipeline" },
    ]);

    const result = await rdmRecruitmentApi.fetchWorkspaceData({ userId: "USER-1", organizationId: "ORG-1" });

    expect(result.candidates).toHaveLength(0);
    expect(rdmRecruitmentApi.fetchAllCandidates).not.toHaveBeenCalled();
  });
});

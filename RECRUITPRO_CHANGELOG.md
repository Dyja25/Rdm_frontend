# RecruitPro / Recruitment 2.0 changelog

## Aangepast

- Recruitment 2.0 gebruikt nu een centrale live API-service: `rdmRecruitmentApi.js`.
- LocalStorage/mockdata is uit de primaire datastroom gehaald.
- Nieuwe route toegevoegd: `/recruitment-workspace/workflows`.
- Bestaande `/recruitment-workspace/pipeline` blijft bestaan; `/workflow-board` is toegevoegd als professionele naam.
- Workflowbeheer toegevoegd met echte RecruitPro endpoints:
  - workflow ophalen;
  - workflow aanmaken;
  - workflow publish/unpublish;
  - stages ophalen;
  - stages aanmaken;
  - stages wijzigen;
  - stages publish/unpublish.
- Nieuwe vacatureflow gebruikt gepubliceerde RDM Workflows en stuurt `recruitmentProcessId` mee in de bestaande Requirement payload.
- Vacaturedetail ondersteunt talent voorstellen, stage wijzigen, status/notitie en onboarding via bestaande endpoints.
- Workflow Board toont kandidaten per echte workflow stage en gebruikt backend-update voor stagewijzigingen.
- Settings is heringericht in overzichtssecties met veilige links naar oude RDM masterdata-schermen.

## Bewust niet gedaan

- Geen drag/drop stagewijziging zolang de backendrespons niet volledig gevalideerd is.
- Geen nep-onboarding checklist persistentie.
- Geen CRUD voor masterdata zoals skills/departments/roles binnen Recruitment 2.0 wanneer oude RDM dit al beheert.

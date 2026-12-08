# RecruitPro full parity matrix — update Settings/masterdata sprint

| Onderdeel | Oude RDM functionaliteit | Endpoint/action/payload | Recruitment 2.0 huidig | Mist nog | Actie | Prioriteit |
| --------- | ------------------------ | ----------------------- | ---------------------- | -------- | ----- | ---------- |
| Workflow lijst ophalen | RDM RecruitPro list | `GET /admin/setting/process/{organizationId}` | Aanwezig | Geen | Testen | Hoog |
| Workflow aanmaken | Process create | `POST /recruitment/process` | Aanwezig | Geen | Testen | Hoog |
| Workflow edit/update | Naam/status wijzigen | `PUT /employee/recruitment-details` waar beschikbaar | Beperkt aanwezig | Naam-update endpoint lokaal bevestigen | Testen | Middel |
| Workflow publish/unpublish | Publish toggle | `PUT /recruitment/process/unpublish` | Aanwezig | Geen | Testen | Hoog |
| Stage lijst ophalen | Stages per process | `GET /recruitment/process/{processId}` en `/all/process` | Aanwezig | Geen | Testen | Hoog |
| Stage aanmaken | Stage create | `POST /recruitment/process/stage` | Aanwezig | Geen | Testen | Hoog |
| Stage wijzigen | Stage update | `PUT /employee/recriutment-stage` | Aanwezig | Volgorde/weightage valideren | Testen | Hoog |
| Stage publish/unpublish | Stage toggle | `PUT /recruitment/stages/unpublish` | Aanwezig | Geen | Testen | Hoog |
| Workflow koppelen aan vacature | Requirement field | `recruitmentProcessId` in requirement payload | Aanwezig | Oude RDM zichtbaarheidscheck | Testen | Hoog |
| Talent voorstellen | Link candidate-profile-recruitment | `POST /link/profile/recruit` | Aanwezig | Exacte profile-id response valideren | Testen | Hoog |
| Stage note | Note per profile/stage | `POST /note/stage` | Aanwezig | Payload valideren | Testen | Hoog |
| Stage mail | Mail per stage | `POST /sendMail/stage` | Aanwezig | Template/payload bevestigen | Testen | Hoog |
| Onboarding | Start onboarding | `PUT /recruitment/candidate/onboarding` | Aanwezig | Checklistmodel ontbreekt | Documenteren | Middel |
| Started-status | Status update | `PUT /update/recriutment/status` | Aanwezig als statusflow | Exacte flag bevestigen | Testen | Middel |

## Sprint update - Stage acties hardening

| Onderdeel | Oude RDM functionaliteit | Recruitment 2.0 status | Actie |
|---|---|---|---|
| Stage note | `POST /note/stage` met `stageId`, `reviewer`, `score`, `userId`, `note`, `profileId` | Actief, oude payloadvorm gebruikt | Test in oude RecruitPro notes |
| Stage mail | `POST /sendMail/stage` template-gedreven op basis van IDs | Actief, geen eigen document/mailflow | Alleen op testrecord valideren |
| Onboarding | `PUT /recruitment/candidate/onboarding` met `onboardDate`, `onboardInd`, `profileId` | Actief na approve/selectie | Test onboardDate en onboardInd |
| Started-status | Geen apart bevestigd endpoint gevonden | Disabled in Recruitment 2.0 | Backendflow bevestigen voordat mutatie wordt toegevoegd |
| Safety | Oude RDM gebruikt profile/recruitment IDs | Mutaties geblokkeerd als IDs ontbreken | Voorkomt foutieve backend updates |


## Update sprint: Requirement workflow safety

| Onderdeel | Oude RDM functionaliteit | Recruitment 2.0 update | Status | Prioriteit |
|---|---|---|---|---|
| Workflow gekoppeld aan vacature | Oude Requirement houdt `recruitmentProcessId` vast | Edit behoudt workflow en blokkeert wijziging zodra er profiles zijn | Veiliger overgenomen | Hoog |
| Talent profiles behouden | Oude RDM voorkomt impliciete workflow-migratie in edit | Recruitment 2.0 voert geen lokale/optimistische workflowmigratie uit | Overgenomen | Hoog |
| Requirement velden voor RecruitPro | Requirement payload bevat `recruitmentProcessId`, `recruitmentId`, `opportunityId`, vendor/recruiters en address | Payload builder uitgebreid | Grotendeels overgenomen | Hoog |


## Update - geen RecruitPro endpointwijzigingen

Deze sprint wijzigde geen stage/CV/RecruitPro-mutaties. Alleen customer/opportunity notes zijn toegevoegd via bestaande RDM notes endpoints.

## Sprint update - Workflow dashboard samenvatting

| Onderdeel | Oude RDM functionaliteit | Endpoint/action/payload | Recruitment 2.0 huidig | Mist nog | Actie | Prioriteit |
| --------- | ------------------------ | ----------------------- | ---------------------- | -------- | ----- | ---------- |
| Workflow dashboard samenvatting | Recruiter ziet pipeline/statussen via RecruitPro/Requirement data | Afgeleid uit recruitment profiles/submissions en stage/status velden | Dashboard toont Submitted, Interview, Selected en Onboarding tellingen plus actiecentrum | Exacte statusnamen kunnen per backendbranch verschillen | Lokaal statuslabels vergelijken met oude RecruitPro en mapping uitbreiden indien nodig | Middel |

## Update - Activity / opvolging

| Onderdeel | Oude RDM functionaliteit | Endpoint/action/payload | Recruitment 2.0 huidig | Mist nog | Actie | Prioriteit |
| --------- | ------------------------ | ----------------------- | ---------------------- | -------- | ----- | ---------- |
| Candidate opvolgactiviteiten | Taken/events/calls op kandidaatniveau | `GET /activity/candidate/{candidateId}`, `POST /task`, `POST /event`, `POST /call` | Toegevoegd aan Talent detail | Edit/delete activity | Oude mutatiepayloads bevestigen | Middel |

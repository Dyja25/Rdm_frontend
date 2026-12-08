# RecruitPro / Workflow parity matrix

| Onderdeel | Oude RDM functionaliteit | Endpoint/action/payload | Recruitment 2.0 huidig | Mist nog | Actie |
| --------- | ------------------------ | ----------------------- | ---------------------- | -------- | ----- |
| Workflow lijst ophalen | RecruitPro/Workflow lijst | `GET /admin/setting/process/{organizationId}`, fallback published `GET /admin/process/{organizationId}` | Workflows en Settings tonen echte workflows | Geen | Geïntegreerd |
| Workflow aanmaken | Nieuwe recruitment process | `POST /recruitment/process` met `recruitmentProcessName`, `organizationId` | Workflows pagina kan aanmaken | Geen stage wizard in één stap | Stage toevoegen apart houden |
| Workflow edit/update | Processnaam aanpassen | `PUT /employee/recruitment-details` | API-functie aanwezig | UI editnaam beperkt | Gefaseerd verbeteren na lokale payloadvalidatie |
| Workflow publish/unpublish | Process activeren/deactiveren | `PUT /recruitment/process/unpublish` | Knop aanwezig | Exacte `publishInd` response testen | Backend leidend |
| Stage lijst ophalen | Stages per process | `GET /recruitment/process/{processId}`, `GET /all/process` | Stages worden geladen en gegroepeerd | Geen | Geïntegreerd |
| Stage aanmaken | Nieuwe stage in process | `POST /recruitment/process/stage` | Workflows pagina kan stages toevoegen | Geen | Geïntegreerd |
| Stage volgorde | Weightage/probability/order | Oude RDM gebruikt o.a. `probability`/stage sequence | Volgorde via `probability` veld | Drag/drop niet gedaan | Betrouwbaar formulier houden |
| Stage publish/unpublish | Stage deactiveren/publiceren | `PUT /recruitment/stages/unpublish` | Knop aanwezig | Exacte response lokaal testen | Backend leidend |
| Workflow koppelen aan vacature | Requirement krijgt process ID | `POST /link/recruitment/opportunity` met `recruitmentProcessId` | Nieuwe vacature stuurt workflow mee | Oude UI-validatie lokaal controleren | Geïntegreerd |
| Talent voorstellen | Candidate op requirement indienen | `POST /link/profile/recruit` | Vacaturedetail gebruikt echte endpoint | Exacte dubbele profiel-flow lokaal bevestigen | Geen localStorage-koppeling |
| Recruitment profile aanmaken/koppelen | Profiel/recruitment link | `POST /link/profile/recruit` | Wordt gebruikt als koppelactie | Onbekend of backend intern profile aanmaakt | Documenteren/testen |
| Stage wijzigen | Kandidaat naar andere stage | `PUT /recriutment/update/stage` | Board/detail gebruiken backend-update | Payloadvarianten lokaal controleren | Geen optimistische update |
| Status wijzigen | Recruitment status aanpassen | `PUT /update/recriutment/status` | Stageactie modal aanwezig | Statusenum backendmatig controleren | Knop via backend only |
| Stage note toevoegen | Stage note | `POST /note/stage` | Stageactie modal aanwezig | Historie tonen ontbreekt | Oude RDM fallback voor historie |
| Stage mail sturen | Mail per stage | `POST /sendMail/stage` | Board mailmodal aanwezig | Templates/ontvangers niet volledig | Alleen eenvoudige bestaande endpoint-aanroep |
| Onboarding starten | Candidate onboarding | `PUT /recruitment/candidate/onboarding` | Knop aanwezig in detail | Checklist-items ontbreken | Niet nep opslaan |
| Started-status | Eindfase/status | Stage/status endpoints | Started als statusoptie | Exacte backendwaarde testen | Via bestaande endpoints |
| Kanban/Workflow board | Kandidaat per stage | `GET /recriutment/candidate/{recruitmentId}` | Board op echte data | Drag/drop niet gedaan | Dropdownstage update |
| Filters | Filter op vacature/workflow/recruiter/klant | Echte loaded data | Board ondersteunt filters | Recruiterfilter afhankelijk van vacancydata | Null-safe laten werken |
| Candidate detail openen | Candidate detail module | `/candidate/{candidateId}` | Talentdetail + oude RDM link | Volledige tabs oude RDM | Bewust fallback |

# Recruitment 2.0 Full Parity Matrix

| Module | Oude RDM functionaliteit | Endpoint/action/payload | Recruitment 2.0 huidig | Mist nog | Actie | Prioriteit |
| ------ | ------------------------ | ----------------------- | ---------------------- | -------- | ----- | ---------- |
| Customer | Lijst, create, detail, edit, contacten | `/customer`, `/customer/user/{userId}`, `/customer/contacts/{customerId}` | Basis + detail/edit aanwezig | Edgecases per klantstatus/billing lokaal valideren | Backendtest | Middel |
| Contact | Create/update en koppeling aan customer | `/customer/contact`, `/contact`, `/contact/{contactId}` | Contacten beheren onder klant | Contact-delete alleen als veilig bevestigd | Later | Middel |
| Opportunity | Lijst, create, detail, edit | `/opportunity`, `/opportunity/user/{userId}`, `/opportunity/{id}` | Basis + detail/edit aanwezig | Opportunity status-flow indien aanwezig | Inspecteren/testen | Middel |
| Requirement/Vacature | Create, detail, edit, close | `/link/recruitment/opportunity`, `/recriutment/update/recruitment`, `/recruitment/close/{id}` | Aanmaken/detail/edit/close aanwezig | Reopen endpoint per backendbranch bevestigen | Testen | Hoog |
| Candidate/Talent | Lijst, create, detail, edit | `/candidate`, `/candidate/user/{userId}/{page}`, `/candidate/{id}` | Basis + detail/edit aanwezig | Volledige edgecases per oud formulier | Testen | Hoog |
| Candidate skills | Kandidaat-specifieke skills | `/candidate/skill-set/{id}`, `/candidate/skillSet`, `/candidate/skilsset/{id}` | Toegevoegd in Talent detail | Alleen globale delete ontbreekt bewust | Klaar voor test | Hoog |
| Globale skills | Library skills beheren | `/candidate/defination/{orgId}`, `/candidate/defination`, `/candidate/definations` | Nieuwe Skills module + Settings create/update | Geen delete wegens ontbrekende veilige route | Bewust uit scope | Middel |
| Document/CV upload | Live parser/documentserver-flow | Oude bevestigde Candidate-flow | Read-only in Recruitment 2.0 | Upload/delete bewust niet aangepast | Buiten scope | Hoog |
| Education | Candidate tab CRUD | Candidate education endpoints | Basis aanwezig | Delete/update edgecases lokaal bevestigen | Testen | Middel |
| Employment history | Candidate tab CRUD | Candidate employment endpoints | Basis aanwezig | Delete-route lokaal bevestigen | Testen | Middel |
| Training | Candidate tab CRUD | Candidate training endpoints | Basis aanwezig | Delete-route lokaal bevestigen | Testen | Middel |
| Bank details | Candidate bank details | Candidate/employee bank endpoints | Basis aanwezig | Autorisatie/permissions testen | Testen | Middel |
| Notes | Candidate notes en stage notes | `/candidate/notes`, `/note/stage`, `/note/{profileId}` | Basis aanwezig | Activity consolidatie | Later | Middel |
| RecruitPro/Workflow | Workflow/stages | `/admin/process`, `/recruitment/process`, `/recruitment/process/stage` | Workflow module aanwezig | Stage order per backend bevestigen | Testen | Hoog |
| Stage actions | Stage/status/note/mail/onboarding | `/recriutment/update/stage`, `/update/recriutment/status`, `/sendMail/stage`, `/recruitment/candidate/onboarding` | Basis aanwezig | Mail/started payload lokaal bevestigen | Testen | Hoog |
| Vendors/Partners | Vendor detail, contacts, notes, skills | `/partner/*` | Vendor module aanwezig | Hard delete/permissions uit scope | Later | Middel |
| Settings/Masterdata | Departments, roles, education, document types, skills | Diverse oude endpoints | Veilige CRUD/read-only mix | Risky CRUD bewust niet gebouwd | Gefaseerd | Middel |


## Update sprint: Requirement/Vacature edgecases

| Module | Oude RDM functionaliteit | Recruitment 2.0 update | Status | Prioriteit |
|---|---|---|---|---|
| Requirement/Vacature edit | `PUT /recriutment/update/recruitment` met oude velden incl. address array, type/category, vendor/recruiters, billing/currency | Payload builder uitgebreid en edit modal aangevuld | Grotendeels overgenomen | Hoog |
| Requirement close/open | `PUT /recruitment/close/{recruitmentId}` en `PUT /recruitment/open/{recruitmentId}` | Acties blijven aanwezig; payload gebruikt bestaande vacaturecontext | Overgenomen, lokaal bevestigen | Hoog |
| Workflow wijzigen op bestaande vacature | Oude RDM editformulier toont workflow disabled | Recruitment 2.0 blokkeert workflow wijziging zodra er recruitment profiles zijn | Veiliger gelijkgetrokken | Hoog |
| Job ID validatie | Oude RDM controleert job orders per Opportunity | Recruitment 2.0 controleert via `/recriutment/jobOrder/{opportunityId}` | Toegevoegd | Middel |
| Vacaturelijst status | Oude RDM heeft open/closed requirement overzichten | Recruitment 2.0 heeft statusfilter en close-by kolom | Toegevoegd | Middel |


## Update - Notes parity

| Module | Oude RDM functionaliteit | Endpoint/action/payload | Recruitment 2.0 huidig | Mist nog | Actie | Prioriteit |
| ------ | ------------------------ | ----------------------- | ---------------------- | -------- | ----- | ---------- |
| Customer notes | Notities tonen/toevoegen op klantdetail | `GET /customer/note/{customerId}`, `POST /customer/notes` | Overgenomen in klantdetail | Rich text editor exact zoals oude RDM | Plain textarea gebruikt, zelfde backendpayload | Midden |
| Opportunity notes | Notities tonen/toevoegen op opportunitydetail | `GET /notes/opportunity/{opportunityId}`, `POST /opportunity/notes` | Overgenomen in opportunitydetail | Rich text editor exact zoals oude RDM | Plain textarea gebruikt, zelfde backendpayload | Midden |
| Contact notes | Contact-notities tonen/toevoegen | `GET /contact/notes/{contactId}`, `POST /contact/notes` | API voorbereid | UI-tab/contactdetail nog niet volledig | Volgende detail-sprint | Laag/Midden |

## Sprint-update: Contact detail parity

| Module | Oude RDM functionaliteit | Endpoint/action/payload | Recruitment 2.0 huidig | Mist nog | Actie | Prioriteit |
| ------ | ------------------------ | ----------------------- | ---------------------- | -------- | ----- | ---------- |
| Contact lijst | Oude Contact module toont contactpersonen per user | `GET /contact/user/{userId}` | Zelfstandige `/recruitment-workspace/contacts` lijst toegevoegd | Server-side pagination indien oude backend grote dataset heeft | Later optimaliseren als dataset groot wordt | Middel |
| Contact detail/edit | Oude Contact detail kan contactgegevens wijzigen | `GET /contact/{contactId}`, `PUT /contact/{contactId}` | Zelfstandige contactdetail/edit toegevoegd | Delete/deactivate bewust niet toegevoegd | Alleen toevoegen na veilige oude endpointbevestiging | Middel |
| Contact notes | Oude Contact detail heeft Notes-tab | `GET /contact/notes/{contactId}`, `POST /contact/notes` | Notes-tab toegevoegd in Recruitment 2.0 contactdetail | Rich text editor niet overgenomen; textarea stuurt hetzelfde notes-veld | Eventueel later rich text hergebruiken | Laag |
| Customer-contact relatie | Contacten gekoppeld aan customer | `customerId` in contact payload | Contactdetail toont klant en klantdetail linkt naar contactdetail | Meerdere customer-relaties per contact niet bevestigd | Geen actie zonder backendbevestiging | Laag |

## Sprint update - Dashboard / Actiecentrum

| Module | Oude RDM functionaliteit | Endpoint/action/payload | Recruitment 2.0 huidig | Mist nog | Actie | Prioriteit |
| ------ | ------------------------ | ----------------------- | ---------------------- | -------- | ----- | ---------- |
| Dashboard KPI's | Overzicht op Requirements, posities en recruitment pipeline | Gebaseerd op geladen Requirements/Recruitment Profiles uit bestaande RDM endpoints | Dashboard toont nu open vacatures, open posities, talenten in workflow, submitted/interview/selected/onboarding en actie nodig | Exacte oude dashboarddefinities per status kunnen per omgeving verschillen | Lokaal valideren tegen oude RDM dashboard en eventueel status-mapping uitbreiden | Hoog |
| Actiecentrum | Recruiter ziet welke vacatures of kandidaten opvolging nodig hebben | Afgeleid uit requirement close dates, workflowId/recruitmentProcessId en recruitment profiles | Nieuw actiecentrum toont ontbrekende workflow, vacatures zonder talent, close date warnings en submitted/screening kandidaten | Geen server-side taakprioriteiten/endpoints gevonden; prioriteit wordt client-side uit RDM-data berekend | Oude RDM taak/activity endpoints later koppelen indien bevestigd | Middel |
| Vacatures zonder kandidaten | Oude RDM toont indirect via Requirement/RecruitPro | Requirements + recruitment profiles/submissions | Nu zichtbaar als kwaliteitscheck en actie-item | Afhankelijk van correcte submissions/profiles in backendresponse | Testen met vacatures met/zonder profiles | Hoog |
| Close-date opvolging | Oude Requirement bevat close date | closeByDate/closeDate/endDate uit requirement payload | Nu zichtbaar als closing soon / overdue check | Datevelden kunnen per backendresponse verschillen | Indien nodig extra veldnamen toevoegen na test | Middel |

## Update - Talent Activity parity

| Module | Oude RDM functionaliteit | Endpoint/action/payload | Recruitment 2.0 huidig | Mist nog | Actie | Prioriteit |
| ------ | ------------------------ | ----------------------- | ---------------------- | -------- | ----- | ---------- |
| Candidate/Talent Activity | Activity overzicht per kandidaat | `GET /activity/candidate/{candidateId}` | Overgenomen in Talent detail Activity-tab | - | Live testen tegen oude Candidate detail | Hoog |
| Candidate Task | Task aanmaken vanuit Candidate activity | `POST /task` met `taskCandidateId`, `candidateId`, `ownerIds` | Toegevoegd in Talent detail | Task edit/delete | Oude update/delete payload bevestigen | Middel |
| Candidate Event | Event aanmaken vanuit Candidate activity | `POST /event` met `eventCandidateId`, `candidateId`, `ownerIds` | Toegevoegd in Talent detail | Event edit/delete | Oude update/delete payload bevestigen | Middel |
| Candidate Call | Call aanmaken vanuit Candidate activity | `POST /call` met `callCandidateId`, `candidateId`, `ownerIds` | Toegevoegd in Talent detail | Call edit/delete | Oude update/delete payload bevestigen | Middel |

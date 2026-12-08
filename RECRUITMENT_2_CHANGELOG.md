# Recruitment 2.0 Changelog

## Sprint: Skills parity veilig hersteld na CV/document safeguard

### Toegevoegd / aangepast
- Nieuwe Recruitment 2.0 route: `/recruitment-workspace/skills`.
- Skills toegevoegd aan de Recruitment 2.0 sidebar en hoofdmenu.
- Globale skill-library beheerbaar gemaakt via de bestaande oude RDM endpoints:
  - `GET /candidate/defination/{organizationId}`
  - `POST /candidate/defination`
  - `PUT /candidate/definations`
- Talent detail heeft opnieuw kandidaat-specifiek skillbeheer, zonder de CV/documentflow te raken:
  - `GET /candidate/skill-set/{candidateId}`
  - `POST /candidate/skillSet`
  - `DELETE /candidate/skilsset/{skillSetDetailsId}`
- Settings > Skills ondersteunt nu create/update voor globale skills en verwijst naar de volledige Skills-module.
- `TalentDetailPage.jsx` buildfout opgeschoond: dubbele geneste `<Form>` in de candidate-subrecord modal verwijderd.
- Centrale API-laag uitgebreid met veilige skill-normalisatie en payload-builders.

### Bewust niet aangepast
- CV/document upload, parsing, strip-flow en documentmutaties blijven buiten scope.
- Globale skill-delete is niet toegevoegd, omdat er geen veilige oude RDM delete-flow is bevestigd.

## Sprint - Stage acties hardening zonder documentflow te raken

- StageActionModal aangescherpt voor oude RDM RecruitPro-flow.
- Stage note payload teruggebracht naar de oude RDM-vorm: `stageId`, `reviewer`, `score`, `userId`, `note`, `profileId`.
- Stage mail payload teruggebracht naar de oude template-gedreven vorm: `opportunityId`, `userId`, `profileId`, `stageId`, `candidateId`.
- Onboarding payload teruggebracht naar de oude RDM-vorm: `onboardDate`, `onboardInd`, `profileId`.
- Onboarding-knop wordt alleen actief bij geselecteerde/approved kandidaten, conform oude RDM UI-logica.
- Started-knop is bewust disabled omdat er geen apart bevestigd oud RDM endpoint voor Started-status is gevonden.
- Extra safety toegevoegd: stage-acties muteren niet als `profileId` of `recruitmentId` ontbreekt.
- CV/documentflow blijft volledig ongemoeid; geen upload/delete/parser wijziging.


## Sprint: Vacature/Requirement edgecase hardening

- Vacature edit/update verder gelijkgetrokken met oude RDM Requirement-form: addressvelden, type/category booleans, close/start/end date validatie, billing/currency required en recruiter/vendor arrays.
- Workflow wijzigen wordt geblokkeerd zodra er al talenten/recruitment profiles op de vacature zitten, zodat bestaande stages/profiles niet breken.
- Job ID controle toegevoegd via bestaande `/recriutment/jobOrder/{opportunityId}` endpoint.
- Vacaturelijst uitgebreid met statusfilter open/gesloten/alle en close-by datum.
- CV/documentflow blijft bewust ongemoeid en read-only in Recruitment 2.0.


## Sprint - Customer/Opportunity notes parity

- Recruitment 2.0 klantdetail uitgebreid met echte customer notes via `GET /customer/note/{customerId}` en `POST /customer/notes`.
- Recruitment 2.0 opportunitydetail uitgebreid met echte opportunity notes via `GET /notes/opportunity/{opportunityId}` en `POST /opportunity/notes`.
- Centrale API-laag uitgebreid met note payload builders voor customer/contact/opportunity.
- CV/document-parserflow blijft onaangeraakt en read-only binnen Recruitment 2.0.

## Sprint - Contactpersonen detail parity

- Nieuwe Recruitment 2.0 routes toegevoegd:
  - `/recruitment-workspace/contacts`
  - `/recruitment-workspace/contacts/:contactId`
- Contactpersonenlijst toegevoegd met zoeken op naam, klant, e-mail, telefoon, functie en department.
- Contactdetail toegevoegd met echte RDM contact edit-flow via `PUT /contact/{contactId}`.
- Contactnotities toegevoegd via bestaande RDM endpoints:
  - `GET /contact/notes/{contactId}`
  - `POST /contact/notes`
- Klantdetail contactentabel linkt nu door naar de zelfstandige contactdetailpagina.
- Menu en Recruitment 2.0 sidebar uitgebreid met Contactpersonen.
- CV/documentparser-flow bewust ongemoeid gelaten.

## Sprint: Dashboard / Actiecentrum parity hardening

- Recruitment 2.0 Dashboard omgebouwd van puur KPI-overzicht naar actiegericht recruiter-dashboard.
- Toegevoegd: Actiecentrum op basis van echte RDM Requirements en Recruitment Profiles.
- Toegevoegd: kwaliteitschecks voor vacatures zonder workflow, vacatures zonder voorgesteld talent, vacatures die binnen 14 dagen sluiten en vacatures met verlopen close date.
- Toegevoegd: pipeline-samenvatting op basis van echte stage/status teksten uit recruitment profiles.
- Toegevoegd: betere recente-vacatures tabel met close date, workflow, posities en directe detail-link.
- Geen mockdata toegevoegd; alle tellingen worden afgeleid uit geladen RDM backenddata.
- CV/documentflow niet aangepast en blijft read-only/buiten refactor-scope.

## Sprint - Talent Activity parity

- Recruitment 2.0 Talent detail uitgebreid met kandidaat-activiteiten.
- Activity tab kan nu echte RDM activiteiten tonen en nieuwe Task/Event/Call aanmaken.
- Toegevoegd aan centrale API-laag:
  - `GET /activity/candidate/{candidateId}`
  - `POST /task`
  - `POST /event`
  - `POST /call`
  - `GET /taskType`
  - `GET /eventType`
- Activity payloads volgen de oude Candidate activity-flow met `candidateId`, `taskCandidateId` / `eventCandidateId` / `callCandidateId` en `ownerIds`.
- CV/documentflow is niet aangepast en blijft read-only binnen Recruitment 2.0.

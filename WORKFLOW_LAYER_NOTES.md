# RDM workflow-laag — Vacature aanmaken met Opportunity-keuze

Deze wijziging past `/workflow` aan naar de nieuwe meetingrichting: **vacature aanmaken wordt één scherm**.

## Belangrijkste wijziging

De recruiter hoeft niet eerst apart naar Opportunity en daarna apart naar Requirement.

Nieuwe werking op `/workflow`:

1. Start met **Nieuwe vacature aanmaken**.
2. Kies bovenaan:
   - **Bestaande Opportunity kiezen**, of
   - **Nieuwe Opportunity maken**.
3. Als Nieuwe Opportunity wordt gekozen, verschijnen in hetzelfde scherm de Opportunity-velden:
   - Name
   - Start Date
   - End Date
   - Proposal Amount
   - Currency
   - Description
   - Assigned To
   - Customer
   - Contact
4. Daaronder staan direct de vacature-/Requirement-velden.
5. Pipeline wordt gekozen binnen de vacature:
   - Category
   - Workflow
   - RecruitPro
6. Bij opslaan wordt de vacature lokaal gekoppeld aan de gekozen of nieuw aangemaakte Opportunity.

## Functioneel gedrag in deze veilige laag

- Bestaande Opportunity kiezen en daar vacatures onder hangen.
- Nieuwe Opportunity aanmaken en direct een vacature eronder hangen.
- Meerdere vacatures onder dezelfde Opportunity plaatsen.
- Talent toevoegen vanuit vacature.
- Kanban tonen op basis van gekozen RecruitPro/workflow-pipeline.
- Concept opslaan/laden/resetten via `localStorage`.

## Veiligheidskeuze

De bestaande backend, routes, Redux-actions en API-contracten zijn niet aangepast.
De bestaande schermen blijven beschikbaar:

- `/opportunity`
- `/requirement`
- `/candidate`

## Volgende technische stap voor echte backend-koppeling

Wanneer dit prototype akkoord is, kan de opslaanknop gekoppeld worden aan bestaande acties:

1. Bij **Nieuwe Opportunity maken**: bestaande `addOpportunity` action aanroepen.
2. Daarna: bestaande `addRecruit` / Requirement-create action aanroepen met het aangemaakte `opportunityId`.
3. Bij **Bestaande Opportunity kiezen**: direct Requirement-create action aanroepen met het gekozen `opportunityId`.
4. Talent toevoegen: bestaande Candidate/Profile-koppeling gebruiken.
5. Kanban verplaatsen: bestaande stage/status-update action gebruiken.

## Gewijzigde bestanden

- `src/Containers/Workflow/RecruiterWorkflow.jsx`
- `src/Containers/Workflow/RecruiterWorkflow.css`
- `WORKFLOW_LAYER_NOTES.md`

# RecruitPro testinstructies

## Vooraf

1. Start backend.
2. Start frontend.
3. Login met een gebruiker met `userId` en `organizationId`.
4. Open oude RDM-schermen in een tweede tab om resultaten te controleren.

## Scenario 1 — Workflow aanmaken

1. Ga naar `Recruitment 2.0 > Workflows`.
2. Klik `Nieuwe workflow`.
3. Vul een workflownaam in.
4. Sla op.
5. Voeg stages toe met naam, weightage/volgorde en dagen.
6. Publiceer workflow en stages.
7. Controleer oude RecruitPro settings.

## Scenario 2 — Vacature met workflow

1. Ga naar `Recruitment 2.0 > Nieuwe vacature`.
2. Kies bestaande Opportunity of maak een nieuwe Opportunity.
3. Voeg één vacature toe.
4. Kies department, role, skills, category en Workflow.
5. Sla op.
6. Controleer oude Opportunity/Requirement detail of de vacature onder dezelfde Opportunity staat met `recruitmentProcessId`.

## Scenario 3 — Talent toevoegen

1. Ga naar `Recruitment 2.0 > Talent toevoegen`.
2. Vul basisgegevens, skills, department en role in.
3. Upload optioneel CV.
4. Sla op.
5. Controleer oude Talent module.

## Scenario 4 — Talent voorstellen

1. Open een vacaturedetail in Recruitment 2.0.
2. Klik `Talent voorstellen`.
3. Selecteer bestaand talent.
4. Kies stage uit de workflow van de vacature.
5. Voeg optioneel notitie toe.
6. Dien in.
7. Controleer of talent in oude RDM RecruitPro zichtbaar is.

## Scenario 5 — Stage wijzigen

1. Ga naar `Recruitment 2.0 > Workflow Board`.
2. Filter op workflow of vacature.
3. Wijzig de stage via de dropdown op een kandidaatkaart.
4. Controleer dat de wijziging in oude RDM zichtbaar is.

## Scenario 6 — Stage acties

1. Open vacaturedetail.
2. Klik op een kandidaatkaart `Notitie/status`.
3. Voeg notitie of status toe.
4. Test onboarding op een kandidaatkaart.
5. Controleer oude RDM.

## Build

Draai lokaal:

```bash
npm install
npm run build
```

In de sandbox kon de build niet worden uitgevoerd omdat `node_modules/cross-env` niet beschikbaar was.

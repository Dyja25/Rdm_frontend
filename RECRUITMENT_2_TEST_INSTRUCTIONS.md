# Recruitment 2.0 Testinstructies

## Skills module
1. Login.
2. Open `Recruitment 2.0 > Skills`.
3. Maak een testskill aan.
4. Wijzig de testskill.
5. Controleer oude RDM Settings/Library of de skill zichtbaar is.
6. Verwijder de globale skill niet; globale delete is bewust uitgeschakeld.

## Talent skills
1. Open `Recruitment 2.0 > Talenten`.
2. Open een bestaand talent.
3. Ga naar tab `Skills`.
4. Voeg een testskill toe aan het talent.
5. Controleer oude RDM Candidate detail > Skills.
6. Verwijder alleen de kandidaat-specifieke testskill.
7. Controleer dat CV/documenten read-only blijven en dat er geen upload/delete actie in Recruitment 2.0 staat.

## Build
```bash
npm install
npm run build
```

Bij Vite-cacheproblemen:
```powershell
Remove-Item -Recurse -Force node_modules/.vite
npm run dev
```

## Extra testscenario - Stage acties hardening

1. Open Recruitment 2.0 > Vacatures.
2. Open een vacature met voorgestelde talenten.
3. Open `Notitie/status/mail/onboarding` voor een talent.
4. Voeg een stage-notitie toe en controleer oude RDM RecruitPro notes.
5. Zet status op Selecteren / approve en controleer oude RDM.
6. Open dezelfde kandidaat opnieuw en controleer dat Onboarding starten beschikbaar is.
7. Kies onboardingdatum en start onboarding.
8. Controleer oude RDM of `onboardInd` en `onboardDate` zichtbaar zijn.
9. Verstuur stage-mail alleen op een testrecord en controleer dat de oude RDM template-flow wordt gebruikt.
10. Controleer dat `Started zetten` disabled blijft zolang geen apart backendendpoint is bevestigd.
11. Controleer dat Talent > Documenten/CV read-only blijft en de CV-parserflow niet wordt geraakt.


## Extra testscenario — Vacature/Requirement edit edgecases

1. Open Recruitment 2.0 > Vacatures.
2. Controleer statusfilter: Open vacatures, Gesloten vacatures en Alle statussen.
3. Open een vacature zonder voorgestelde talenten.
4. Wijzig title, Job ID, posities, department, role, skills, vendor, recruiters, billing, currency en addressvelden.
5. Sla op en controleer dezelfde vacature in oude RDM Requirement.
6. Open een vacature mét voorgestelde talenten.
7. Controleer dat Workflow in de edit-modal disabled is.
8. Test close en open/heropen op een testvacature.
9. Controleer dat Documenten/CV nog read-only blijven.


## Extra test - Customer/Opportunity notes

1. Open Recruitment 2.0 > Klanten.
2. Open een klantdetail.
3. Ga naar tab Notities.
4. Voeg een testnotitie toe.
5. Controleer dezelfde notitie in oude RDM Customer detail.
6. Open Recruitment 2.0 > Opportunities.
7. Open een opportunitydetail.
8. Ga naar tab Notities.
9. Voeg een testnotitie toe.
10. Controleer dezelfde notitie in oude RDM Opportunity detail.
11. Controleer dat Documenten/CV nog steeds read-only blijft.

## Contactpersonen parity testen

1. Open Recruitment 2.0 > Contactpersonen.
2. Zoek op naam, klant, e-mail en functie.
3. Open een contactpersoon.
4. Wijzig voornaam, achternaam, e-mail, telefoon, mobiel, functie/role, department en klantkoppeling.
5. Controleer oude RDM Contact detail of de wijziging zichtbaar is.
6. Open tab Notities.
7. Voeg een testnotitie toe.
8. Controleer oude RDM Contact detail > Notes.
9. Open een klantdetail en controleer dat contactpersonen doorklikken naar `/recruitment-workspace/contacts/:contactId`.
10. Controleer dat Documenten/CV read-only blijft en niet aangepast is.

## Testscenario - Dashboard / Actiecentrum

1. Login in RDM.
2. Open `Recruitment 2.0 > Dashboard`.
3. Controleer dat KPI's laden zonder mockdata.
4. Controleer open vacatures en open posities tegen oude RDM Requirement-overzicht.
5. Controleer of vacatures zonder workflow als actie verschijnen.
6. Controleer of vacatures zonder voorgesteld talent als actie verschijnen.
7. Test een vacature met close date binnen 14 dagen en controleer of deze in het actiecentrum verschijnt.
8. Test een vacature met verlopen close date en controleer of deze als hoge prioriteit verschijnt.
9. Controleer Submitted/Interview/Selected/Onboarding aantallen tegen het Workflow Board.
10. Klik vanuit actiecentrum en recente vacatures door naar vacaturedetail.
11. Controleer dat Documenten/CV in Talent detail nog read-only blijft.

## Test - Talent Activity

1. Open Recruitment 2.0 > Talenten.
2. Open een bestaand talent.
3. Ga naar tab Activity.
4. Controleer dat bestaande activiteiten worden opgehaald via `GET /activity/candidate/{candidateId}`.
5. Voeg een Task toe en controleer oude RDM Candidate detail > Activity.
6. Voeg een Event toe en controleer oude RDM Candidate detail > Activity.
7. Voeg een Call toe en controleer oude RDM Candidate detail > Activity.
8. Controleer dat de activity-tabel ververst na opslaan.
9. Controleer dat Documenten/CV read-only blijft en de live CV-parser/documentserverflow niet wordt aangeraakt.

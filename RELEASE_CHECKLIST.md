# Recruitment 2.0 Release Checklist

> Actualisatie 13 november 2026: de onderstaande oorspronkelijke checklist is historisch en bevat inmiddels achterhaalde beperkingen (onder meer documentenbeheer). Gebruik voor de actuele resultaten en open acceptatiepunten [RDM_FRONTEND_STATUS_2026-11-13.md](../RDM_FRONTEND_STATUS_2026-11-13.md) en [RDM_BACKEND_VRAGEN_2026-11-13.md](../RDM_BACKEND_VRAGEN_2026-11-13.md). De frontend is nog niet integraal voor productie afgetekend.

## Getest

- `npm.cmd run build` uitgevoerd na de Recruitment 2.0 cleanup.
- Relatieve imports binnen `src/Containers/RecruitmentWorkspace` gecontroleerd op ontbrekende bestanden.
- `PartnerDetailPage.jsx` opgeschoond: dode upload/delete helpercode verwijderd.
- Vendor documenten blijven read-only in de UI: alleen openen, geen upload of delete actie.
- Started blijft disabled via de bestaande guard in de Recruitment 2.0 API-service.
- CV/document uploadflow is niet aangepast.

## Nog runtime testen

- Login en navigatie als Recruiter, Manager en Admin.
- Dashboard met echte backenddata vergelijken met oude RDM recruitmentmodules.
- Customer aanmaken, wijzigen, detail openen en notes toevoegen.
- Contact aanmaken, wijzigen, notes toevoegen en customer-relatie controleren.
- Opportunity aanmaken, wijzigen, detail openen en relatie met vacatures controleren.
- Vacature aanmaken onder bestaande en nieuwe opportunity, wijzigen, sluiten en heropenen.
- Talent aanmaken, wijzigen, detail openen, notes/activity en skills controleren.
- Talent voorstellen op vacature.
- Workflow board openen en stages wijzigen.
- Stage note toevoegen.
- Stage mail versturen en backend response controleren.
- Onboarding activeren en controleren in oude RDM.
- Bevestigen dat Started niet activeerbaar is zonder backend-parity.
- Bevestigen dat documenten/CV in Recruitment 2.0 read-only blijven.

## Bekende beperkingen

- Exacte dashboard KPI-parity is statisch nog niet volledig bewezen omdat Recruitment 2.0 workspace-data aggregeert.
- Stage mail endpoint bestaat, maar backendgedrag moet runtime worden bevestigd omdat de controller eerder een mogelijk 401-responsepad liet zien.
- Activity update/delete endpoints bestaan backendmatig, maar er is geen nieuwe Recruitment 2.0 edit/delete UI toegevoegd.
- Started heeft geen bevestigd apart backend endpoint/payload en blijft daarom disabled.
- Backend en permissies zijn niet aangepast in deze cleanup-pass.

## Go/No-Go Advies

No-go voor productie zonder runtime validatie met echte backenddata en rollen.

Go voor een release-candidate build als:

- De volledige runtime flow Customer -> Contact -> Opportunity -> Vacature -> Workflow -> Talent -> Submit -> Stage -> Interview -> Selected -> Onboarding slaagt.
- Oude RDM na iedere stap dezelfde data toont.
- Stage mail runtime correct werkt of expliciet als bekende backendbeperking wordt geaccepteerd.
- Started disabled blijft.
- CV/documenten read-only blijven in Recruitment 2.0.

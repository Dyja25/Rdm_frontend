# Bekende beperkingen

1. **Onboarding checklist items**
   - Er is een bestaand onboarding endpoint gevonden: `PUT /recruitment/candidate/onboarding`.
   - Er is geen apart backendmodel gevonden voor checklist-items zoals contract getekend, ID ontvangen, tarief bevestigd.
   - Daarom maakt Recruitment 2.0 geen nep-checklist persistentie.

2. **Stage volgorde / drag & drop**
   - De oude RDM UI gebruikt `probability`/`stageSequence` voor volgorde.
   - Er is geen apart veilig reorder endpoint gevonden.
   - Daarom gebruikt Recruitment 2.0 eerst betrouwbare stage-dropdowns.

3. **Recruiter-filter op Workflow Board**
   - Recruitment profile responses moeten lokaal worden gecontroleerd op consistente recruiter/owner velden.
   - Filter op vacature/workflow/klant is toegevoegd. Recruiter-filter kan veilig worden toegevoegd zodra responsevelden bevestigd zijn.

4. **Stage mail payload**
   - Endpoint `POST /sendMail/stage` bestaat.
   - Exacte template/recipient payload kan per backendversie verschillen.
   - UI stuurt een defensieve payload met recruitment/profile/stage/message.

5. **Candidate detail direct-link**
   - Oude Candidate detailroutes zijn aanwezig maar route-id structuur verschilt per component.
   - Recruitment 2.0 houdt oude Talent module beschikbaar als fallback.

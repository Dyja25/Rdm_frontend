# RDM v2 migratieroute

## Doel

Alle bestaande RDM-modules blijven werken op dezelfde backend en krijgen één consistente frontend gebaseerd op Recruitment 2.0 / SelectionToWork. De oude frontend blijft tijdens de migratie het functionele referentiepunt.

## Definitie van gereed

Een module is pas gereed wanneer:

1. alle oude lijst-, detail-, zoek-, filter- en navigatieflows aanwezig zijn;
2. create, update, delete/deactivate en gecombineerde acties dezelfde backendcontracten gebruiken;
3. rollen, rechten, foutmeldingen, loading- en lege statussen zijn getest;
4. uploads, downloads, export, print en externe integraties waar relevant werken;
5. de module visueel en responsief aansluit op Recruitment 2.0;
6. oude en nieuwe resultaten met echte testdata zijn vergeleken.

## Werkvolgorde

### Fase 0 — complete functionele basis

- [x] Zelfstandig project en eigen Git-geschiedenis
- [x] Volledige huidige RDM-broncode als compatibiliteitsbasis
- [x] Recruitment 2.0-code en documentatie opgenomen
- [x] Bestaande backendconfiguratie en API-contracten behouden
- [ ] Veilige lokale `.env` configureren
- [ ] Representatieve accounts per rol vastleggen voor tests

### Fase 1 — gedeelde applicatieschil

- [x] Recruitment 2.0-navigatie uitbreiden naar alle hoofdmodules
- [x] Eén header, profielmenu, meldingen, taalkeuze en tijdregistratie
- [x] Gecombineerd menu voor nieuwe vacature, talent, klant/contact, taak en afspraak
- [ ] Centrale pagina-, formulier-, tabel-, modal- en actiebalkpatronen
- [ ] Routebeveiliging en rechtenmatrix valideren
- [ ] Globale foutafhandeling en verlopen sessies valideren

### Fase 2 — Recruitment en relaties

- [ ] Dashboard en actiecentrum
- [ ] Vacatures / Requirements
- [ ] Talent / Candidates
- [ ] Workflow / RecruitPro / pipeline
- [ ] Klanten
- [ ] Contactpersonen
- [ ] Opportunities
- [ ] Vendors / Partners
- [ ] Skills en recruitment-masterdata

Openstaande Recruitment 2.0-pariteit: CV/documentupload en parserflow, enkele delete/deactivate-acties, Started-status, stage-mailvarianten, activity edit/delete en backendafhankelijke edgecases.

### Fase 3 — dagelijks werk

- [ ] Planner
- [ ] Taken
- [ ] Events
- [ ] Calls
- [ ] Notificaties
- [ ] Upload/documentbibliotheek
- [ ] Templates en publiceren

### Fase 4 — HRM en administratie

- [ ] Medewerkers en medewerkerdetail
- [ ] Verlof en vakanties
- [ ] Kilometerregistratie
- [ ] Declaraties
- [ ] Profiel
- [ ] Organisatie

### Fase 5 — beheer en rapportage

- [ ] Settings en masterdata
- [ ] Rollen en permissions
- [ ] Rules
- [ ] Categories
- [ ] Reports en analytics
- [ ] Demand / overige operationele modules

### Fase 6 — acceptatie en omschakeling

- [ ] End-to-end tests per gebruikersrol
- [ ] Vergelijking van oude en nieuwe backendmutaties
- [ ] Performance en grote datasets
- [ ] Browser- en responsive controle
- [ ] Acceptatie door dagelijkse gebruikers
- [ ] Gecontroleerde omschakeling met terugvalmogelijkheid

## Belangrijk uitgangspunt

Het kopiëren van de huidige frontend garandeert dat bestaande functionaliteit beschikbaar blijft, maar betekent niet dat iedere module al naar Recruitment 2.0 is gemoderniseerd. Dat gebeurt per module en wordt alleen afgevinkt na een echte backendtest.

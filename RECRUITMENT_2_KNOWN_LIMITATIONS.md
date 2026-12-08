# Recruitment 2.0 Known Limitations

## CV/documenten bewust buiten scope
De live CV/document-flow wordt niet aangepast. CV's gaan via een aparte backend/documentserver/parser waar de bestanden worden gestript. Recruitment 2.0 toont documenten alleen read-only op Talent detail.

## Skills
- Globale skills kunnen worden aangemaakt en gewijzigd.
- Globale skill-delete is bewust niet toegevoegd omdat geen veilige oude RDM delete-route is bevestigd.
- Kandidaat-specifieke skills kunnen wel toegevoegd/verwijderd worden via de oude kandidaat-skill endpoints.

## Nog lokaal te bevestigen
- Requirement reopen endpoint.
- Stage mail payload voor alle mailtemplates.
- Started-status: bevestigen of dit via status-update of aparte backendflow moet.
- Employment/training delete-routes per backendbranch.

## Stage acties - bevestigde en nog openstaande punten

- Stage note gebruikt de oude `POST /note/stage` payloadvorm en is binnen Recruitment 2.0 actief.
- Stage mail gebruikt `POST /sendMail/stage` als template-gedreven oude RDM-flow. Recruitment 2.0 stuurt geen nieuwe eigen mailbody-flow en raakt geen documentserver.
- Onboarding gebruikt `PUT /recruitment/candidate/onboarding` met `onboardDate`, `onboardInd` en `profileId`. De actie is alleen actief na selectie/approve, zoals in de oude RDM UI.
- Started-status is nog niet als muterende actie geactiveerd. In de oude frontend is geen apart bevestigd Started endpoint gevonden; daarom is de knop disabled totdat backendflow is bevestigd.
- Als een recruitment record geen `profileId` of `recruitmentId` bevat, voert Recruitment 2.0 geen stage-mutatie uit om foutieve updates te voorkomen.


## Update: Requirement/Vacature edgecases

- Workflow wijzigen op een vacature met bestaande recruitment profiles is bewust geblokkeerd. Dit voorkomt dat bestaande kandidaten in een oude workflow/stage-map terechtkomen.
- Job ID duplicate-check gebruikt de oude `/recriutment/jobOrder/{opportunityId}` response. Als de backend alleen strings zonder recruitmentId teruggeeft, kan de check conservatief werken.
- Heropenen gebruikt het oude `/recruitment/open/{recruitmentId}` endpoint en moet per backendbranch lokaal bevestigd blijven.
- CV/documentupload, parser en externe strip-server blijven buiten deze refactor-scope.


## Notes parity scope

Customer notes en Opportunity notes zijn nu gekoppeld aan de bestaande RDM notes endpoints. Contact-notities zijn in de API-laag voorbereid, maar nog niet als aparte contact-detailtab uitgewerkt omdat Recruitment 2.0 contactbeheer nu primair binnen klantdetail loopt. CV/documenten blijven bewust buiten refactor-scope vanwege de live parser/documentserver-flow.

## Contactpersonen - bewuste beperkingen

- Contact hard-delete/deactivate is niet toegevoegd. De oude veilige endpoint/payload voor verwijderen of deactiveren moet eerst bevestigd worden.
- Contactdocumenten zijn niet als nieuwe flow toegevoegd. Dit is bewust, omdat document/CV-gerelateerde flows buiten deze sprint en buiten de parser-refactor-scope blijven.
- Contact notes gebruiken een eenvoudige textarea in plaats van de oude rich text editor. De payload blijft wel het bestaande `notes` veld richting `/contact/notes`.

## Dashboard / Actiecentrum beperkingen

- Het actiecentrum gebruikt client-side regels op basis van bestaande RDM-data: close date, workflow-koppeling, submissions/profiles en stage/status tekst.
- Er is nog geen apart bevestigd RDM endpoint gevonden voor taakprioriteiten of recruiter action queue. Daarom worden urgenties in Recruitment 2.0 afgeleid uit bestaande requirement/profile data.
- Stage/status labels kunnen per omgeving verschillen. De dashboardtellingen herkennen gangbare labels zoals submitted, screening, interview, selected/approved en onboarding, maar kunnen na lokale test verder uitgebreid worden.
- CV/documenten blijven bewust buiten deze sprint en blijven read-only in Recruitment 2.0 om de live parser/documentserver-flow niet te raken.

## Talent Activity beperkingen

- Recruitment 2.0 ondersteunt nu het aanmaken van candidate Tasks, Events en Calls via de oude RDM endpoints.
- Edit/delete van Tasks, Events en Calls is nog niet toegevoegd, omdat die oude RDM update/delete-payloads per activity-type apart bevestigd moeten worden.
- TaskType/EventType worden optioneel geladen. Als deze masterdata niet bereikbaar is, kan de gebruiker nog steeds activiteit aanmaken met veilige defaultwaarden.
- CV/document upload, delete en parserflow blijven bewust buiten scope en zijn niet aangepast.

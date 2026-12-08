# RDM workflow- en acceptatiekaart

Leidraad voor de volledige functionele en visuele acceptatietest van de SelectionToWork-frontend op de bestaande RDM-backend.

Legenda: `[ ]` niet getest · `[~]` gedeeltelijk/visueel · `[x]` geslaagd · `[!]` fout en hertest nodig.

Wijzigende acties worden eerst op formulier en validatie getest. Definitieve mutaties gebruiken herkenbare testdata en worden na afloop opgeruimd.

## Productiehardening — 11 september 2026

### Live hertest — 22 september 2026

### Volledige hertest — 23 september 2026

- [x] Frontend (`localhost:5173`) en backend (`localhost:3000`) bereikbaar. Dashboard toont opnieuw 2 open requirements en 8 posities; de ingelogde sessie bleef behouden over alle geteste routes.
- [x] Route-smoke: `/requirement`, `/candidate`, `/customer`, `/organization`, `/rules`, `/permissions`, `/categoryTab`, `/recruite`, `/employees`, `/event`, `/task`, `/leave`, `/library`, `/reports` en `/recruitment-workspace/vacatures` laden zonder redirect naar login. Medewerkers en afspraken hebben circa 5 seconden nodig; Recruitment 2.0 toont pas na circa 14 seconden de juiste 2 vacatures/8 posities en toont daarvoor misleidend nullen.
- [x] Vacaturedetail REQ-002 laadt 6 posities en 3 talenten. Kanban toont 1 Drop en 2 Selected. De detailteller las uitsluitend legacyflags en meldde daardoor onjuist Selected 0; teller en kaartstatus gebruiken nu ook de echte workflowfase. Drie regressietests dekken flags, fasen en tellingen; live hertest toont Selected 2.
- [x] Taak- en afspraakformulieren openen en bieden respectievelijk `STW-QA Taaktype 20260911` en `STW-QA Afspraaktype 20260911` aan. Er zijn geen nieuwe records aangemaakt.
- [!] Bestaande taakproef toont gelijke start- en eindtijd op 23 september; de afspraaklijst bevat nog twee herkenbare `STW-QA`-regels met `Invalid Date`. Tijden en gecontroleerde opruiming blijven open.
- [~] Echte cv-upload met het niet-persoonsgebonden `STW-QA-test-cv.pdf` bereikt lokaal bewust niet de uitlezing: volgens de projecteigenaar draait `/pdf/read` in productie op een aparte analyticsserver en niet op `rdm-backend`. De frontend valt niet langer stilzwijgend terug op de core API en toont lokaal een gerichte configuratiemelding. Productieacceptatie vereist de echte `VITE_RDM_ANALYTICS_URL` en een end-to-end proef tegen die omgeving; er is geen mock gebruikt en lokaal is niets opgeslagen.
- [x] Frontendregressieset na de teller/configuratiefix: 54 tests in 13 bestanden geslaagd. Backend-Maventests zijn eveneens geslaagd. Productiebuild geslaagd in 2m15s; bekende chunkwaarschuwingen blijven open.
- [!] Gerichte lint op alle aangeraakte legacybestanden toont 24 bestaande fouten en 1 hookwaarschuwing, voornamelijk ontbrekende prop-validatie en ongebruikte oude variabelen. De nieuwe geïsoleerde statushelper en tests zijn functioneel groen; de legacy-lintbaseline blijft een releaseblokker.

- [x] Kandidaat-aanmaak op 390 px telefoon opnieuw visueel gecontroleerd. De smalle veldkolommen stapelen nu, labels breken niet meer letter voor letter af; gemeten documentbreedte 390 px bij een viewport van 390 px, zonder horizontale overflow.
- [x] Verlofaanvraagvenster op 390 px gecontroleerd: dezelfde afgebakende modalstijl toegepast op aanmaken en bewerken; aanmaakvenster toont datums, dekking, reden en verzendknop leesbaar. Opslaan is niet uitgevoerd omdat het ingelogde account saldo 0 heeft.
- [x] Productiebuild na deze mobiele aanpassingen geslaagd in 1m40s. Bekende waarschuwingen over grote chunks en gemengde imports blijven open.
- [!] Requirementsrapport op `/reports` toont voor Today een lege tabel. Klik op CSV-export gaf binnen 10 seconden geen browserdownload-event; ook geen `requirements-report*` in de standaard Downloads-map. Geen consolefout gezien. CSV-export blijft daarom live ongekeurd; een unit-test van de bloblink bewijst dit niet.
- [!] Ook de afzonderlijke Excel-export leverde in de ingebouwde lokale browser geen download-event. Omdat CSV en Excel verschillende generatiepaden gebruiken, is de browser/downloadomgeving mede verdacht; beide blijven live ongekeurd tot bevestiging in een gewone acceptatiebrowser.
- [x] Organisatie: de websitekoppeling verdubbelt een bestaand protocol niet meer (`http://localhost` werd foutief `https://http://localhost`). Alleen geldige HTTP(S)-links worden klikbaar, met veilige nieuwe-tab-attributen; 3 regressietests slagen.
- [x] Recruitmentbeheer: ontbrekende React-sleutel op de regels-/categoriekaarten hersteld om instabiele lijstupdates en de bijbehorende consolewaarschuwing te voorkomen.
- [x] Volledige frontendregressieset na deze beheerfixes: 51 tests in 12 bestanden geslaagd. Productiebuild geslaagd in 4m37s; bestaande chunk- en gemengde-importwaarschuwingen blijven open.
- [~] De oudere opmerkingen hieronder over een benodigde backendherstart en mislukte frontendbuild zijn historisch. De live herstart, 48 frontendtests en een geslaagde productiebuild zijn in de sectie “Live hertest 22 september 2026” onderaan vastgelegd.

- [~] Nieuwe uitlogmelding op `/candidate` en `/employees` herleid tot backend-masterdata: beide pagina's laden `/designation`, en medewerkers ook `/department`. Deze endpoints gaven bij een lege lijst ten onrechte `401`, waarop de centrale sessie-afhandeling uitlogt. De backend retourneert nu `200 []` voor lege geauthenticeerde lijsten; vier gerichte tests slagen. Live hertest vereist een herstart van de draaiende backend en een nieuwe login.
- [~] Hoofd-CRUD-vensters voor kandidaat, medewerker, klant en contact delen nu een afgebakende moderne modalstijl. De uitlijning van de React-selects in het afspraakformulier is eveneens gecorrigeerd. De browser was tijdens deze ronde niet bereikbaar voor visuele nacontrole; een volledige pagina-voor-pagina CRUD-acceptatie is nog open.
- [!] De meest recente frontendproductiebuild stopte tijdens bundling door een Windows-geheugenfout; dit is geen geslaagde buildacceptatie. De vorige stabiele build slaagde wel, vóór deze stijlwijzigingen.

- [x] Het verouderde afspraakvenster is visueel herbouwd als een moderne, responsive tweestapsindeling met duidelijke afspraak- en locatiekaarten, consistente velden, handmatige adresinvoer, waarschuwingstatus en vaste actiebalk. Live gecontroleerd op 1440px desktop, 768px tablet en 390px telefoon zonder horizontale overflow.
- [x] Backend- en databasesessie opnieuw gestart en opnieuw ingelogd. Dashboard toont live 2 open requirements en 8 posities.
- [x] Lege document- en opleidingstypelijsten retourneren na backendcorrectie `200 []` in plaats van een foutieve `401`; de Recruitment 2.0-workspace beëindigt daardoor niet langer de geldige sessie.
- [x] Recruitment 2.0-vacaturelijst toont live 2 vacatures en 8 posities. REQ-002 opent met 3 gekoppelde profielen; Kanban toont 1 profiel in Drop en 2 in Selected, inclusief `STW-QA Pipeline 20260911` in Selected.
- [x] Taakformulier opent live en toont `STW-QA Taaktype 20260911` als typeoptie.
- [x] Afspraakformulier opent live en toont `STW-QA Afspraaktype 20260911` als typeoptie. Zonder Google Maps-sleutel valt het adresveld nu terug op handmatige invoer in plaats van het volledige formulier te laten crashen.
- [x] Login stopt na een onbereikbare backend met laden en toont een gerichte Nederlandse foutmelding; drie regressietests dekken offline, ongeldige inloggegevens en een backendmelding.
- [x] Twee backendregressietests bewijzen de lege document- en opleidingstypelijsten; vijf gerichte frontendtests voor login en Maps-fallback slagen.
- [!] Twee oudere `STW-QA`-afspraken tonen nog `Invalid Date` en moeten uitsluitend tijdens de gecontroleerde opruimfase worden verwijderd.

### Geslaagd en aantoonbaar hertest

- [x] Lokale backend gestart met het geïsoleerde `dev`-profiel; readiness bereikt op poort 3000.
- [x] Login met de bestaande lokale QA-sessie en live backendgegevens.
- [x] Recruitment 2.0-vacaturelijst toont nu dezelfde 2 open requirements en 8 posities als het dashboard. De dashboardendpoint is uitsluitend fallback wanneer de organisatie- en opportunitybronnen leeg zijn.
- [x] Vacature `REQ-002` opent in detail; context, 6 posities, workflow en gekoppeld talent laden.
- [x] Kanban voor `REQ-002` toont de echte Drop- en Selected-stages en het gekoppelde talent.
- [x] Lege taak- en afspraaktype-endpoints retourneren na backendfix een geldige lege lijst in plaats van `401 Unauthorized`.
- [x] Taak- en afspraaktypevelden bieden bij lege masterdata een expliciete inline actie om via de bestaande backend een echt type toe te voegen. De zichtbare acties zijn met `STW-QA Taaktype` en `STW-QA Afspraaktype` gecontroleerd zonder de beheerwijziging uit te voeren.
- [x] `STW-QA Taaktype 20260911` is live aangemaakt, opnieuw als backendoptie geladen en gebruikt voor `STW-QA Taak 20260911`; de taak kwam terug in de takenlijst.
- [x] `STW-QA Afspraaktype 20260911` is live aangemaakt en opnieuw als backendoptie geladen.
- [x] Contactaanmaak schrijft alleen klant- en opportunitylinks wanneer het bijbehorende ID aanwezig is; null-koppelingen worden niet meer opgeslagen.
- [x] Klant/contact is live muterend bewezen met `STW-QA Klant 20260911` (`CUIS93888790602112026`) en `STW-QA Contact 20260911` (`COIG83404788958112026`). De succesmelding verscheen, de klant kwam terug in de lijst en het klantdetail toont exact één gekoppelde contactpersoon.
- [x] Login wacht nu op de profielaanvraag voordat naar het dashboard wordt genavigeerd. Een directe sprong naar het klantdetail na opnieuw inloggen behield aantoonbaar `userId`, organisatiecontext en ADMIN-profiel.
- [x] Productiebuild slaagt. De gebouwde applicatie is via de previewserver geopend zonder API-omgevingsvariabelen en toont zichtbaar `RDM kan niet starten` met de ontbrekende variabelen; zij valt niet stil terug op localhost.
- [x] De Recruitment 2.0-talentlijst valt bij een lege gebruikerspool terug op de bestaande klassieke kandidatenpool. De live lijst toonde 4 kandidaten en vond `STW-QA Pipeline 20260911` via zoeken.
- [x] Talentaanmaak vereist nu ook in de snelle Recruitment 2.0-flow een geldig e-mailadres; de backend retourneert bij ontbrekende e-mail een gerichte `400` in plaats van een misleidende `401`.
- [x] De backend bewaart bij profielkoppeling nu de expliciet gekozen stage en maakt, wanneer een kandidaat is gekozen, ook de echte kandidaat-profielkoppeling aan. De eerdere implementatie negeerde vanaf het tweede profiel de gekozen stage en liet het kandidaat-ID weg.
- [x] `STW-QA Pipeline 20260911` (`CIG89793309084112026`) is na de backendfix live aan vacature `REQ-002` (`REI70296094510192026`) gekoppeld in stage Drop. Het vacaturedetail toont de naam, het echte kandidaat-ID en Drop correct en ging van 2 naar 3 actieve pipeline-items.
- [x] Vijf automatische regressietests slagen voor responsnormalisatie, requirementidentiteit/posities, contactpayload, dashboardfallback en kandidatenpoolfallback.

### Nog releaseblokkerend of open

- [!] De eerste afspraakproef legde een Enter-/tijdveldprobleem bloot en kwam als `STW-QA Afspraak 20260911` met `Invalid Date` terug. De tijdcomponent bewaart nu het gekozen Dayjs-object, blokkeert formulierpropagatie van Enter en beide formulieren weigeren ongeldige tijden; een schone afspraakhertest en opruiming zijn nog nodig.
- [!] De taak is correct aangemaakt, maar de tabel toonde 10:25 voor visueel ingevoerde 10:00–11:00. Dezelfde tijdcomponentfix is toegepast; exacte tijdretour moet nog met een nieuwe proef worden bewezen.
- [!] De herkenbare klant/contactproef staat nog in de lokale dev-database en wordt pas na afronding van de gekoppelde workflow uitsluitend op `STW-QA`-identiteit opgeruimd.
- [x] Pipeline-stageverplaatsing is live bewezen: uitsluitend `STW-QA Pipeline 20260911` verhuisde van Drop naar Selected; de kolomtellingen veranderden van 2/1 naar 1/2 en het echte kandidaat-ID bleef behouden.
- [x] De talentkaart haalt voorgestelde vacatures nu via de bestaande kandidaat-recruitmentendpoint op wanneer requirements geen ingebedde profielen bevatten; `STW-QA Pipeline 20260911` toont daardoor 1 actief voorstel in plaats van 0.
- [~] Documenten/CV op de Recruitment 2.0-talentkaart laadt zonder fout en toont een geldige lege lijst. De pagina is bewust read-only en verwijst voor uploads/parser/mutaties naar de klassieke kandidaatflow; upload en download blijven nog end-to-end te bewijzen.
- [!] De eerste pipelineproef maakte door de gevonden backendfout een generiek profiel in Selected (`RPINF35593313466112026`). Dit herkenbare proefresultaat moet samen met de overige `STW-QA`-data veilig worden opgeruimd.
- [!] CV-upload, documenten, bibliotheek, downloads, rapportages en exports zijn nog niet end-to-end goedgekeurd.
- [!] De klassieke export- en documentdownloadlinks gebruiken directe browser-URLs. De backend staat deze routes momenteel zonder authenticatie toe; dit is een beveiligings- en autorisatieblokker die samen met geauthenticeerde blobdownloads per rol moet worden opgelost voordat productieacceptatie mogelijk is.
- [x] De kandidatenexport gebruikt nu een geauthenticeerde blobdownload en de kandidaat-exportendpoint is niet meer publiek toegestaan. Build en backendcompile slagen.
- [x] De beveiligde kandidatenexport is live als Excel-download bewezen met de bestaande ADMIN-sessietoken.
- [~] Klant-, contact-, opportunity-, partner- en medewerkerexports gebruiken nu dezelfde geauthenticeerde blobdownload en hun specifieke publieke backenduitzonderingen zijn verwijderd. Build en backendcompile slagen; live downloads en rapportage-/categorieexports blijven open.
- [x] Klassieke directe document-, Excel- en CSV-links worden centraal onderschept en met de sessietoken als blob gedownload; de brede publieke backenduitzonderingen voor deze routes zijn verwijderd. Dit voorkomt regressies in oudere detailtabs terwijl de endpoints gesloten blijven voor anonieme aanvragen.
- [!] Het e-mailadres is op de talentkaart zichtbaar en bij bewerken verplicht gemaakt, maar de browser-a11yweergave rapporteert voor het bewerkveld nog geen beginwaarde. Opslaan is daarom niet muterend uitgevoerd totdat gegevensbehoud aantoonbaar is.
- [~] De login-profielrace is opgelost. Axios heeft nu één centrale, null-safe 401-afhandeling: sessiedata en Redux-auth worden gewist en beschermde schermen gaan met `reason=session-expired` terug naar login; offline fouten zonder HTTP-response veroorzaken geen interceptor-crash meer. Rollen/rechten en uitloggen zijn nog niet volledig per rol live bewezen.
- [!] De volledige legacy-lintcontrole faalt nog met 16.618 bestaande fouten. De in deze fase toegevoegde regressietests slagen, maar de lintbaseline is nog geen releasekwaliteit.
- [!] De productiebuild bevat nog zeer grote bundles (grootste circa 4,9 MB ongecomprimeerd); code-splitting en performanceacceptatie blijven open.

## Live pre-demo audit — 4 september 2026

Uitgevoerd op de lokale SelectionToWork-frontend tegen de actieve RDM-backend.

### Geslaagd

- Login en ingelogde sessie; 24 hoofdroutes openen zonder crash of terugval naar login.
- Desktopcontrole op 24 routes en responsive controle op 15 kritieke routes op tablet en telefoon.
- Mobiele sidebar opent en sluit; documentbrede overflow op `/requirement` is gecorrigeerd.
- Herkenbare demoklant aangemaakt, geopend en na payloadcorrectie succesvol bewerkt.
- Herkenbare demokandidaat aangemaakt, geopend en via een succesvolle backend-update bewerkt.
- Verlofaanvraag met herkenbare testdata aangemaakt, geopend en bewerkt.
- De eerder aangemaakte lege testtaak is verwijderd.
- Beheerpagina's `/organization`, `/rules`, `/permissions`, `/categoryTab` en `/recruite` laden in dezelfde shell en stijl.

### Blokkeert volledige demo-goedkeuring

- De Recruitment 2.0-vacaturelijst toont 0 vacatures terwijl het dashboard 2 open requirements en 8 posities toont. Hierdoor konden vacature-detail en pipeline niet end-to-end worden getest.
- Taak- en afspraakformulieren hebben geen beschikbare type-opties (`No options`), waardoor aanmaken niet mogelijk is.
- De contactpersoonflow gaf bij de eerste live test backendfouten. De payload en foutafhandeling zijn gecorrigeerd, maar de backendaanvraag bleef bij hertest hangen en vereist backendonderzoek/herstart en een nieuwe hertest.
- CV/documentupload wordt in Recruitment 2.0 expliciet nog doorgestuurd naar de klassieke Candidate-flow; upload/download, bibliotheek, rapportage-export en overige exports zijn niet end-to-end goedgekeurd.
- De beheerpagina's laden, maar muterende beheeracties zijn bewust niet uitgevoerd omdat die gedeelde organisatieconfiguratie wijzigen.

Conclusie: geschikt voor een begeleide visuele walkthrough van dashboard, relaties, talent en verlof. Nog niet geschikt om als volledig functioneel gelijkwaardig aan de oorspronkelijke RDM-omgeving te presenteren.

## 1. Toegang en algemene navigatie

- [x] Loginpagina visueel vernieuwd met heldere veldlabels, herkenbare verlopen-sessiemelding en consistente kaartstijl. Desktop en 390px telefoon live gecontroleerd; wachtwoord en OTP/codewerking zijn niet gewijzigd.
- [x] Loginopmaak: 43 tests, gerichte ESLint-controle en productiebuild geslaagd. Bestaande waarschuwingen over grote chunks en gemengde imports blijven aanwezig.
- [x] Inloggen met OTP en token
- [ ] Uitloggen, opnieuw inloggen, ongeldig/verlopen token en wachtwoord vergeten
- [ ] Wachtwoord wijzigen
- [x] Desktopnavigatie in- en uitklappen
- [x] Mobiele navigatie openen en sluiten
- [ ] Taal, notificaties en profielmenu
- [ ] Snelle acties: vacature, talent, klant, taak en afspraak

## 2. Overzicht (`/dashboard`)

- [~] Dashboard laden met backendgegevens
- [ ] Alle vaste perioden en vrij datumbereik
- [ ] Open requirement openen
- [ ] Links naar talent, requirements, opportunities en rapportages
- [ ] Laad-, lege en foutstatus

## 3. Recruitment 2.0

### Vacatures

- [~] Lijst en echte records laden; zoeken, filteren en pagineren nog volledig hertesten
- [ ] Toevoegen met validatie, opslaan en terugvinden
- [~] Detail en workflowkoppeling laden; bewerken, status en sluitdatum nog muterend hertesten
- [ ] Deactiveren/verwijderen en herstellen

### Talent

- [~] Lijst, zoeken en klassieke-poolfallback live bewezen; filteren en pagineren nog volledig hertesten
- [x] Toevoegen, detail en bewerken
- [ ] Skills, CV/document, opleiding, training en werkervaring
- [x] Aan vacature koppelen en door fasen verplaatsen live bewezen met `STW-QA Pipeline 20260911`
- [ ] Status, beschikbaarheid en eigenaar

### Workflow en pipeline

- [x] Pipeline per vacature en talent/stages laden, kandidaat in Drop koppelen en naar Selected verplaatsen live bewezen
- [ ] Workflow/fasen toevoegen, ordenen, bewerken en verwijderen
- [ ] Taken en SLA per fase
- [ ] Concept opslaan, laden en resetten

### Relaties

- [x] Klanten: lijst, toevoegen, detail en bewerken
- [~] Contacten: toevoegen en koppelen live bewezen; algemene lijst/detail/bewerken nog open
- [ ] Opportunities: lijst, toevoegen, detail, bewerken en eigenaar
- [ ] Vendors: lijst, toevoegen, detail en bewerken
- [ ] Documenten, notities, koppelingen, deelrechten en eigenaarschap

### Recruitmentbeheer

- [ ] Skills zoeken, toevoegen, bewerken en verwijderen
- [ ] Workflows en masterdata laden/wijzigen
- [ ] Recruitmentinstellingen opslaan en herladen

## 4. Klassieke recruitmentmodules

### Requirements (`/requirement`)

- [ ] Lijst, zoeken, filteren en weergave wisselen
- [ ] Detail; kandidaten aanbieden, selecteren en afwijzen
- [ ] Voortgang/status, eigenaar en export

### Kandidaten (`/candidate`)

- [~] Lijst, tabel en mobiele horizontale scroll
- [ ] Zoeken op naam/e-mail en skills; kleur/status/verwijderd/blacklist
- [ ] Toevoegen, bewerken, mailen, delen, importeren en exporteren
- [ ] Detail: notities, documenten en activiteiten
- [ ] Opleiding, training, werkervaring, bank en skills
- [ ] Gesprek, taak en afspraak vanuit kandidaat

### Recruitmentconfiguratie (`/recruite`)

- [ ] Processen en fasen laden/toevoegen/bewerken/verwijderen
- [ ] Taken en approvals per fase
- [ ] Publicatiekoppelingen en geavanceerde instellingen

## 5. Dagelijks werk

### Planner (`/planner`)

- [~] Moderne en responsive kalenderweergave
- [ ] Vandaag/vorige/volgende en maand/week/dag/agenda
- [ ] Item openen en taak/gesprek/afspraak aanmaken of bewerken

### Gesprekken (`/call`)

- [~] Lijst en lege status laden; toevoegformulier opent zonder crash
- [ ] Zoeken, filteren en volledige validatie
- [ ] Bewerken, verwijderen en koppeling met kandidaat/contact

### Taken (`/task`)

- [~] Lijst en toevoegformulier laden; verplichte naam/type/tijden toegevoegd
- [x] Eerder aangemaakte lege testtaak verwijderd
- [x] Taaktype `STW-QA Taaktype 20260911` is live beschikbaar en taak `STW-QA Taak 20260911` is opgeslagen en herladen
- [ ] Zoeken, filteren, toewijzen en plannen
- [ ] Prioriteit/status, bewerken en verwijderen

### Afspraken (`/event`)

- [~] Lijst, lege status en toevoegformulier laden
- [x] Afspraaktype `STW-QA Afspraaktype 20260911` is live beschikbaar
- [x] Datum/tijdopslag gerepareerd: `STW-QA Afspraak datumfix 2 20260914` herlaadt als 14-09-2026 16:00 in plaats van `Invalid Date`
- [ ] Zoeken, filteren en formulier valideren met datum/tijd/adres/deelnemers
- [ ] Bewerken, verwijderen en kalenderkoppeling

### Bibliotheek (`/library`)

- [ ] Mappen/documenten laden
- [ ] Uploaden, openen, downloaden, hernoemen/verplaatsen en verwijderen

## 6. Mens & organisatie

### Medewerkers (`/employees`)

- [~] Lijst en mobiele tabel
- [ ] Zoeken, filteren, toevoegen en exporteren
- [ ] Detail, bewerken, intern/extern en suspend-status
- [ ] Contract, salaris, bank, opleiding, training en documenten
- [ ] Verwijderen/herstellen met testdata

### Kilometers (`/mileage`)

- [~] Lijst en lege status laden; invoerregels worden nu één keer als complete aanvraag verzonden
- [~] Toevoegen valideert datum, klant, vertrekpunt, bestemming en afstand; bewerken/verwijderen nog testen
- [ ] Goedkeuring en kilometerinstellingen

### Declaraties (`/expense`)

- [~] Toevoegen valideert datum, type, klant, omschrijving en positief bedrag en verzendt de aanvraag één keer
- [ ] Lijst/filter; bewerken en verwijderen
- [ ] Bewijs/document en goedkeuringsstatus

### Feestdagen (`/holiday`)

- [~] Lege lijst en geregistreerd-aantal laden
- [~] Toevoegformulier openen en annuleren; opslaan nog niet uitgevoerd
- [ ] Bewerken, activeren/deactiveren en verwijderen
- [~] Tabletstijl hersteld; mobiel en breed desktop nog hertesten

### Verlof (`/leave`)

- [x] Saldo, lege lijst en aanvraagvenster laden
- [~] Verplichte reden valideert; opslaan, overlap, halve dag en vervanger nog testen
- [ ] Bewerken/intrekken en goedkeuren/afwijzen
- [~] Tabletstijl en aanvraagvenster hersteld; mobiel en breed desktop nog hertesten
- [x] Saldo wordt in dagen berekend; afgewezen verlof telt niet mee en de zichtbare balans wordt niet negatief
- [x] Aanvragen zonder geconfigureerd saldo worden vóór opslag geweigerd met een duidelijke foutmelding; live bevestigd zonder extra verlof- of taakrecord
- [~] De lokale organisatie heeft nog maximum 0; een succesvolle aanvraag vereist later een expliciete zakelijke verlofregel

## 7. Inzicht

### Rapportages (`/reports`)

- [x] Visuele herwerking: pagina heeft titel, toelichting en een duidelijke startkaart in plaats van een leeg vlak; filters benutten de beschikbare breedte. Live gecontroleerd op de normale browserbreedte en 390px telefoon.
- [x] Requirements-keuze opent ook op telefoon. De rapporttabel behoudt leesbare kolombreedtes en horizontale scrolling; dezelfde instelling is toegepast op Selected. Geen mutatie van rapportgegevens.
- [ ] Dit is een visuele controle; de live download en de echte organisatierapportage blijven open.
- [~] Responsive filterbalk
- [ ] Eigen, verkoop- en organisatierapport
- [ ] Type/subtype, perioden, tabel/grafiek en export
- [~] De rapportagecontainer initialiseert nu een geldige dagperiode wanneer nog geen periode in Redux staat en de optie `Requirements` rendert weer het bijbehorende rapport (voorheen naamverschil `Requirement`/`Requirements`). Requirements en Selected hebben nu echte PDF-, Excel- en CSV-exports van de zichtbare dataset in plaats van lege knoppen en een foutieve `expense`-URL; live downloadbewijs blijft open.

### Publiceren en aanvragen

- [ ] `/publish`: lijst, zoeken, filteren, status, openen en exporteren
- [ ] `/demand`: roltoegang, lijst en detail

## 8. Beheer

### Instellingen (`/setting`)

- [~] Moderne kaartopmaak
- [ ] In-app- en pushmeldingen wijzigen en herladen

### Organisatie (`/organization`)

- [~] Organisatiegegevens laden (`Local Test Organization`); muterende organisatie-instellingen bewust niet gewijzigd
- [ ] E-mail, VoIP, integraties, schedulers, compliance en externe toegang
- [~] Tabletindeling hersteld; mobiel en breed desktop nog hertesten

### Rechten (`/permissions`)

- [~] Rechtenmatrix laadt voor de ingelogde admin; wijzigingen bewust niet uitgevoerd zonder zakelijke keuze

### Regels (`/rules`)

- [ ] SLA, matrix en meldingsregels
- [ ] Toevoegen/bewerken en validatie
- [ ] E-mail- en notificatietemplates
- [~] Tabletindeling en formulierbreedte hersteld; verouderde icon-imports uit alle regelformulieren verwijderd
- [ ] Mobiel en breed desktop nog hertesten
- [~] Verlof-/kilometerregelformulier laadt; organisatiebrede waarden bewust niet gewijzigd

### Templates (`/template`)

- [ ] Lijst; toevoegen, bekijken, bewerken en verwijderen

### Categorieën (`/category`, `/categoryTab`)

- [~] Hoofdnavigatie en sector-tab laden; lege sectorlijst wordt nu correct afgehandeld
- [ ] Categorie, rol, afdeling, functie, sector en documenttype beheren
- [ ] Validatie op dubbele/lege waarden
- [~] Tabletindeling hersteld; mobiel en breed desktop nog hertesten

## 11. Live bewijs 14 september 2026

### Aanvullende downloadcontrole 15 september 2026

### Backendverificatie 21 september 2026

- [x] Na lokale backend-/frontendherstart opnieuw ingelogd: dashboard toont live 2 requirements en 8 posities. Navigatie naar Reports behoudt de sessie; Organization toont de expliciete beschikbaarheidsmelding zonder voorbeeldpersonen.
- [ ] De organisatiepagina doet bewust nog geen rapportaanvraag. Deze UI-controle bewijst daarom niet de geauthenticeerde backendtoegang of organisatiegrens met de huidige gebruikerssessie.

- [x] Lokale dev-backend herstart met actuele code en `spring.jpa.hibernate.ddl-auto=none`; readiness bereikt. HTTP `/` geeft 200; anonieme aanvraag op organisatierapport geeft 401. Geen productiepublicatie of schema-update uitgevoerd.
- [ ] Geauthenticeerde live organisatie-/rolcontrole vereist opnieuw inloggen. De 401-proef bewijst alleen het weigeren van anonieme toegang.

- [x] Organisatiegrens toegevoegd aan `/api/v1/recruitment/org/reports/{orgId}`: organisatie uit de ondertekende token moet overeenkomen met het route-ID. Ontbrekende/ongeldige authenticatie wordt geweigerd; een andere of ontbrekende organisatieclaim geeft 403.
- [x] Maven compile/test geslaagd: 6 tests, 0 fouten. Inclusief controllercontrole die bewijst dat de rapportservice niet wordt aangeroepen voor een andere organisatie. De tests gebruiken geïsoleerde testdubbels, geen databasewijzigingen.
- [ ] Deze backendcorrectie is nog niet live geverifieerd of via een herstart geactiveerd. Datumfiltering en roltoegang binnen dezelfde organisatie blijven open; frontend-organisatierapportage blijft daarom niet beschikbaar.
- [x] De eerder lopende frontendbuild eindigde succesvol (5m04s). Live downloadacceptatie en een volledige productieachtige hertest blijven open.

- [x] Rapportperioden gecorrigeerd: Today/Yesterday omvatten hele kalenderdagen; Last 7/30 days omvatten inclusief vandaag exact 7/30 dagen; This month begint op de eerste dag en Last month omvat de volledige vorige maand. Tests dekken september, jaarwisseling en schrikkelfebruari.
- [x] Vrij datumbereik gebruikt hele dagen; onvolledige invoer wordt niet verstuurd en wissen is uitgeschakeld om een null-range-crash te voorkomen.
- [x] 29 tests in 8 bestanden geslaagd, inclusief CSV-downloadactie met bestandsnaam, inhoud, linkklik en uitgestelde blobopruiming. Browseropslag blijft hiervan onafhankelijk te bewijzen.
- [!] Organisatierapport is nog niet functioneel. De misleidende `AllData`-placeholder en hardcoded personen Samli/priya zijn verwijderd; het scherm meldt expliciet dat organisatietoegang en datumfiltering nog moeten worden afgerond. Dit is geen vervanging voor functionele acceptatie.
- [!] Backendonderzoek: `/api/v1/recruitment/org/reports/{orgId}` accepteert geen start-/einddatum; de controller controleert alleen de Bearer-prefix en niet het aangevraagde organisatie-ID tegenover de ingelogde gebruiker. Toegang moet verder worden onderzocht en gehard vóór aansluiting.
- [x] Reports.jsx verdraagt nu ontbrekende fiscalMapper. Na deze schermcorrecties blijven alle 43 tests groen; live controle en een definitieve build van het complete checkpoint blijven open.
- [x] PrivateRoute leest de ruwe token zonder JSON.parse. AuthReducer en PrivateRoute lezen gebruikersgegevens via een fouttolerante helper; ongeldige JSON, verkeerde datatypen en ontbrekende waarden crashen deze leesstappen niet meer. Fiscale initialisatie vereist een aanwezige fiscalMapper.
- [x] 43 tests in 9 bestanden geslaagd, inclusief 14 sessieleestests. Dit bewijst geen tokenvaliditeit of volledige rol-/sessieverloopacceptatie; die blijven open.
- [x] Productiebuild van checkpoint 114a470 geslaagd in 5m58s, inclusief de eerdere rapportcomponentcorrecties. Bekende chunkwaarschuwingen blijven aanwezig. De daaropvolgende sessiewijzigingen zijn nog niet opnieuw productiegebouwd of live per rol getest.

- [x] Requirements/Selected: dataset en laadindicator volgen nu dezelfde USER+Recruiter-conditie als de backendaanvraag. Voorheen las een ADMIN in afdeling Recruiter een andere dataset dan de opgehaalde salesdataset.
- [x] Exporticonen vervangen door ondersteunde React-iconen; zichtbaar bevestigd in de live Requirementspagina. Bestaande 25 tests blijven groen; deze tests zijn geen volledige rol-/componentacceptatie.
- [ ] CSV-klik levert geen nieuwe geregistreerde browserfout op, maar geen download-event of requirements-report-bestand in de standaard Downloads-map. Oorzaak nog niet vastgesteld; export blijft open. De laatste twee rapportcomponentwijzigingen zijn nog niet opnieuw productiegebouwd.

- [x] Downloadhelper beperkt geauthenticeerde verzoeken tot de ingestelde API-origin (inclusief protocol en poort); redirects worden geweigerd. Fouten worden zichtbaar gemeld.
- [x] Automatische regressiecontrole: 7 testbestanden, 23 tests geslaagd, inclusief externe origins, ontbrekende sessie en geweigerde downloads.
- [x] Exportinhoud aanvullend getest: ook lege CSV/Excel behoudt kolomkoppen; CSV neutraliseert formuletekst en ontsnapt komma's. Totaal 25 tests geslaagd; gerichte ESLint-controle op de vier gewijzigde bron-/testbestanden slaagt.
- [~] Live hertest na de exportcorrectie: Requirementsrapport opent met lege tabel; CSV-knop aanwezig en aangeklikt, maar opnieuw geen download-event binnen 10 seconden. Geen downloadgoedkeuring afgeleid uit de inhoudstests.
- [x] Productiebuild van de download-/exportcorrecties op 15 september geslaagd in 2m20s. Bestaande waarschuwingen over grote chunks (maximaal circa 4,94 MB), gemengde imports en verouderde browserdata blijven open.
- [ ] Rapportexport: de browserdownload kon nog niet worden bevestigd; een download-event wachtte tevergeefs. Export is daarom niet live goedgekeurd.
- [ ] Document-upload/download en autorisatie tussen organisaties blijven releasecontroles. Deze helpertests bewijzen geen backendautorisatie of volledige moduledekking.

- [x] Dashboard: 2 open requirements en 8 posities.
- [x] Klassieke `/requirement`: 2 unieke requirements na herladen; paginering/reset dedupliceert nu op recruitment-ID.
- [x] Recruitment 2.0 `/recruitment-workspace/vacatures`: 2 vacatures, 8 posities en beide met workflow.
- [x] Vacaturedetail REQ-002 laadt na herstel van de lokale backend en toont 3 gekoppelde profielen en de stages Drop/Selected.
- [x] Kandidaat `STW-QA Pipeline 20260911` toont REQ-002/Hiring in de recruitmenthistorie en staat in Selected.
- [x] Klant `STW-QA Klant 20260911` toont gekoppeld contact `STW-QA Contact 20260911`.
- [x] API-aanroepen van Recruitment 2.0 hebben een time-out van 15 seconden; workspacegegevens worden per sessie gedeeld om dubbele zware laadgolven te voorkomen.
- [x] Volledige geautomatiseerde testset: 3 testbestanden, 9 tests geslaagd.
- [x] Productiebuild geslaagd op 14-09-2026; resterende waarschuwingen betreffen chunkgrootte en bestaande dynamische/statische imports.
- [x] Hardcoded Google Maps-sleutels verwijderd; optionele `VITE_GOOGLE_MAPS_API_KEY` staat in de voorbeeldconfiguratie.
- [x] `/library` is de vaardighedenbibliotheek (geen documentmappen): live aanmaken en bewerken is bewezen met `STW-QA Bibliotheekvaardigheid`; de frontend wacht nu op de backendrefresh en sluit bewerken pas na succes. Verwijderen bestaat in deze klassieke module niet.
- [~] Kandidaat > Documenten laadt live en toont een geldige lege lijst. Niet-afbeeldingsuploads behouden nu hun oorspronkelijke bestandsformaat in plaats van een niet-transparant `.gz`-bestand; de kandidaatdownload gebruikt de geauthenticeerde blobhelper. De browserbestandskiezer kon in deze testrun niet worden geopend, dus upload/download blijft nog live te bewijzen.
- [!] Twee oudere STW-QA-afspraken met foutieve datum en één generiek foutief STW-QA-pipelineprofiel moeten tijdens de expliciete opruimfase worden verwijderd.
- [x] Verlofbackend dwingt ingelogde medewerker, saldo, geldige periode en geen overlap af; lokale saldo-0 test gaf HTTP 400 en liet de bestaande lijst ongewijzigd.

## 9. Dwarsdoorsnijdend

- [ ] Laden, lege resultaten en API-fouten per moduletsoort
- [ ] Zoeken wissen en filters resetten
- [ ] Tabellen: sorteren, pagineren, selecteren en scrollen
- [ ] Modals/drawers: sluiten, annuleren, valideren en opslaan
- [ ] Begrijpelijke succes- en foutmeldingen; geen gegevensverlies
- [ ] Desktop 1440 px, tablet 768 px en mobiel 390 px
- [ ] Toetsenbordfocus, labels, directe URL en browser-terugknop
- [ ] Zichtbaarheid en acties per gebruikersrol

## 10. Bevindingen en opgeloste blokkades

### Live hertest 22 september 2026

- [x] Lokale backend opnieuw gestart met de actuele dev-code. De ingelogde sessie blijft behouden bij `/candidate` (4 kandidaten), `/employees` en bij het openen van het kandidaat-aanmaakformulier zonder cv.
- [x] Backend retourneert voor een ingelogde organisatie zonder sectoren nu `200 []` in plaats van een misleidende `401`. Gerichte backendtests: 5 geslaagd. Frontend vraagt bij een leeg cv-resultaat geen e-mailvalidatie meer voor `undefined` aan.
- [x] Kandidaat- en medewerkeraanmaakvensters en de cv-keuze zijn op een tabletviewport visueel hertest en breder/leesbaarder gemaakt; select-plaatsaanduidingen staan weer in de invoervelden. Cv-upload is nog niet met een echt bestand bewezen.
- [x] Frontendregressieset: 48 tests in 11 bestanden geslaagd. Productiebuild inclusief de laatste formulieraanpassingen geslaagd in 1m34s; waarschuwingen over grote chunks en gemengde imports blijven staan.
- [!] Het kandidaatformulier bevat nog legacy-veldhoogtes en een interne scrollbalk. Desktop en telefoon, bewerken en volledige CRUD-opslag zijn nog niet visueel en functioneel goedgekeurd.
- [!] De sessie was door eerdere foutieve `401`-antwoorden gewist. Deze specifieke backendroutes zijn live hersteld, maar een volledige controle van alle routes, rollen en sessieverloop ontbreekt.
- [!] CV/documentuploads, downloads, rapportexport, alle klassieke modules en geïsoleerde `STW-QA`-opruiming blijven releasecontroles. Dit is nog niet production-ready.

- [x] Verlof: de knop Add wisselde naar een leeg tabblad. De knop opent nu het echte aanvraagvenster.
- [x] Verlof: reden is nu verplicht en het venster sluit pas na een geslaagde opslag.
- [x] Gesprekken: het toevoegvenster liet de hele pagina crashen doordat kandidaatdata geen lijst was. De keuzelijst normaliseert het antwoord en gebruikt nu de juiste kandidaten-URL.
- [x] Taken: lege taken worden vanaf nu tegengehouden door verplichte naam, type, starttijd en eindtijd.
- [x] Klanten: de bestaande verplichte-naamcontrole is opnieuw ingeschakeld en de dubbele categorie-beginwaarde is verwijderd.
- [x] Klanten: ook in het bewerkformulier is de dubbele categorie-beginwaarde verwijderd.
- [x] Opportunities: een meegegeven einddatum wordt bij aanmaken niet langer overschreven door vandaag.
- [x] Opportunities vanuit klanten/contacten: einddatums blijven behouden en het gekozen contact wordt niet meer door het klantnummer vervangen.
- [x] Opportunitybewerking: conflicterende veldopmaak samengevoegd zodat de toegewezen-gebruikerkeuze consistent rendert.
- [x] Requirementbewerking: beschikbaarheidsdatum wordt nog maar één keer en met een geldige terugvalwaarde ingesteld.
- [x] Recruitmenttabellen: dubbele opportunity- en gebruikerskoppelingen verwijderd zonder de gebruikte gegevensbron te wijzigen.
- [x] Taken: het bewerkverzoek bevat elke status-, prioriteit- en datumwaarde nog maar één keer.
- [x] Kilometers: onvolledige regels worden tegengehouden en meerdere regels veroorzaken niet langer dubbele opslagaanvragen.
- [x] Declaraties: verplichte gegevens en een positief bedrag worden gecontroleerd; meerdere regels veroorzaken niet langer dubbele opslagaanvragen.
- [x] Relatiekeuzes: afwijkende of lege backendantwoorden worden als lege lijst verwerkt in plaats van het formulier te laten crashen.
- [x] Kandidaten: dubbele beginwaarden en de dubbele laadfunctie in het bewerkformulier zijn verwijderd.
- [x] Kandidaten: dubbele formulierattributen en de dubbele opleidingsvalidatie zijn verwijderd.
- [x] Regels: imports verwijderd die niet meer door de gebruikte Ant Design-versie worden aangeboden.
- [x] Medewerker- en profielbewerkingen: ongebruikte imports van een niet meer beschikbare Ant Design-component verwijderd.
- [x] Medewerkerhistorie en adresvelden: dubbele datum-, label- en stijlwaarden verwijderd.
- [x] Partners delen: de gebruikerslijst leest nu uit dezelfde partnerstatus die door de ophaalactie wordt gevuld.
- [x] Kandidaatfilters en activiteitenvenster: conflicterende stijlwaarden verwijderd.
- [x] Categorieën: een organisatie zonder sectoren toont nu een geldige lege lijst in plaats van “We are unable to load data”.
- [x] De productiebuild slaagt.
- [!] De bestaande code bevat nog veel waarschuwingen over dubbele velden/attributen en verouderde componenten. Deze zijn vastgelegd als technische opschoningsronde; ze blokkeren de build momenteel niet.
- [!] Eén lege taak, aangemaakt tijdens het aantonen van de validatiefout, moet nog na expliciete toestemming worden verwijderd.

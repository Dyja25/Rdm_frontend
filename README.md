# RDM Frontend v2

Zelfstandige frontend voor de bestaande RDM-backend. De huidige RDM-applicatie is als functionele basis overgenomen, inclusief Recruitment 2.0. Hierdoor blijven bestaande modules, routes, Redux-flows en API-contracten beschikbaar terwijl de interface stapsgewijs wordt omgebouwd naar één consistente Recruitment 2.0-werkomgeving.

## Lokaal starten

1. Neem uitsluitend de niet-geheime configuratiewaarden uit de bestaande lokale omgeving over naar een eigen `.env`.
2. Start de bestaande RDM-backend op `http://localhost:3000`.
3. Installeer zo nodig met `npm install --legacy-peer-deps`.
4. Start met `npm run dev`.

Geheimen en de oorspronkelijke `.env` zijn bewust niet naar dit project gekopieerd.

## Migratiestrategie

- Functionele continuïteit eerst: bestaande backendacties en payloads blijven behouden.
- Recruitment 2.0 is de referentie voor navigatie, paginaopbouw, tabellen, formulieren en gecombineerde acties.
- Een module is pas gereed na vergelijking met de oude RDM-flow en een live backendtest voor lezen én muteren.
- Bekende beperkingen worden bijgehouden in `RDM_V2_MIGRATION_ROADMAP.md`.

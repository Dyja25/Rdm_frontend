# RDM UI Modernization - Increment 1

## Scope
Deze increment houdt React + Vite + Ant Design aan. Er zijn geen API-calls, Redux-actions, reducers, routes of backend payloads aangepast.

## Aangepast

### Nieuwe design foundation
- `src/Theme/tokens.js`
  - Centrale CRM design tokens toegevoegd voor kleur, spacing, radius, schaduw en typography.
  - Ant Design 5 token mapping toegevoegd via `createAntdTheme()`.

- `src/styles/modern-crm.css`
  - Globale moderne CRM styling toegevoegd.
  - AntD buttons, cards, tables, inputs, selects, modals en drawers krijgen moderne radius/borders/shadows.

### Theme integration
- `src/Containers/Main/MainApp.jsx`
  - `ThemeProvider` nu daadwerkelijk aangesloten.
  - `ConfigProvider` toegevoegd voor Ant Design token styling.
  - Sidebar/header basis gemoderniseerd.
  - Department/role badges vervangen door moderne badges.

- `src/Containers/Settings/Theme/Theme.jsx`
  - Bestaande light/dark theme exports gekoppeld aan nieuwe tokens.

### Layout wrappers
- `src/Components/UI/Layout/ApplicationWrapper.jsx`
- `src/Components/UI/Layout/NavbarWrapper.jsx`
- `src/Components/UI/Layout/LayoutWrapper.js`
  - Basislayout gemoderniseerd met lichte CRM-background, 64px header en moderne borders.

### Nieuwe herbruikbare UI patterns
- `src/Components/UI/Patterns/PageContainer.jsx`
- `src/Components/UI/Patterns/PageHeader.jsx`
- `src/Components/UI/Patterns/DataCard.jsx`
- `src/Components/UI/Patterns/FilterBar.jsx`
- `src/Components/UI/Patterns/ResponsiveTableWrapper.jsx`
- `src/Components/UI/Patterns/FormSection.jsx`
- `src/Components/UI/Patterns/EmptyState.jsx`
- `src/Components/UI/Patterns/index.js`

### Dashboard als referentie
- `src/Containers/Dashboard/Dashboard.jsx`
  - Dashboard ingepakt in nieuwe `PageContainer`, `PageHeader` en `DataCard` patterns.
  - Oude 130%-breedte layout vervangen door responsive CSS grid.

## Niet aangepast
- Geen backend.
- Geen API endpoints.
- Geen Redux logic.
- Geen routes.
- Geen CRUD payloads.
- Geen Customer/Contact/Opportunity/Candidate module refactor.
- Geen UI libraries verwijderd.

## Testadvies
1. `npm install --legacy-peer-deps`
2. `npm run dev`
3. Login testen.
4. Dashboard visueel beoordelen.
5. Customer/Contact/Opportunity kort openen om te checken dat globale styling niets breekt.

## Volgende increment
Na review van Dashboard:
1. Customer list/detail
2. Contact list/detail
3. Opportunity list/detail
4. Candidate list/detail

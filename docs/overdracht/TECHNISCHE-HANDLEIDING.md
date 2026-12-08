# RDM frontend v2 lokaal starten

Gebruik Node.js 22.12 of hoger binnen versie 22 en npm. Voer de volgende opdrachten uit vanuit de root van deze repository.

1. Installeer de vastgelegde dependencies met `npm.cmd ci --legacy-peer-deps`.
2. Neem voor de lokale configuratie [.env.example](../../.env.example) als voorbeeld. Stel `VITE_RDM_API_ORIGIN` en `VITE_RDM_API_BASE_URL` in voor de afgesproken testomgeving. De backend moet de frontend-origin toestaan. De analyticsservice is apart configureerbaar. Vite-variabelen worden zichtbaar in de browser.
3. Start de frontend met `npm.cmd run dev` en open het adres dat Vite toont.
4. Draai `npm.cmd test` voor de frontendtests en `npm.cmd run build` voor de productiebuild. De build staat in `dist/`. Met `npm.cmd run preview` kun je de gebouwde frontend openen.

De build kan zonder backend worden uitgevoerd. Voor de ketentest zijn de juiste backend, testdata en een testaccount nodig. Beheer echte instellingen buiten Git.

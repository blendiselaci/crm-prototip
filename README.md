# crm-prototip

Prototip i klikueshëm i një platforme CRM për konsulencë dhe grante. Ndërfaqja është në shqip dhe të gjitha të dhënat janë shembuj.

## Nisja

Kërkohet [Node.js](https://nodejs.org). Nuk ka paketa për instalim.

```
node server.js
```

Shfletuesi hapet vetë, zakonisht te http://127.0.0.1:3000. Për portë tjetër: `node server.js 4000`.

- Windows: klikim i dyfishtë te `start-windows.bat`
- Mac: klikim i dyfishtë te `start-mac.command`
- Pa server: hapni `index.html` direkt në shfletues

## Çfarë përmban

- **CRM i brendshëm:** bizneset, shitjet, detyrat, kalendari, grantet, projektet, partnerët, raportet, përdoruesit
- **Portali i klientit:** grantet, kërkesat, dokumentet, kontratat, abonimi, mesazhet
- **Portali i partnerit:** kodi dhe lidhja e referimit, klientët e referuar, komisioni

Roli ndërrohet nga menyja "Shiko sistemin si".

## Kufizimet

- Nuk ka hyrje me fjalëkalim, databazë ose kopje rezervë. Rolet vetëm tregojnë si do të funksiononte qasja dhe nuk i mbrojnë të dhënat.
- Ndryshimet ruhen vetëm në shfletuesin tuaj (`localStorage`).
- Mesazhet, pagesat dhe nënshkrimet nuk janë reale. Nga dokumentet ruhet vetëm emri.
- Mos futni të dhëna reale të klientëve.

## Skedarët

- `index.html`: i gjithë prototipi (HTML, CSS dhe JavaScript)
- `server.js`: serveri lokal

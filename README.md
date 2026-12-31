# STAR SMP Website

Public website for the STAR SMP Minecraft server.

## Requirements

- Node.js 20 or newer
- npm

## Local development

```powershell
npm install
npm run dev
```

The site is available at `http://localhost:3000`.

## Production build

```powershell
npm run build
npm run preview
```

The production files are generated in `website/`. Upload the contents of that folder to any static host, or drop the folder into Netlify/Vercel.

## Configuration

Server addresses, Bedrock port, store URL, Discord, and YouTube links are centralized in `src/data/smpData.ts` under `SERVER_INFO`.

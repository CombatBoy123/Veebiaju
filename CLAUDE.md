# Veebiaju koduleht

CRO-büroo Veebiaju koduleht. Ainus äriline eesmärk: Eesti e-poe või B2B-ettevõtte otsustaja tellib etalon-auditi või broneerib 20-minutilise kõne.
Ülesanne, etapid ja vastuvõtukriteeriumid on failis `claude-code-prompt.md` (kohalik, git'ist väljas). Uue seansi alguses loe `DESIGN.md` ja `claude-code-prompt.md` ning jätka esimesest lõpetamata etapist.

## Käsud
- `npm run dev` — arendusserver (http://localhost:4321)
- `npm run build` — tootmisversioon kausta `dist/`
- `npm run check` — `astro check` (TypeScript + Astro)
- `npm run preview` — ehitatud saidi eelvaade

## Reeglid
- Järgi `DESIGN.md`-d rangelt. `DESIGN.md`-d ei muudeta; kui midagi on puudu või vastuolus, peatu ja küsi.
- Värvid, kirjasuurused, vahed ja raadiused tulevad ainult failist `src/styles/tokens.css`; komponentides pole hex-värve ega käsitsi vahesid.
- Kogu tekst, hinnad, KKK ja ettevõtte andmed on failis `src/content/site.et.ts`; komponentides pole kõvakodeeritud teksti.
- Oranž ainult peamisel CTA-l, VSL-i esitusnupul, hero lubaduse fraasil ja garantii „+20%“ juures.
- Astro + TypeScript strict, ilma UI- ja CSS-raamistikuta; interaktiivsus väikeste vanilla-skriptidega.
- Lubatud sõltuvused: astro, @astrojs/check, typescript 6.x (@astrojs/check ei toeta 7.x), @astrojs/sitemap, @astrojs/netlify (majutus: Netlify), @fontsource/{sora,inter,geist-mono}, vanilla-cookieconsent. Muu kohta küsi enne.
- Faktid ainult prompti jaotisest „Äriline sisu“ ja asutajate antud andmetest. Ära leiuta kliente, tsitaate, logosid, hinnanguid ega numbreid.
- Keelatud: võlts-kiireloomulisus, hüpikaknad, exit-intent, automaatne video, karussellid, tumedad sektsioonid.
- Enne nõusolekut ei tehta ühtegi kolmanda osapoole päringut (ka fondid ja video mitte).
- `äriplaan.md` on sisemine taustadokument: sellest ei lähe lehele midagi.
- Ära tee `git push`-i, ära avalda ega deploy'i midagi. Töö käib harus `koduleht`.

## TODO(asutaja)
Puuduv fakt kirjutatakse faili `src/content/site.et.ts` kujul `TODO(asutaja): mis on puudu`. Enne avaldamist asenda kõik: `grep -rn "TODO(asutaja)" src astro.config.ts`.

## Teadlikud otsused
- CTA värv jääb `#EE6A1A` (valge tekst ~3,1:1) — asutaja otsus.
- `--muted` ainult ikoonidele ja ääristele; vormiväljade ääris on `--muted`.
- Logo on `src/assets/veebiaju-logo.svg` (allikas „veebiaju logo 2“); favicon on logo tärnimärk.
- Domeen on `https://veebiaju.ee` (plaanis, pole veel registreeritud — kinnita enne avaldamist); ettevõte pole veel registreeritud.
- `my-clone/` on eraldi tööriist, välistatud git'ist ja `tsconfig`-ist.
- Majutus Netlify: lehed staatilised, `/api/lead` serverifunktsioon; `imageCDN: false` (pildid optimeeritakse buildi ajal).
- Keskkonnamuutujad (`astro:env`): `LEAD_WEBHOOK_URL` (server), `PUBLIC_GA4_ID`, `PUBLIC_CLARITY_ID` — Netlify site settings → Environment variables.

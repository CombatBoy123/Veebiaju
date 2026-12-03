# Veebiaju koduleht

CRO-büroo Veebiaju koduleht. Ainus äriline eesmärk: Eesti e-poe või B2B-ettevõtte otsustaja tellib etalon-auditi või broneerib 20-minutilise kõne.
Ülesanne, etapid ja vastuvõtukriteeriumid on failis `claude-code-prompt.md` (kohalik, git'ist väljas). Uue seansi alguses loe `DESIGN.md` ja `claude-code-prompt.md` ning jätka esimesest lõpetamata etapist.

## Käsud
- `npm run dev` — arendusserver (http://localhost:4321)
- `npm run build` — tootmisversioon: `dist/client` (staatilised lehed) ja `dist/server` (Worker)
- `npm run check` — `astro check` (TypeScript + Astro)
- `npm run preview` — ehitatud saidi eelvaade Cloudflare'i runtime'is (workerd)
- `npx wrangler deploy --dry-run` — Workeri paketi ja seadete kontroll ilma avaldamata

## Reeglid
- Järgi `DESIGN.md`-d rangelt. `DESIGN.md`-d ei muudeta; kui midagi on puudu või vastuolus, peatu ja küsi.
- Värvid, kirjasuurused, vahed ja raadiused tulevad ainult failist `src/styles/tokens.css`; komponentides pole hex-värve ega käsitsi vahesid.
- Kogu tekst, hinnad, KKK ja ettevõtte andmed on failis `src/content/site.et.ts`; komponentides pole kõvakodeeritud teksti.
- Oranž ainult peamisel CTA-l, VSL-i esitusnupul, hero lubaduse fraasil ja garantii „+20%“ juures.
- Astro + TypeScript strict, ilma UI- ja CSS-raamistikuta; interaktiivsus väikeste vanilla-skriptidega.
- Lubatud sõltuvused: astro, @astrojs/check, typescript 6.x (@astrojs/check ei toeta 7.x), @astrojs/sitemap, @astrojs/cloudflare ja wrangler (majutus: Cloudflare Workers), @fontsource/{sora,inter,geist-mono}, vanilla-cookieconsent. Muu kohta küsi enne.
- Faktid ainult prompti jaotisest „Äriline sisu“ ja asutajate antud andmetest. Ära leiuta kliente, tsitaate, logosid, hinnanguid ega numbreid.
- Keelatud: võlts-kiireloomulisus, hüpikaknad, exit-intent, automaatne video, karussellid, tumedad sektsioonid.
- Enne nõusolekut ei tehta ühtegi kolmanda osapoole päringut (ka fondid ja video mitte). Erand: Google’i silt (GTM), vt „Teadlikud otsused“.
- `äriplaan.md` on sisemine taustadokument: sellest ei lähe lehele midagi.
- Ära tee `git push`-i, ära avalda ega deploy'i midagi. Töö käib harus `koduleht`. Haru `main` läheb automaatselt toodangusse (veebiaju.ee): ära merge'i `main`-i ilma asutaja loata.

## TODO(asutaja)
Puuduv fakt kirjutatakse faili `src/content/site.et.ts` kujul `TODO(asutaja): mis on puudu`. Enne avaldamist asenda kõik: `grep -rn "TODO(asutaja)" src astro.config.ts`.

## Teadlikud otsused
- **Avaleht `/` on asutajate B2B-disain (`message.html`) üks-ühele** — asutaja otsus 2026-12-03, erand ülal olevatest disainireeglitest. Fail `src/pages/index.astro`: tekst on lehes endas (KKK ja hinnad JSON-LD jaoks frontmatteris), stiil on eelkompileeritud Tailwind failis `src/styles/b2b-home.css` (allikas `design/b2b/`; uuesti: `npx tailwindcss@3.4.17 -c design/b2b/tailwind.config.cjs -i design/b2b/styles.css -o src/styles/b2b-home.css --minify`; Tailwind pole sõltuvus), kirjad Plus Jakarta Sans ja Playfair Display (`src/assets/fonts/b2b/`), brändioranž `#FF5E00`, tume VSL-riba ja demo-slaidiesitlus on lubatud. Kontrollimata väiteid (99,99%, video pikkus, Veebiaju OÜ, telefon) ei lisata. Vorm saadab `/api/lead`-i (`form: "b2b-etalon-audit"`). Vana `/b2b` suunatakse 301 avalehele. `DESIGN.md` ja ülal olevad reeglid kehtivad endiselt teistele lehtedele (`/privaatsus`, `/aitah`, 404).
- CTA värv jääb `#EE6A1A` (valge tekst ~3,1:1) — asutaja otsus.
- `--muted` ainult ikoonidele ja ääristele; vormiväljade ääris on `--muted`.
- Logo on `src/assets/veebiaju-logo.svg` (allikas „veebiaju logo 2“); favicon on B2B-disaini oranž tärn (`public/favicon.svg`).
- Domeen `https://veebiaju.ee` on Cloudflare'is ja sait on avalik (haru `main`); ettevõte pole veel registreeritud.
- `my-clone/` on eraldi tööriist, välistatud git'ist ja `tsconfig`-ist.
- Majutus Cloudflare Workers (Worker `veebiaju`, seaded failis `wrangler.jsonc`): lehed staatilised, `/api/lead` jookseb Workeris; `imageService: 'compile'` (pildid optimeeritakse buildi ajal). Workers Builds: `main` → `npx wrangler deploy` (toodang), teised harud → `npx wrangler preview` (vajab `wrangler.jsonc`-s plokki `previews`).
- Keskkonnamuutujad (`astro:env`): `LEAD_WEBHOOK_URL` (server) on Workeri Secret (Workers → veebiaju → Settings → Variables and Secrets): Google Apps Scripti veebirakenduse aadress (`integrations/lead-to-email.gs`), mis saadab vormi kõik väljad e-kirjaga aadressile arti@veebiaju.ee; `PUBLIC_GTM_ID`, `PUBLIC_GA4_ID`, `PUBLIC_CLARITY_ID` on buildi muutujad (Settings → Build → Variables). Google Tag Manager (`GTM-5VW72ZB5`, GA4 on konteineris) laaditakse kohe `<head>`-is (asutaja otsus 2026-12-03, `src/components/GoogleTag.astro`) Consent Mode v2 vaikimisi keelatud olekuga: enne nõusolekut küpsiseid ei salvestata (ainult küpsisevabad signaalid), varasem analüütikanõusolek loetakse `cc_cookie`-st juba `<head>`-is; Microsoft Clarity laaditakse endiselt alles nõusoleku järel; kui `PUBLIC_GTM_ID` on olemas, jäetakse `PUBLIC_GA4_ID` kasutamata (üks Google'i silt lehel). Kohalikult `.env`; `npm run preview` loeb Workeri saladusi failist `.dev.vars`, mis peab olemas olema enne buildi.

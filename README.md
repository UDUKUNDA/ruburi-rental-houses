# Ruburi Rental Houses 🏡

> **Ruburi Rental Houses** ni urubuga rwanyamwetegeke (Next.js 14) rw'ibinyabiziga bigenda neza gusa, rwategerejwe ubanyamakuru (tenants) b'Inzu z'okwihaha mu Rwanda.

Uru rubuga ruri mu **Kinyarwanda** kandi rufite ibyishimo byiza byo kumena:
- Ahoreshojye umugambi w'inyuguti (Parallax) + ibimenyetso byo huzuka (Transitions & Motions)
- Imyandikire n'Ibishyirahamwe (Terms & Conditions) ndetse n'**Amasezerano y'ukwihaha (Lease / Contract) ishobora gukurikwa mu kigo cyawe** ngo uzasinyira.
- Kuboneka neza kuri telefono (Mobile-first: Android & iOS) kandi n'kuri kompyuta.
- Amabara y'umbukiro: **Orange**, **Yellow**, **Green**.

---

## Igiciro cy'umubare w'ibikoresho (Tech Stack)

| Igikoresho | Akarokero |
| --- | --- |
| Framework | **Next.js 14** (App Router) |
| UI | **React 18** |
| Styling | **Tailwind CSS 3.4** na palette ya `primary (orange) · accent (yellow) · success (green)` |
| Fonts | Inter + Poppins (next/font/google) |
| Lint | ESLint + `eslint-config-next` |
| Deployment | **Vercel** (ihari isuzuma neza — hari amahanga nka 3 y'ukugena) |

---

## Ubwoko bw'ibice bya rubuga (Project Structure)

```
ruburi-rental-houses/
├── app/
│   ├── layout.js                  # Umusatsi wo ku isura yose (ururimi rw Kinyarwanda, metadata, fonts)
│   ├── page.js                    # Ahabanza: igiciro cyose cyuzuye (Header, Hero, Parallax, Services, Terms, Lease, Footer)
│   ├── globals.css                # Ibitekerezo byo gukora isura + directives za Tailwind
│   └── api/
│       └── download-lease/
│           └── route.js           # API y'ukugena amasezerano (POST → file y'ukwiyandikishaho)
├── components/
│   ├── Header.jsx                 # Urutonde rw'hejuruga (fixed glassy, transition)
│   ├── Hero.jsx                   # Hero: inyuguti n'ibishyiraho CTAs + statistiki
│   ├── Services.jsx               # 6 karete z'amaserivisi zacu n'imenyetso yo huzuka
│   ├── Terms.jsx                  # Amasezerano 3: 12 / 6 / umwezi kumwezi
│   ├── LeaseDownload.jsx          # Fomu yo gusaba contract → ikurikirana neza
│   ├── ParallaxSection.jsx        # Igice cyo cyuma cya Parallax + amagambi trust
│   └── Footer.jsx                 # Hejuru y'ahansi: amakuru, imyandikire, social
├── public/
│   ├── images/
│   │   └── hero-bg.jpg            # Ishusho y'inyuguti ya Hero
│   └── favicon.ico                # Favicon ya rubuga
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── .eslintrc.json
├── .gitignore
└── README.md
```

---

## Ushobora gute kugena urubuga (Getting Started)

### 1. Gukoresheje ibikoresho (Install dependencies)

```bash
npm install
```

### 2. Gukora server yo kugena (Development)

```bash
npm run dev
```

Tangira kuri [http://localhost:3000](http://localhost:3000) ngo urebe rubuga.

### 3. Kugena isura y'ikoranabuhanga (Production build)

```bash
npm run build
npm run start
```

### 4. Kugena amahukuro yo gusukura (Lint)

```bash
npm run lint
```

---

## API yo gukurikira Amasezerano (Lease / Contract Download)

API hari kuri `POST /api/download-lease` maze iri mu **Kinyarwanda** kandi itanga faili `contract-ruburi-<nomero>.txt` ifite ibice 12 by'amasezerano (ibyo usabye muri T&C binyuze mu byanditswe vyose vyo hejuru).

### Ibitekerezo bikenewe (Required)

| Field | Type | Itangazamakuru |
| --- | --- | --- |
| `name` | string | **Amazina yose** y'umunyamwuga (required) |
| `email` | string | **Imeri** (required, isuzumwa) |
| `propertyId` | string | **Nomero y'Inzu** (required) |
| `phone` | string | Telefon (ntibikenewe) |
| `leaseType` | string | `12-month` cyangwa `6-month` cyangwa `month-to-month` |

### Urugero rwa cURL

```bash
curl -X POST http://localhost:3000/api/download-lease \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Mugabo Jean",
    "email":"jean.mugabo@example.rw",
    "phone":"+250 788 123 456",
    "propertyId":"RBR-042",
    "leaseType":"12-month"
  }' \
  -o contract-ruburi-RBR-042.txt
```

Iyo usabye `GET`, API izakora ibisobanuro.

---

## Kwinjiza & Kwimura mu **GitHub** 🐙

Hari ayo mahanga mabyinshi. Dore ibintu ukurikiza:

### Mahanga A — Koresheje GitHub Web UI (Web)

1. **Tangira kuri** [github.com](https://github.com) maze winjire kuri konti yawe.
2. Kanda buto **"New repository"** (+) hejuru y'iburyo.
3.
   - **Repository name:** `ruburi-rental-houses` (cyangwa icyo ushaka, **cykeneye kuba na "Ruburi"**)
   - **Description:** Inzu z'okwihaha ziri myiza — Ruburi Rental Houses, Rwanda
   - **Public** ntibikenewe (kana Private — byakora)
   - **Ntugena** `README`, `.gitignore` cyangwa license (dore tuyozi ijana)
   - Gukena **Create repository**

4. **Gusubiza ku Terminal**, murugo `/Users/ram/ruburi-rental-houses` (aho hari proje) wungurura ibintu:

   ```bash
   # 1) Tangiza git repo niba ntibizabaye
   git init
   git branch -M main

   # 2) Ongera ibintu byose
   git add .

   # 3) Kora commit
   git commit -m "Initial: Ruburi Rental Houses — Next.js 14 + Tailwind + Kinyarwanda"

   # 4) Kumenya umurongo wo kwerekana (replace YOUR_USER)
   git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/ruburi-rental-houses.git

   # 5) Tuma ku GitHub
   git push -u origin main
   ```

### Mahanga B — Koresheje gh CLI (cyane nyuma)

Niba ufite GitHub CLI (`gh`):

```bash
# 1) Tangiza
git init && git branch -M main
git add . && git commit -m "Initial: Ruburi Rental Houses"

# 2) Kora repo ku GitHub (auto — igihe ushaka public: --public)
gh repo create ruburi-rental-houses --public --source=. --remote=origin --push
```

Hariya bya kuzunguruka. Gukena ugena igitabo cyawe kuri `https://github.com/<YOU>/ruburi-rental-houses`.

---

## Kugena (Deploy) kuri **Vercel** 🚀

Next.js yakozwe kugena neza kuri **Vercel**. Dore uteguyemo — hari **3 inzira**:

---

### Inzira 1 — **Import from GitHub** (cyane bikorana — RECOMMENDED)

1. **Gena** [vercel.com/new](https://vercel.com/new) maze winjire (Gmail / GitHub / GitLab birakora).
2. **Hindura** repo yawe ya `ruburi-rental-houses` ijyanye kuri Vercel (igificha "Import Git Repository" → "Add GitHub Org or Account").
3. **Kanda Import** kuri repo yawe.
4. **Configure Project:**
   - **Project Name:** `ruburi-rental-houses`
   - **Framework Preset:** Vercel izasubiza `Next.js` — nta mpamvu guhindura
   - **Root Directory:** `.` (ntibintu)
   - **Build Command:** `npm run build`
   - **Install Command:** `npm install`
   - **Environment Variables:** **Nta mpamvu** (ruburi ntibikuza ENV — byakwiye)
5. **Gukena — Deploy!**

Vercel izakora build maze ikora URL nk'uru: `https://ruburi-rental-houses-<random>.vercel.app`. Ntibintu ushobora guhindura Domain (Custom Domain) muri **Settings → Domains**.

---

### Inzira 2 — Vercel CLI yo kuri Terminal

```bash
# 1) Shyiraho vercel CLI
npm i -g vercel

# 2) Gukena proje (mu rugo ro mwiza wa proje)
vercel

# → Ikaba kuzabaza:
#   Set up and deploy? [Y/n] — Y
#   Which scope? — konti yawe
#   Link to existing project? — N (kora gishya)
#   Name? — ruburi-rental-houses
#   Directory? ./
#   Framework preset? — Next.js
#   Build command? — npm run build
#   Install command? — npm install
#   Any environment variables? — N

# 3) Production deploy
vercel --prod
```

URL ya Prod izatangira `https://ruburi-rental-houses-<you>.vercel.app`.

---

### Inzira 3 — Deploy Button (mu README / Web)

Shyira iyi buto (Deploy Button) ku README kandi ukanagena buto umuntu abona ukakoresha:

```markdown
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/<YOUR_GITHUB_USERNAME>/ruburi-rental-houses&project-name=ruburi-rental-houses&repository-name=ruburi-rental-houses)
```

> **Tegereza:** Buri kandi wungururaho repo yawe ku BWA mbere yo gukurikira inzira z'ibintu zose.

---

## Imyandikire yo kwirinda / Ibitekerezo (Terms & Conditions — mu Kinyarwanda)

Ibi ni ibyo ushyize ku rubuga maze biri muri Contract na LeaseDownload form:

1. Kubahiriza igihe cyo kwishyuriraho inzu.
2. Kwishyurira amazi n'umuriro kugihe.
3. Kwirinda kwangiza ibikoresho wasanze.
4. Kubaha bagenzi bawe (kutabangamirana muburyo ubwaribwo bwose).
5. Kwirinda gukorera cg guhohoterana.
6. Mugihe uzanye umushyitsi akamara ibyumweru bibiri by'uko kwezi mubana, uzajya umwishyurira amafaranga y'umuriro, amazi n'inzu.
7. Ugomba kubahiriza gahunda yo gukora amasuku mu bwiherero, ubwogero imbuga ndetse n'inzu. Gahunda yogukora aya masuku muzajya muyihabwa.
8. Mugihe ufite umushyitsi ugomba kumutoza isuku yo mu bwiherero n'ubwogero i.e. gusuka amazi mubwiherero mugihe amaze kubukoresha ndetse n'ibindi bigenga amasuku yo mubwiherero.

---

## Guhindura Ibintu (Customization)

| Ifoto | Aho |
| --- | --- |
| **Amabara** | Shyirira mu `theme.extend.colors` — mu [tailwind.config.js](./tailwind.config.js) (primary / accent / success) |
| **Imyandaratwiko (Fonts)** | Hindura ama-weights ya Inter/Poppins — mu [app/layout.js](./app/layout.js) |
| **Ibimenyetso byo huzuka** | Keyframes za `fade-in`, `slide-up`, `slide-right/left`, `float`, `pulse-soft`, `parallax` — zose ziri muri [tailwind.config.js](./tailwind.config.js) |
| **Contract template** | Fungura `generateLeaseDocument()` — mu [app/api/download-lease/route.js](./app/api/download-lease/route.js) |
| **T&C binyuze mu Form** | Shyira mu array `conditions` muri [LeaseDownload.jsx](./components/LeaseDownload.jsx) |
| **Hero background** | Hindsura `public/images/hero-bg.jpg` (ntibintu) |

---

## Amahanga Y'ubwenge

- Niba ushaka kubonya ibintu, shushanya `npm run lint` (ntibigaragara n'ibintu — eslint-config-next yuzuye).
- Kurikiza ibyo **Mobile First** — zose classes ziri mu `globals.css` hanyuma isura ikuzenguruka kuri tablet / desktop.
- Vercel igaragara `next.config.js` n'`images.remotePatterns: **` — kandi API route isobanura `runtime = "nodejs"` maze `dynamic = "force-dynamic"` ngo guhindura mu Vercel Functions.

---

**Ruburi Rental Houses** — Inzu z'okwihaha ziri myiza, neza kandi zihari. ✨

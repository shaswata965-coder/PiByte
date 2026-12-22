# Pibyte

The Pibyte website: **enterprise AI, built for your business**. Built on
**Next.js 16** with a **Payload 3** admin panel at `/admin`. Every word on the
page comes from the CMS, a live preview beside the editor shows each change
as it is typed, saving in the admin updates the live page without a deploy,
and the contact form saves enquiries to the admin.

The page keeps the design and motion of the Larch demo it grew from (see
"How it is built"): the opening animation, the headlines that rise word by
word, the paragraph that lights up as you read, the drawn backgrounds and the
colour rooms each section sits in. The words are Pibyte's own copy deck: what
we do, why choose Pibyte, industries, how we work, our work, research,
careers and contact, with a privacy policy and terms of use on pages of their
own. The logo and colours are Pibyte's too: the gold-on-black mark and
wordmark, rebuilt in vector from the brand file, and a palette drawn from
them (see "The logo and colours").

## Run it

Needs Node 22 (22.23.4 or later), pnpm 10.16+ and a MongoDB server.

```bash
git clone https://github.com/shaswata965-coder/PiByte.git
```

```bash
cd PiByte
```

```bash
pnpm install
```

```bash
cp .env.example .env
```

Fill in `.env`: a `PAYLOAD_SECRET` of at least 32 random characters (the file
shows a one-liner that makes one). The admin account is made for you on the
first start (see "The admin account" below).

`DATABASE_URL` already points at a MongoDB server on this machine. The quickest
way to run one is Docker:

```bash
docker run -d --name pibyte-mongo -p 27017:27017 mongo:8
```

Or create a free cluster on MongoDB Atlas (below) and set `DATABASE_URL` to it,
with its own database name such as `pibyte-dev`.

```bash
pnpm dev
```

Open http://localhost:3000 for the site and http://localhost:3000/admin for
the CMS. On first start an empty database is filled with the page's copy and
the admin account is made. Don't point this at a database that holds the old
Larch content. Use a new one.

A database seeded by an earlier release (capabilities, design partners, case
studies) is moved to the new copy **once**, on the next start, and the log
says `Replacing the page copy with edition 3 of the Pibyte content.`:

- **Replaced**: every section of the Home page, and the search title,
  header, footer and legal pages in Site settings. The old Home page and
  Site settings stay in their version history (**Versions** at the top of
  each), so nothing is lost.
- **Kept**: the contact email, phone and address, the Team section, the
  privacy and terms text once written, every account and every enquiry.
- **Removed**: the old sections' stored data, and the `products`
  (Capabilities) collection from the admin. Its documents stay in the
  database, unused, until you drop the `products` collection in Atlas.

Then, and on the next start of a database already at edition 3, Pibyte's
contact email and phone (`pibyteai@gmail.com`, `+91 99717 62502`) replace the
stored ones (edition 4), and the log says `Putting Pibyte's contact email and
phone in Site settings.` The address is kept, and the previous details stay
in Site settings' version history. After that they are edited in
**Site settings → Header and contact** like everything else.

Then, and on the next start of a database already at edition 4, the words
of the page shown for an address that doesn't exist go into **Site settings
→ Page not found** (edition 5), and the log says `Putting the not-found
page's words in Site settings.` Nothing else is touched: a database at
edition 4 keeps its contact details as they are.

Then, and on the next start of a database already at edition 5, each reason
under **Home page → Why us** gets its drawing (edition 6), and the log says
`Giving 5 of the reasons under "Why us" their drawings.` A reason that
already has a drawing, or whose name an editor has changed, is left as it is.

Then, and on the next start of a database already at edition 6, the admin
account `admin@gmail.com` is put in (edition 7, see "The admin account"), and
the log says `Created the admin account, admin@gmail.com.` If an account
with that email is already there, it becomes an admin with the starting
password and is signed out everywhere (`Made admin@gmail.com an admin with
the starting password.`). Accounts made before, from the old `ADMIN_EMAIL`
and `ADMIN_PASSWORD` variables, are kept: delete one under **Users** if it
is no longer needed.

The edition is kept in a hidden `contentVersion` field on the Home page, so
each step happens once; later starts change nothing.

### The admin account

The admin is an ordinary account in the database, not an environment
variable. A database with no accounts gets it on its first start:

- **Email**: `admin@gmail.com`
- **Password**: the starting password Pibyte chose. It is not written in this
  repository, which is public: `src/cms/seed.ts` holds only the form Payload
  stores passwords in (PBKDF2-SHA256, 600,000 rounds, with a salt of its
  own), which lets the account sign in but can't be turned back into the
  password.

**Change the password after the first sign-in**: the account menu at the
top right → **Account** → **Change Password**, enter the new one twice
(12+ characters) and **Save**. The email is changed on the same page. Nothing
sets the starting password again, on later starts or deploys, unless the
database is emptied of accounts. Other accounts, admins or editors, are
added under **Users**; each changes its own password the same way.

"Forgot password?" sends nothing yet (there is no email adapter, so the
server only logs that an email was attempted), so keep the password safe. An
admin can set another account's password under **Users** → the account →
**Change Password**, so with two admin accounts either can let the other
back in.

### Editing in the admin

The admin wears the site's colours: warm ivory (or onyx, in the dark theme)
with gold for what matters, the site's Jost for headings, tabs and buttons,
rounded fields and buttons, and each list's rows as cards.
Light or dark follows the computer's setting, or **Account → Admin Theme**.

- **The side nav** groups the pages as editors use them: **Content** (Home
  page, Site settings), **Inbox** (Enquiries) and **Accounts** (Users), with
  **View site** under them. It stays open on laptops; closing it with its
  button is remembered in that browser. On tablets and phones it opens from
  the menu button.
- **The dashboard** greets the signed-in person and links to the Home page,
  Site settings and Enquiries (with how many are new) and to the site, with
  when each page was last saved; under it, the six latest enquiries and how
  editing works. The **Dashboard** menu at the top → **Edit Dashboard** lets
  each person rearrange or resize the panels, or add Payload's list of
  collections back.
- **The live preview** opens beside the Home page and Site settings: the
  site's own page, which changes as you type, before anything is saved.
  Nothing is public until **Save**.
  - Each tab of the Home page brings its section into view and rings it in
    gold for a moment. A section whose list is empty is off the page, and
    the preview says so.
  - In Site settings, **Search and sharing** shows a search result and the
    card a shared link makes; **Header and contact** and **Footer** show the
    home page at its header or footer; **Legal pages** shows the privacy
    policy and terms; **Page not found** shows the 404.
  - The bar at the top of each tab says what the preview shows; **Show it**
    brings it back into view after you scroll the preview, and **Open
    preview** opens it if it was closed with the eye button.
  - The toolbar over the preview sizes it as a phone, tablet or laptop, zooms
    it, or opens it in a window of its own.
  - Inside the preview the contact form never sends, links to other sites
    don't open, and links to the page's own sections scroll to them.
  - On tablets and phones the preview sits under the form.

For a production build:

```bash
pnpm build
```

```bash
pnpm start
```

## The page

In order, with where each part is edited. A section whose list is empty in
the admin leaves the page, and so does an optional line left empty.

| Section | In the admin |
|---|---|
| The opening: the logo builds itself (its triangles draw, the letters close up, the dot lands), then its line ("Enterprise-specific intelligence") opens beneath | **Home page → Opener** (intro line) |
| Header: the links, the theme switch and "Talk to us"; on a phone, a menu | **Site settings → Header and contact** |
| Opener: headline, line, two buttons, beside a routing tree that grows | **Home page → Opener** |
| About Us: "Who we are" in huge type beside a stack of model layers with the mark settling over it, and the paragraph lighting up as you read | **Home page → About** |
| Our Services: a card per service, each with a small drawing | **Home page → Services** |
| Why Choose Pibyte: the reasons, numbered, each with a small drawing, beside the heading and a radar chart of them | **Home page → Why us** |
| Industries We Serve: a numbered tile per industry | **Home page → Industries** |
| How We Work: the steps on a ring round the mark, with a light going round it | **Home page → How we work** |
| Engagement Models: a card per model. **Off the page until a model is added** | **Home page → Engagement models** |
| Our Work: a card per piece of work, each with a small drawing | **Home page → Our work** |
| Research: "Innovation at our core", with the research areas | **Home page → Research** |
| Team: headline, intro, a card per person (initials, not portraits) | **Home page → Team** |
| Careers: headline, line, "View openings" | **Home page → Careers** |
| Contact Us: headline, line, email, phone and address, and the form, over a loss surface a point rolls down | **Home page → Contact**; the email, phone and address in **Site settings → Header and contact** |
| Footer: the logo and its line, the links, the copyright, "Privacy policy" and "Terms of use" | **Site settings → Footer** |
| `/privacy` and `/terms`: the header and footer around the text | **Site settings → Legal pages** |
| The 404, for any address that doesn't exist: its line, headline, sentence and button, in the opener's colours | **Site settings → Page not found** |

The services' names are also the choices under "Service of interest" in the
contact form. "View openings" goes to the link set in **Home page → Careers**;
until one is set, it starts an email to the contact address. The legal pages
are plain text: a blank line between paragraphs, `## ` at the start of a line
for a heading, `- ` for an item in a list.

Also in the admin:

| In the admin | What it holds |
|---|---|
| **Enquiries** | Everything sent with the contact form, newest first: name, work email, company, phone, service of interest and message (read-only), with a status (New, Contacted, Closed) and your own notes |
| **Site settings** | The site's name, the search and sharing title and description, the header's links and button, the contact details, the footer, the two legal pages and the 404's words |
| **Users** | Accounts. Admins manage content and accounts; editors manage content only |

### Before launch

These are **placeholders**. Replace each in the admin:

| Placeholder | Where |
|---|---|
| The privacy policy and terms of use: a short holding note each, until the real text is ready | **Site settings → Legal pages** |
| "View openings": until a link is set, it emails the contact address | **Home page → Careers** |
| Engagement models: none yet, so the section is hidden | **Home page → Engagement models** |

The contact details are Pibyte's own: `pibyteai@gmail.com` and
`+91 99717 62502`, with the address "New Delhi, India". The phone and address
are optional: leave one empty in **Site settings → Header and contact** and it
disappears.

The two canvas scenes and the small drawings are drawn in code, so they are
chosen, not edited. A service, a reason to choose Pibyte or a piece of work
picks one of twelve drawings: Model, Recommendation, Simulation, Mathematics,
Knowledge, Deployment, Evaluation, Learning, Research, Privacy, Efficiency and
Support. The scenes' annotations (`confidence ≥ 0.85`, `answer`, `escalate`,
…) are part of the drawing. The radar chart under "Why Choose Pibyte" has an
axis per reason, numbered as in the list, and shows when there are three or
more; pointing at a reason lights its axis.

An editor can't enter a link that isn't `#section`, `/path`, `https://…` or
`mailto:…`, a headline too long for its place, or an empty list where the
page needs one (services). Both page globals keep their last 25 versions, so
any save can be compared and restored.

A few things are files rather than content, because they are pictures:

| File | What it is |
|---|---|
| `src/app/icon.svg`, `favicon.ico`, `apple-icon.png` | The mark, gold on black, for browser tabs (site and admin) and phone home screens. At 16 px (in `favicon.ico` only) it is cut down to one triangle and the dot, which is all that stays sharp at that size |
| `src/app/(site)/opengraph-image.png` | The 1200×630 picture shown when the page is shared: the logo and its line, as the opening ends. The share title and description come from **Site settings** |
| `src/app/global-not-found.tsx` | The 404 for any address that isn't the page, the legal pages, the admin or the API, in the opener's colours. Its words are in **Site settings → Page not found** |
| `src/app/robots.ts` | Lets search engines read the page and keeps them out of `/admin` and `/api` |

Replace a picture with a file of the same name and size, and the next deploy
serves it.

## The contact form

What a visitor sends is saved under **Enquiries** by a Next.js server action
(`src/app/(site)/_lib/enquire.ts`). It is the only way a visitor writes to the
database, so:

- a name, a valid email and a message are needed, in the browser and again
  on the server; every field is capped in length on the server;
- a bot that fills the hidden field, or submits within 1.5 s of the form
  appearing, gets the thank-you message and nothing is saved;
- one IP address can send five an hour; the sixth gets the error message.
  The address is stored only as a salted hash, never shown. The same message
  from the same email isn't saved twice in a day;
- nobody can create, or anonymously read, an enquiry over `/api`, and what
  the visitor wrote can't be changed, in the admin or over the API;
- Next.js accepts the call only from this site's own pages.

The form's labels and its three messages (sent, something missing, could not
be sent) are in **Home page → Contact**. Nothing is emailed when an enquiry
arrives. Check **Enquiries** in the admin, or add an email adapter (see
"Known gaps").

## How it is built

The design and motion come from the static demo in
[`Demo-SIte/Demo-Wealthsimple`](https://github.com/shaswata965-coder/Demo-SIte/tree/main/Demo-Wealthsimple)
(published as "Larch"). Comments in the code that name `Demo-Wealthsimple/…`
point there.

| Part | Where |
|---|---|
| The page | `src/app/(site)/page.tsx`, its sections in order in `_components/HomeMain.tsx`, one component per section in `_components/`, fed by `_lib/content.ts` |
| The legal pages | `src/app/(site)/privacy/` and `terms/`, both drawn by `_components/LegalPage.tsx` around `LegalMain.tsx` |
| The 404 | `src/app/global-not-found.tsx` around `_components/NotFoundMain.tsx` |
| The live preview | `src/app/(site)/preview/`: the same components as the pages, in the browser, following the admin's form (`LivePreview.tsx`). In the admin, `src/cms/admin/preview.ts` puts `PreviewFocus.tsx` at the top of each tab |
| The admin's look | `src/app/(payload)/custom.css`; the dashboard's panels in `src/cms/admin/Dashboard.tsx`; the nav kept open on laptops by `src/cms/admin/NavOpen.tsx` |
| The logo | `_components/Logo.tsx`: the mark and the wordmark in SVG, drawn in the current colour. The admin's sign-in logo and nav icon use it too (`src/cms/admin/Graphics.tsx`) |
| The small drawings | `_components/icons.tsx`, in SVG and the page's colour tokens; their names in `src/cms/icons.ts` |
| Styles | `src/app/(site)/styles/`: `main.css` for type, layout and motion, `sections.css` for the content sections and the legal pages, `tokens.css` for the colours (generated by `tools/palette.mjs`) |
| Behaviour (opening, entrances, theme, pause) | `_lib/site.js`, started on mount and released on unmount |
| The two canvas scenes | `_lib/scenes.js` |
| The contact form | A React client component, `ContactForm`, calling the server action in `_lib/enquire.ts` |
| Fonts | `next/font` downloads Jost, Newsreader and JetBrains Mono at build time and serves them from this site |
| The CMS | `src/payload.config.ts` and `src/cms/`; first-start content in `src/cms/seed.ts` |

Headlines are split into words on the server (`SplitWords`), so the words are
in the HTML from the first byte. With reduced motion or no script, a split
headline reads exactly like plain text.

### The logo and colours

The logo is the brand file (gold `#FFDA88` on black, 1320 × 1261) rebuilt as
SVG in that file's own coordinates: the three triangles and the dot from
measurements of its edges, the outer triangle's fade as a gradient, and the
wordmark "piByte" traced from its letters, one path per letter so the opening
can move them. It is drawn in the current colour, so it takes each room's ink.
The ™ appears where the logo is large enough for it to read (the opening and
the share picture), not in the header, footer or 404. The copy still spells
the name "Pibyte".

The colours come from the logo. **Dark rooms** (the opener, how we work,
services, our work, contact, the footer) are black or near-black with gold
type and gold buttons. **Light rooms** (about, why us, research, team,
careers, the legal pages) are ivory with warm black type; industries is a gold band and
the careers card a gold gradient. The dark theme makes every room black and
gold. The header and phone menu are black with gold in both themes.

To change a colour, edit `tools/palette.mjs` and run:

```bash
node tools/palette.mjs --write
```

It checks every pair before it writes `tokens.css`: body text at least 7:1,
all other text at least 4.5:1, buttons and highlights at least 3:1 against
their ground. If a pair fails it writes nothing and names the pair.

## Security

Chosen with the 2025–2026 Next.js and Payload advisories in mind.

- **Patched versions, pinned exactly**: Next 16.4.5 (after the October image
  optimizer RCE and the November cache advisories) and Payload 3.93.0 (after
  the September–October SQL injection, upload and auth fixes). `pnpm` refuses
  any version published less than 24 hours ago and lets only esbuild run an
  install script (`pnpm-workspace.yaml`).
- **The public page is static HTML.** It reads the CMS on the server through
  Payload's Local API when it is built or revalidated. The only write a visitor
  can make is the enquiry form, guarded as described above.
- **Nothing in the API is public.** Every collection and global needs a signed-in
  user to read over `/api`, and enquiries can't be created there at all.
  GraphQL is switched off. Cross-origin requests carrying the admin cookie are
  ignored.
- **The image optimizer is off** (`/_next/image` answers 404), since that is
  where Next.js's critical 2026 RCE lived and this site does not use it. There
  are no file uploads at all.
- **Accounts**: two roles; editors can't create accounts, delete enquiries,
  or promote themselves. Passwords need 12+ characters; five
  wrong ones lock the account for 15 minutes; sessions last two hours in an
  `HttpOnly`, `SameSite=Strict` cookie that is `Secure` in production. No API
  keys.
- **No open sign-up.** Until an account exists, Payload lets anyone create the
  first user. This app never leaves it open: a database with no accounts gets
  the admin account on start (see "The admin account").
- **The live preview** (`/preview`) answers 404 unless the request carries a
  signed-in admin session, renders on every request and is never cached, and
  asks search engines not to index it. It only reads messages from this
  origin, sent by the admin window that opened it, and saves nothing: its
  contact form doesn't send. The admin frames it from the same origin, which
  the site's `frame-ancestors 'self'` already allows.
- **Headers** on every response: a Content Security Policy that only allows this
  origin, plus HSTS, `nosniff`, `X-Frame-Options`, a strict referrer policy,
  COOP and a Permissions-Policy. Fonts are self-hosted, and the admin's avatar
  doesn't use Gravatar, so no visitor or editor request goes to a third party.
- **The database account can reach one database only** (`readWrite` on
  `pibyte`), Atlas only accepts TLS connections, and each server instance keeps
  a pool of at most 10 connections.

Known gaps, deliberately left for now:

- The CSP allows inline scripts. Next.js writes its own inline bootstrap into
  static pages, and the per-request nonces that would remove it would also make
  the page dynamic.
- There is no email adapter, so a password-reset email isn't sent (the server
  only logs that one was attempted), and new enquiries send no notification. Add one (e.g.
  `@payloadcms/email-resend`) before real editors rely on either.
- Login throttling is per account, not per IP address. On Vercel, add the
  firewall rate limits described under "Deploying to Vercel".
- Atlas has to accept connections from any IP address, because Vercel's
  functions have no fixed outbound addresses (fixed ones need Vercel Secure
  Compute). The database is protected by its password, TLS and a user limited
  to the one database.

## Deploying to Vercel

The content lives in [MongoDB Atlas](https://www.mongodb.com/atlas), so it
survives deploys (Vercel throws its file system away each time).

### 1. Create the Atlas database

Sign in at [cloud.mongodb.com](https://cloud.mongodb.com).

1. **Create a cluster.** Free (M0) is enough to try it; use a paid tier for a
   live site, since the free tier has no backups. Pick the region nearest your
   Vercel function region. Vercel's default is Washington, D.C. (`iad1`), next
   to AWS `us-east-1`. For visitors in India, set both to Mumbai: Vercel
   `bom1`, AWS `ap-south-1`.
2. **Security → Database Access → Add New Database User.**
   - Password authentication, user `pibyte-app`, with an autogenerated
     password. Copy the password.
   - Under privileges choose **Add Specific Privilege**: role `readWrite`,
     database `pibyte`. A leaked password then reaches nothing else.
3. **Security → Network Access → Add IP Address → Allow access from anywhere**
   (`0.0.0.0/0`). Vercel's functions have no fixed addresses, so Atlas can't
   list them.
4. **Connect → Drivers**, and copy the connection string.
   - Put the password in place of `<db_password>`.
   - Add the database name `pibyte` straight after `.net/`. Without it the
     data would go to a database called `test`, which `pibyte-app` isn't
     allowed to write to.

   ```
   mongodb+srv://pibyte-app:PASSWORD@cluster0.abcde.mongodb.net/pibyte?retryWrites=true&w=majority&appName=Cluster0
   ```

Make a secret for signing admin sessions:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

**Shortcut:** Vercel's [MongoDB Atlas integration](https://www.mongodb.com/docs/atlas/reference/partner-integrations/vercel/)
can create the cluster, open the network access and add a `MONGODB_URI`
variable to the project, which this app also reads. The manual steps above
let you limit the database user to the one database. If you use the
integration, check that its string names a database before the `?`;
otherwise the content goes into one called `test`.

### 2. Import the project

1. In Vercel, **Add New → Project**, and import `shaswata965-coder/PiByte`.
2. **Root Directory**: leave it as the repository root.
3. **Framework Preset**: Next.js (detected). Leave the build and install
   commands as they are.
4. **Environment Variables**: add these before the first deploy.

| Name | Required | Value |
|---|---|---|
| `PAYLOAD_SECRET` | Yes | The secret from step 1: 32+ random characters. Signs admin sessions and salts the form's IP hashes. Never change it casually: every editor is signed out |
| `DATABASE_URL` | Yes | The `mongodb+srv://…/pibyte?…` string. (`MONGODB_URI`, as the Atlas integration names it, also works) |
| `ENABLE_EXPERIMENTAL_COREPACK` | Yes | `1`, so Vercel installs with the pnpm pinned in `package.json` (10.28.0), which honours the 24-hour release delay and the install-script allow-list |
| `NEXT_PUBLIC_SERVER_URL` | No | Only to use the admin from an extra domain that isn't this project's, e.g. `https://cms.example.com`. Vercel's own domains work without it |

5. Deploy.

The build log should show pnpm 10.28.0 and Node 22. On the first deploy only,
you should also see `Created the admin account, admin@gmail.com.` and
`Seeding the Pibyte content`.
The route list should include `○ /`, `○ /privacy`, `○ /terms`, `○ /icon.svg`, `○ /apple-icon.png`,
`○ /opengraph-image-….png` and `○ /robots.txt`, and the experiments line
`✓ globalNotFound`. Node is pinned to 22 by `engines` in `package.json`, which
overrides the project's Node setting.

If the build stops:

- at `cannot connect to MongoDB`: check the network access entry and the
  password in the string.
- at `PAYLOAD_SECRET must be at least 32 random characters` or `DATABASE_URL
  must be a MongoDB connection string`: the variable is missing, or isn't
  enabled for the environment being built (Production or Preview).
- at `ERR_PNPM_UNSUPPORTED_ENGINE`: the install used a pnpm or Node outside
  `engines`. Check that `ENABLE_EXPERIMENTAL_COREPACK` is `1`, and that the
  log shows Node 22.23.4 or later.

You don't need to set a site URL. The admin accepts its session cookie only
from the project's production domain, its branch URLs and the deployment's own
URL, which Vercel provides (`src/payload.config.ts`).

### 3. After the first deploy

Check the live site, at `https://<your-project>.vercel.app`:

- The opening plays (the triangles draw, the letters close up, the dot lands), then the
  opener's routing tree grows across the right half, and the headlines rise word
  by word as you scroll. The ring in "How We Work" lights its steps in turn,
  and a point rolls down the loss surface behind "Contact Us".
- The tab shows the gold mark, and `/privacy`, `/terms`, `/robots.txt` and
  `/some-missing-page` (the Pibyte 404) answer.
- Pasting the address into a chat or social post shows the share picture.
- Send yourself a message with the contact form. It appears under
  **Enquiries**.

Then:

1. Open `https://<your-project>.vercel.app/admin`, sign in as
   `admin@gmail.com` with the starting password, and change it (see "The
   admin account").
2. **Replace the placeholders** listed under "Before launch": the privacy
   policy and terms of use once they are written.
3. In **Settings → Environment Variables**, delete `ADMIN_PASSWORD` and
   `ADMIN_EMAIL` if an earlier release had you set them. Nothing reads them
   now.
4. Scope `DATABASE_URL` and `PAYLOAD_SECRET` to **Production** only.
   Otherwise preview deployments would read and write the live content.
   For previews, add a second database user limited to `pibyte-preview`, and
   add the same names scoped to **Preview**: a string ending
   `/pibyte-preview?…` and its own secret. Or turn preview
   deployments off.
5. **Domains**: add your domain. The admin follows it automatically.
   Afterwards, use that domain (not `<project>.vercel.app`) for `/admin`, or
   add the old address with `NEXT_PUBLIC_SERVER_URL`. Redeploy once after
   adding it, so the share picture's link (which is written at build time)
   names the new domain.
6. **Firewall → Rate limiting**: add a rule for `/api/users/login`, for
   example 10 requests a minute per IP. Payload's own lockout is per account;
   this adds a limit per IP address. If your plan allows a second rule, add
   one for `POST` requests to `/` (the enquiry form), for example 10 a minute
   per IP.
7. Keep **Deployment Protection** on for previews (the default).

The Vercel Toolbar on preview deployments loads from `vercel.live`, which the
site's content security policy blocks. Turn the toolbar off for the project if
the console errors bother you; production is unaffected.

### Day to day

- Editing content needs no deploy: saving in `/admin` rebuilds the page in the
  background.
- Pushing to `main` deploys code.
- Adding or changing fields needs no database migration with MongoDB. After
  changing a collection or global, regenerate the types and commit them:

```bash
pnpm generate:types
```

To move existing content (say, renaming a field), write a data migration with
`pnpm payload migrate:create <name>`, then run `pnpm payload migrate` with
`DATABASE_URL` pointing at Atlas.

### Elsewhere

Any host that runs Node 22 can serve it the same way: set the same variables,
plus `NEXT_PUBLIC_SERVER_URL` to the site's address (for the share picture's
link), then `pnpm build` and `pnpm start`.

## Verified

This release was checked on 22 December 2026, against a local MongoDB 8.0
server run as a one-node replica set (as Atlas is), with Playwright against a
production build:

- `pnpm typecheck` and `pnpm build` pass; `/`, `/privacy`, `/terms` and the
  404 are static, and `/preview` is the only page rendered per request. `src/payload-types.ts`, the admin's import map and
  `tokens.css` match what their generators write.
- **Seeding**: an empty database gets the whole page, both legal pages and
  the admin account, with no `ADMIN_*` variables set; a second start changes
  nothing. A database seeded by the
  previous release is moved to this copy once: its old sections are gone, its
  contact details, team, accounts and enquiries are kept, and its earlier
  content is in the version history. Databases at editions 2 to 6 each
  reach edition 7 in one start: at edition 4 only the 404's words and
  the reasons' drawings are added and edited contact details are kept; at
  edition 5 only the drawings, and a renamed reason or one with its own
  drawing keeps it. (Before the 404 step ran first, a
  database at edition 3 stopped the server from starting: Site settings
  can't be saved while a required field is empty.) Creating the first admin used to fail on
  a replica set (`Cannot run 'count' in a multi-document transaction`), so a
  fresh Atlas database would have had no admin; that is fixed in
  `src/cms/collections/Users.ts`.
- **Page**, at 1440 and 390 wide, light and dark, with and without reduced
  motion: no console errors or warnings, no horizontal scroll, and every
  entrance in view finishes. Engagement models stay hidden while empty. The
  opener's tree also at 1366, 1025 and 1024 wide and on a tablet held either
  way: sideways beside the copy above 1024 px, grown downward under it at and
  below, the same breakpoint as the layout (a landscape tablet used to get
  the sideways tree under a top-down shade, and a portrait one overlapping
  verdict labels).
- **Everything in the admin reaches the page** (328 checks): each of the
  123 fields of the Home page and 47 of Site settings set to its own marker
  through the API the admin uses, every marker found on the next visit to
  `/`, `/privacy`, `/terms` or the 404, and each drawing and button style
  as chosen; the headline and the 404's headline through the admin's own
  form. Adding a seventh service
  adds a card and a choice in the form; adding an engagement model shows the
  section; emptying a list takes its section off the page; emptying the
  phone hides it; the careers button follows its link, or else emails the
  contact address; the legal pages' headings, lists and paragraphs come out
  as written, and HTML stays text; from the legal pages, the header and
  footer links lead back to the home page's sections. The admin refuses a
  too-long headline, a `javascript:` link, a malformed email, an empty
  services list, privacy policy or 404 headline, an unknown drawing, three
  hero buttons, and too many links or reasons. A reason's drawing changes
  or goes when chosen in the admin, and the radar chart has an axis per
  reason and disappears below three (12 checks).
- **The admin account** (19 checks, plus the seeding cases): an empty
  database gets `admin@gmail.com`, stored only as salt and hash, and it
  signs in over the API and through the admin's login form; the API never
  shows the hash or salt; **Account → Change Password** and **Email** save
  and take effect, and a password under 12 characters is refused; an admin
  sets an editor's password under **Users**, and an editor changes their
  own; after a restart the changed email and password stand and the starting
  account is not put back. A database from the previous release whose admin
  came from `ADMIN_EMAIL` keeps that account and gains `admin@gmail.com`;
  one that already had `admin@gmail.com` gets the starting password, its
  open sessions ended and the old password refused. Two servers starting at
  once on an empty database make one account; before, the second stopped
  with "Value must be unique".
- **Contact form** (24 checks): its labels and three messages come from the
  admin; a complete enquiry is saved with every
  field, tidied, and the form clears; the same message again is not saved;
  a missing name, email or message is marked and the first focused; a
  malformed email and a message over 4,000 characters are refused; a filled
  hidden field and a submit within 1.5 s are answered but not saved; the
  sixth send in an hour from one address gets the error message while
  another address still gets through. Anonymous `GET` and `POST` on
  `/api/enquiries` get 403, an admin can't create one over the API, and the
  visitor's words can't be changed there; status and notes can.
- **Logo**: drawn at the brand file's size and compared pixel by pixel, the
  mark and the wordmark each differ from it on about 1% of lit pixels, all on
  anti-aliased edges, and the outer triangle's fade follows the file's. The
  opening was checked frame by frame at 1440 (light) and 390 (dark). (Both
  on 12 December 2026; the logo and the opening are unchanged since. On 21
  December the opening was seen to play, end by itself, be skipped by a
  key, and stay off for reduced motion and while paused.)
- **Colours**: `node tools/palette.mjs` passes all 111 pairs in both themes.
- **Live preview** (32 checks): `/preview` is 404 without a session or with
  a forged cookie, and for a signed-in admin is `no-store`, `noindex` and
  plays no opening. It opens beside the Home page by default; typing a
  headline changes it while the published page stays as it was; the Why us,
  Contact, Team and Services tabs each bring their section to the top and
  ring it; the empty Engagement models tab says its section is hidden.
  Submitting the preview's contact form saves nothing (and says so), an
  outside link doesn't navigate it, and a `#services` link scrolls to the
  section. Each Site settings tab shows its page (the legal pages, the 404,
  the search result and share card with its picture, the footer in view, the
  header at the top), and typing the 404's heading or the search title
  changes it. The eye button closes it and **Open preview** opens it again.
  No errors in the admin or the preview.
- **The admin's look**, light and dark, at 1680, 1440, 1280, 820 and 390
  wide: sign-in, dashboard, the Home page with the preview, a list with its
  rows open, Site settings, Enquiries and an enquiry, and Account. Nothing
  is wider than the screen. The nav (12 checks) is open at 1280 and 1680, and
  at 1280 stays open from page to page and stays closed after a reload once
  closed; at 820 it starts closed and opens from the menu button, and the
  form comes first with the preview under it. Read-only fields (an
  enquiry's words) look read-only.
- **Admin**: sign-in works, with the logo on the sign-in page and the mark in
  the header. The nav groups Home page and Site settings under Content,
  Enquiries under Inbox and Users under Accounts. The Home page has the Opener, About, Services, Why us,
  Industries, How we work, Engagement models, Our work, Research, Team,
  Careers and Contact tabs; Site settings has Search and sharing, Header and
  contact, Footer, Legal pages and Page not found. An enquiry saved by the old email-only
  form still opens and saves.

The earlier Larch release was also checked against the static demo: same
section heights and page length at 1440 and 390 wide, the editor role's limits,
foreign-origin cookies refused, account lockout after wrong passwords, and
`/api/graphql` and `/_next/image` answering 404.

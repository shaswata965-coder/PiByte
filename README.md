# PiByte

The PiByte website: **enterprise-specific AI**, from a research team
associated with IIT Delhi. Built on **Next.js 16** with a **Payload 3** admin
panel at `/admin`. Every word on the page comes from the CMS, saving in the
admin updates the live page without a deploy, and the email form saves
enquiries to the admin.

The page keeps the design and motion of the Larch demo it grew from (see
"How it is built"): the opening animation, the headlines that rise word by
word, the giant serif capability menu, the full-screen sections with their
looping pictures, the thesis that lights up as you read, and the drawn
backgrounds. The content follows the PiByte pitch deck. It makes no claim the
deck doesn't. The pictures' names and figures are sample data, and the footer
says so.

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
shows a one-liner that makes one), and `ADMIN_EMAIL` / `ADMIN_PASSWORD` for the
first account.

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
the admin account is made. Seeding only runs into an empty database, so don't
point this at a database that already holds the old Larch content. Use a new
one.

For a production build:

```bash
pnpm build
```

```bash
pnpm start
```

## The page

In order, with where each part is edited:

| Section | In the admin |
|---|---|
| The opening: the π draws itself beside the wordmark, with the line from "Why PiByte" | **Home page → Why PiByte** (heading) |
| Opener: eyebrow, headline, email form, fine print, over a routing tree that grows | **Home page → Opener** |
| The capability menu: five names in giant serif | **Capabilities** |
| Small Language Models, Evaluation | **Capabilities**; placement in **Home page → Layout** |
| Why PiByte: the statement and the thesis that lights up | **Home page → Why PiByte** |
| Knowledge, Continual learning, Private deployment | **Capabilities**; placement in **Home page → Layout** |
| Applied research card | **Home page → Applied research** |
| Team: headline, intro, one card per person (initials, not portraits) | **Home page → Team** |
| Close: "The right model for your data / domain / workflows / infrastructure", contact | **Home page → Close**; contact in **Site settings** |
| Footer | **Site settings → Footer**, contact in **Site settings** |

Also in the admin:

| In the admin | What it holds |
|---|---|
| **Capabilities** (the `products` collection, 5) | Name in the big menu, full title, both menu lines, headline, one or two buttons, colour room, picture, menu order |
| **Enquiries** | Every work email left in the opener's form, newest first, with a status (New, Contacted, Closed) and notes |
| **Site settings** | Search and sharing title and description, header and phone-menu buttons, contact email, phone and location, footer text |
| **Users** | Accounts. Admins manage content and accounts; editors manage content only |

**Before launch, replace the placeholder contact details** in **Site
settings → Header and contact**. The seed uses `hello@pibyte.example`,
`+91 00000 00000` and `New Delhi, India`. The phone is optional: leave it
empty and it disappears from the page. Also check the opener's error message,
which some visitors will see if the form can't save.

The five pictures and the two canvas scenes are drawn in code, so they are
chosen, not edited. A capability picks one of the five pictures and one of the
nine solved colour rooms:

| Picture | What it shows (sample data) |
|---|---|
| `assistant` | A phone: a claims-desk question, its grounding score counting up past the threshold, the sources used (an unvetted one left out), the answer |
| `evaluation` | An evaluation card made like a metal payment card, turning in the light |
| `knowledge` | A live document monitor and an open conflict: seven records around one part, two disagreeing |
| `learning` | Accuracy on new questions over four changes: a model left unchanged falls, a model kept current recovers after each update |
| `deployment` | Memory to serve a model: a 70B general model at 16-bit, then a 3B specialized one at 4-bit |

An editor can't enter a colour that fails contrast, or a link that isn't
`#section`, `/path`, `https://…` or `mailto:…`. Every capability and both page
globals keep their last 25 versions, so any save can be compared and restored.

A few things are files rather than content, because they are pictures:

| File | What it is |
|---|---|
| `src/app/icon.svg`, `favicon.ico`, `apple-icon.png` | The π on spruce, for browser tabs (site and admin) and phone home screens |
| `src/app/(site)/opengraph-image.png` | The 1200×630 picture shown when the page is shared: the opening's lockup and its line. The share title and description come from **Site settings** |
| `src/app/global-not-found.tsx` | The 404 for any address that isn't the page, the admin or the API, in the opener's colours |
| `src/app/robots.ts` | Lets search engines read the page and keeps them out of `/admin` and `/api` |
| `tools/draw-learning.mjs` | Computes the continual-learning chart; paste its output into `_pictures/Learning.tsx` |

Replace a picture with a file of the same name and size, and the next deploy
serves it.

## The enquiry form

A valid work email is saved under **Enquiries** by a Next.js server action
(`src/app/(site)/_lib/enquire.ts`). It is the only way a visitor writes to the
database, so:

- the address is checked and capped in length on the server;
- a bot that fills the hidden field, or submits within 1.5 s of the form
  appearing, gets the thank-you message and nothing is saved;
- one IP address can leave five an hour. The address is stored only as a
  salted hash, never shown. The same email isn't saved twice in a day;
- nobody can create, or anonymously read, an enquiry over `/api`;
- Next.js accepts the call only from this site's own pages.

Nothing is emailed when an enquiry arrives. Check **Enquiries** in the admin,
or add an email adapter (see "Known gaps").

## How it is built

The design and motion come from the static demo in
[`Demo-SIte/Demo-Wealthsimple`](https://github.com/shaswata965-coder/Demo-SIte/tree/main/Demo-Wealthsimple)
(published as "Larch"). Comments in the code that name `Demo-Wealthsimple/…`
point there.

| Part | Where |
|---|---|
| The page | `src/app/(site)/page.tsx` and one server component per section in `_components/`, fed by `_lib/content.ts` |
| The pictures | `src/app/(site)/_pictures/`, in JSX and the page's colour tokens |
| Styles | `src/app/(site)/styles/` (`tokens.css` is generated by the demo's `tools/solve-palette.mjs`) |
| Behaviour (opening, entrances, theme, pause) | `_lib/site.js`, started on mount and released on unmount |
| The two canvas scenes | `_lib/scenes.js` |
| The form, the copy button, the turning last word | React client components: `LeadForm`, `ContactEmail`, `Endings` |
| Fonts | `next/font` downloads Jost and Newsreader at build time and serves them from this site |
| The CMS | `src/payload.config.ts` and `src/cms/`; first-start content in `src/cms/seed.ts` |

Headlines are split into words on the server (`SplitWords`), so the words are
in the HTML from the first byte. With reduced motion or no script, a split
headline reads exactly like plain text.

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
- **Accounts**: two roles; editors can't create accounts, delete capabilities
  or enquiries, or promote themselves. Passwords need 12+ characters; five
  wrong ones lock the account for 15 minutes; sessions last two hours in an
  `HttpOnly`, `SameSite=Strict` cookie that is `Secure` in production. No API
  keys.
- **No open sign-up.** Until an account exists, Payload lets anyone create the
  first user. This app creates it from `ADMIN_EMAIL` / `ADMIN_PASSWORD`, and in
  production refuses to start without them.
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
- There is no email adapter, so a password-reset email is written to the server
  log rather than sent, and new enquiries send no notification. Add one (e.g.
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
| `ADMIN_EMAIL` | First deploy | The first admin's email. Only read while the database has no accounts |
| `ADMIN_PASSWORD` | First deploy | 12+ characters. Only read while the database has no accounts |
| `ENABLE_EXPERIMENTAL_COREPACK` | Yes | `1`, so Vercel installs with the pnpm pinned in `package.json` (10.28.0), which honours the 24-hour release delay and the install-script allow-list |
| `NEXT_PUBLIC_SERVER_URL` | No | Only to use the admin from an extra domain that isn't this project's, e.g. `https://cms.example.com`. Vercel's own domains work without it |

5. Deploy.

The build log should show pnpm 10.28.0 and Node 22. On the first deploy only,
you should also see `Created the first admin` and `Seeding the PiByte content`.
The route list should include `○ /`, `○ /icon.svg`, `○ /apple-icon.png`,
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

- The opening plays (the letters close up, the π draws itself), then the
  opener's routing tree grows behind the headline, and the headlines rise word
  by word as you scroll. Each capability's picture loops, and the close turns
  through its last word.
- The tab shows the π icon, and `/robots.txt` and `/some-missing-page` (the
  PiByte 404) answer.
- Pasting the address into a chat or social post shows the share picture.
- Leave your own email in the opener's form. It appears under **Enquiries**.

Then:

1. Open `https://<your-project>.vercel.app/admin`, sign in, and change the
   password from your account page.
2. **Replace the placeholder contact details** in **Site settings**.
3. In **Settings → Environment Variables**, delete `ADMIN_PASSWORD` and
   `ADMIN_EMAIL`. They are only read when the database has no accounts.
4. Scope `DATABASE_URL` and `PAYLOAD_SECRET` to **Production** only.
   Otherwise preview deployments would read and write the live content.
   For previews, add a second database user limited to `pibyte-preview`, and
   add the same names scoped to **Preview**: a string ending
   `/pibyte-preview?…`, its own secret, and `ADMIN_*`. Or turn preview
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

Checked in December 2026 with Playwright against a production build in this
container. No MongoDB server could run there, so these runs used Payload's
SQLite adapter in place of MongoDB. The MongoDB build type-checks and
compiles. The page and admin code are the same either way.

- **Motion**, at 1440 and 390 wide and with reduced motion:
  - The opening runs about 4.3 s, draws the π and hands over.
  - Every headline in all eleven sections rises word by word, and the fades,
    the capability pictures, the research card and the team cards enter.
  - Both canvas scenes draw, the close's last word turns, and with reduced
    motion all of it is simply shown, with nothing running.
- **Assets**: Jost and Newsreader (normal and italic) load from this origin;
  no request fails, no console error, no CSP violation, no horizontal scroll,
  in light and dark. The icons, share picture, `/robots.txt` and the 404 are
  served.
- **Enquiry form**:
  - A valid address is saved, lowercased; the same address again is not.
  - A bot-speed submit and a filled hidden field are answered but not saved.
  - The sixth send in an hour from one address gets the error message.
  - An invalid address gets its message.
  - Anonymous `GET` and `POST` on `/api/enquiries` get 403, and even a
    signed-in admin can't create one over the API.
- **Admin**: sign-in works. The dashboard lists Capabilities, Enquiries, Home
  page, Users and Site settings. The Home page has the Opener, Layout,
  Why PiByte, Applied research, Team and Close tabs.

The earlier Larch release was also checked against the static demo: same
section heights and page length at 1440 and 390 wide, the editor role's limits,
foreign-origin cookies refused, account lockout after wrong passwords, and
`/api/graphql` and `/_next/image` answering 404.

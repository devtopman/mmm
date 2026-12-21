# Our Story

A private, four-chapter photo love story for two people, with a shared
live **notes wall** so the two of you can leave messages for each other.
Plain static site — HTML, CSS, a little JavaScript. No build step.

- **Chapters:** met by accident → getting social → inseparable → one room, one life
- **Editable** title, names, and every caption (click the text; saved per device)
- **Shared notes** synced live between both of you via Supabase

---

## 1. Add your photos

Put images in the [`img/`](img/) folder using the names listed in
[`img/README.md`](img/README.md). Missing photos just show a placeholder.

## 2. Set up the shared notes (Supabase)

The notes wall needs a free Supabase project. Without it, notes still
work but save on each device only (no syncing).

1. Create a free project at **https://supabase.com**.
2. In the Supabase dashboard, open **SQL Editor** and run:

   ```sql
   create table public.notes (
     id uuid primary key default gen_random_uuid(),
     side text not null check (side in ('a','b')),
     body text not null,
     created_at timestamptz not null default now()
   );

   alter table public.notes enable row level security;

   -- Simple open policies (fine for a private 2-person site).
   create policy "read notes"   on public.notes for select using (true);
   create policy "add notes"    on public.notes for insert with check (true);
   create policy "delete notes" on public.notes for delete using (true);
   ```

3. Turn on realtime for the table: **Database → Publications →
   `supabase_realtime`** → enable **`notes`**. (Or in **Table Editor**,
   open the `notes` table → toggle **Realtime**.)
4. Open **Settings → API**, copy the **Project URL** and the
   **`anon` public** key, and paste them into [`config.js`](config.js).

> The `anon` key is a *public* key and is meant to ship in the page —
> safe to commit. Never put the **`service_role`** secret key in the repo.

### Want it more private?
These open policies let anyone who has your URL + anon key read/write the
notes. For just the two of you that's usually fine. To lock it down you
can add Supabase Auth (email magic links) and change the policies to
`using (auth.uid() is not null)`. Ask and this can be wired up.

## 3. Push to GitHub

```bash
cd path/to/this/folder
git init
git add .
git commit -m "Our Story site"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

## 4. Deploy to Vercel

1. Go to **https://vercel.com/new** and import the GitHub repo.
2. Framework preset: **Other**. Build command: **none**. Output dir: **`./`**.
3. Click **Deploy**. Done — it's a static site, so there's nothing to build.

Every `git push` afterward redeploys automatically.

---

## Files

| File            | What it is                                  |
|-----------------|---------------------------------------------|
| `index.html`    | The whole site (structure, styles, scripts) |
| `config.js`     | Your Supabase URL + anon key                |
| `img/`          | Your photos                                 |
| `.gitignore`    | Keeps editor/OS junk out of the repo        |

## Local preview

Because `config.js` and `img/` load as separate files, open it through a
tiny local server rather than double-clicking (file:// blocks some loads):

```bash
# Python 3
python -m http.server 8000
# then visit http://localhost:8000
```

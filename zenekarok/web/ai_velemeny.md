# Code review: Rock zenekarok

A review of the whole `web` project (React frontend and Express backend), written on 23 December 2026.

**How it was checked:** I read every source file, ran the TypeScript check (`tsc`) and ESLint, and called the API with `curl`. I didn't click through the pages in a browser. I didn't send a real upload either, so nothing was added to the database; the two POST tests below were both rejected before reaching it.

## Summary

The project works and is well organized for a practice exam. The pages load real data, errors reach the user through a shared message box, and the folder structure (`pages`, `components`, `context`, `types`) is clean.

The most useful improvements are:

1. **Make `npm run build` pass.** One unused import currently stops it.
2. **Make the "active years" calculation robust.** Today it only works if the text is in exactly the right format.
3. **Remove repeated code.** The same fetch-and-show-message code appears six times.
4. **Validate input on both sides.** The upload form sends anything, and the backend crashes on one kind of bad request.

## What you did well

- **Error handling in `fetch`:** you check `res.ok` and throw `data.message`, so the backend's Hungarian messages reach the user. You also handle `err` correctly as `unknown` with `instanceof Error`.
- **`finally` for the loading state:** loading always ends, whether the request succeeds or fails.
- **A global message box (context):** one `UzenetDoboz` serves every page, and the `id: Date.now()` trick restarts its timer for each new message.
- **Typed props and data:** `Zenekar`, `Stilus` and `ZenekarKartyaProps` mean TypeScript catches typos in field names.
- **The style name comes from the backend:** joining it in SQL is simpler than looking it up in the frontend.
- **Layout:** the navbar stays fixed, only the page scrolls, and the message box stays visible.
- **`createApp({ pool })` in the backend:** passing the database in makes the API testable, which is a good design choice.

## 1. Bugs and risks

### 1.1 `npm run build` fails

`tsc` reports:

```
src/context/UzenetContext.tsx(1,8): error TS6133: 'React' is declared but its value is never read.
```

The build runs this type check first, so it fails. Remove `React` from the first import in [UzenetContext.tsx](frontend/src/context/UzenetContext.tsx:1). If you need the types, import them: `type Dispatch, type SetStateAction`.

The same applies to [uzenetContextErtek.ts](frontend/src/types/uzenetContextErtek.ts:5), which uses `React.Dispatch` without importing `React`. That works only because React's types are available globally. An explicit import is clearer:

```ts
import { type Dispatch, type SetStateAction } from "react";
```

### 1.2 The "active years" calculation is fragile

[ZenekarKartya.tsx:8](frontend/src/components/ZenekarKartya.tsx:8) splits on the en dash only and checks for exactly `"napjainkig"`. It gives a wrong result (`NaN`) for any of these:

| Input | Problem |
|---|---|
| `1978-2000` from a source other than your form | hyphen, not en dash |
| `1978–napjaink` | the sample page uses "napjaink" |
| `1978–napjainkig ` | trailing space |

The form only converts the *first* hyphen ([UjZenekar.tsx:126](frontend/src/pages/UjZenekar.tsx:126)), so the card depends on the form doing its job. It's safer if the card handles every case itself. Write a small function **outside** the component, so it's easy to test:

```ts
function aktivEvekSzama(aktivEvek: string): number | null {
  const [kezdo, vege] = aktivEvek.split(/[\u2013-]/).map((s) => s.trim());
  const kezdoEv = Number(kezdo);
  const vegeEv = Number(vege) || new Date().getFullYear(); // "napjainkig", "napjaink", ...

  if (!kezdoEv || vegeEv < kezdoEv) return null; // not a valid range
  return vegeEv - kezdoEv;
}
```

The card then shows a clear message when the result is `null`, instead of `NaN`.

**Decide:** does 1970–1991 count as 21 or 22 years? Subtraction gives 21. Either is fine, but choose deliberately.

### 1.3 The backend crashes on a request without a body

Tested: a POST with no JSON body returns **500 with an HTML stack trace**. In Express 5, `req.body` is then `undefined`, and `data[mezo]` throws. Your own frontend always sends a body, but a backend should never crash on bad input.

In [app.js:34](backend/app.js:34):

```js
const data = req.body ?? {};
```

A POST with `{}` already works correctly: `400 {"message":"A név megadása kötelező"}`.

### 1.4 The backend inserts whatever it receives

[app.js:52](backend/app.js:52) passes the whole request body to `INSERT ... SET ?`. `mysql2` escapes it, so this is not an SQL injection risk. But any unknown field (say, a typo) causes a database error, and the user only sees "Adatbázis hiba lépett fel." Build the object from the columns you expect:

```js
const { nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url } = data;
const ujZenekar = { nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url };
```

### 1.5 The backend sends internal error details

Every 500 response includes `err: err`, the raw MySQL error. It can reveal table names and SQL. Log it on the server with `console.error(err)` and send only the `message`.

### 1.6 Double click on "Feltöltés"

Nothing stops a second click while the first upload is running. That causes a second insert, or a database error. `zenekarok.id` is a primary key, so two requests that read the same `MAX(id)` can't both succeed.

Add a `kuldes` (sending) state and use `disabled={kuldes}` on the button. If you can change the database, `AUTO_INCREMENT` on `zenekarok.id` would also remove the need for the `MAX(id) + 1` query. Your `stilusok` table already has it.

### 1.7 The mobile menu can stay open on wide screens

[Navbar.tsx:45](frontend/src/components/Navbar.tsx:45): if the menu is open when the window gets wider, it stays visible, and the button to close it is hidden. Add `sm:hidden` to that div. Closing the menu when a link is tapped is already done.

### 1.8 Blank page after a failed load

On [Zenekarok.tsx](frontend/src/pages/Zenekarok.tsx:36), if loading fails, the message disappears after 5 seconds and the page stays empty. Show a short text when loading is done and `zenekarok` is still `null`, e.g. "Nem sikerült betölteni a zenekarokat."

## 2. Repeated code

### 2.1 Showing a message takes two calls every time

This pattern appears six times:

```tsx
setUzenet({ id: Date.now(), szoveg: "...", tipus: "hiba" });
setMegjelenitve(true);
```

Put one function in the context instead:

```tsx
function mutatUzenet(szoveg: string, tipus: Uzenet["tipus"]) {
  setUzenet({ id: Date.now(), szoveg, tipus });
  setMegjelenitve(true);
}
```

Each page then needs one line: `mutatUzenet("Sikeres beszúrás.", "siker")`. Forgetting `setMegjelenitve(true)` becomes impossible.

### 2.2 The API address is defined in every page

`import.meta.env.VITE_API_URL` is copied into every page that fetches. A typo here caused the "The string did not match the expected pattern" error twice (`APU_URL`, then `VITE_API_KEY`). Define it once:

```ts
// src/api.ts
export const API = import.meta.env.VITE_API_URL;
```

Then use `import { API } from "../api";`. A typo in an import name is a TypeScript error immediately, instead of a confusing runtime error.

### 2.3 The fetch logic is duplicated

`Zenekarok` and `UjZenekar` contain almost the same `fetch → json → check ok → throw` code. A small helper in the same `api.ts` file removes that:

```ts
export async function apiGet<T>(utvonal: string): Promise<T> {
  const res = await fetch(`${API}${utvonal}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}
```

Usage: `setZenekarok(await apiGet<Zenekar[]>("/zenekar"));`.

### 2.4 The navigation links are written twice

[Navbar.tsx](frontend/src/components/Navbar.tsx) repeats the same three links, with the same long `className` function, for desktop and mobile. Put them in an array and `.map()` over it:

```tsx
const linkek = [
  { to: "/", szoveg: "Kezdőoldal" },
  { to: "/zenekarok", szoveg: "A rock zene nagy csapatai" },
  { to: "/hozzaadasZenekar", szoveg: "Együttes feltöltése" },
];
```

The `className` function can go in a constant as well. Adding a page then means changing one line instead of two blocks.

### 2.5 The backend repeats the error response

The same `res.status(500).json({ message: "Adatbázis hiba lépett fel.", ... })` appears four times in `app.js`. A small `adatbazisHiba(res, err)` function would handle the logging from point 1.5 in one place.

## 3. The upload form

### 3.1 Eight `useState`s for one form

[UjZenekar.tsx](frontend/src/pages/UjZenekar.tsx:11) has a separate state for every field. One object is easier to send and reset:

```tsx
const [urlap, setUrlap] = useState({
  nev: "", stilus_id: 0, orszag: "", varos: "",
  aktiv_evek: "", tagok: "", legsikeresebb_album: "", kep_url: "",
});

function valtozas(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
  setUrlap({ ...urlap, [e.target.name]: e.target.value });
}
```

Give every input a `name` that matches the field (`name="orszag"`) and `onChange={valtozas}`. The request body is then simply `JSON.stringify(urlap)`. Remember to convert `stilus_id` to a number before sending.

Also: starting with `""` instead of `null` makes the inputs **controlled** (`value={urlap.nev}`), so you can clear the form after a successful upload.

### 3.2 Use a `<form>` element

A real `<form onSubmit={...}>` with `<button type="submit">` gives you, for free:

- submitting with **Enter**
- browser validation with `required` on the name and style fields
- `type="url"` on the picture link, so the browser checks its format

In the submit handler, call `e.preventDefault()` first so the page doesn't reload.

### 3.3 Validate before sending

The backend checks only the name and style. Checking the active years in the frontend gives a much better message than a `NaN` on the card later. For example, a regex for `1978-2000` or `1978-napjainkig`:

```ts
/^\d{4}\s*[\u2013-]\s*(\d{4}|napjainkig|napjaink)$/
```

The database currently has test entries like `1234–2345`, which a year check (between 1900 and the current year, start before end) would also catch. Delete them before the exam if they're not wanted.

### 3.4 Smaller things in the form

- The "–– Válassz ––" option can be selected again. Add `disabled` to it.
- "Az együttes **V**árosa" has a capital V in the middle of the sentence.
- After a successful upload you go to `/`. Going to `/zenekarok` would show the new band straight away.
- `let navigate` should be `const navigate` (ESLint error `prefer-const`).
- Remove `console.log(data)` on line 27.
- The function is called `fetchTipusok` but fetches styles; `fetchStilusok` would match.

## 4. Types

- **Nullable columns:** in the database only `id` and `nev` are `NOT NULL`. Types like `orszag: string` claim more than the data guarantees. Your current data has no `NULL`s, but a band uploaded with empty fields would. Use `orszag: string | null` and so on, and TypeScript will remind you to handle the empty case, e.g. `{zenekar.orszag ?? "Ismeretlen"}`.
- **`stilus_nev` vs `stilus_neve`:** the band uses `stilus_nev` and the style uses `stilus_neve`. Using the same name in your SQL alias (`AS stilus_neve`) avoids confusion.
- **One file per small type** is fine, but types that belong together (`Zenekar` and `ZenekarKartyaProps`) could share a file. `ZenekarKartyaProps` is often defined right in the component file, because only that component uses it.

## 5. Smaller suggestions

- **Unused information:** the card shows "Származási helye" with only the country, though `varos` exists: `{zenekar.varos}, {zenekar.orszag}`.
- **Button text:** the card button says "Aktív évek", but it shows the *number* of active years. The sample page uses "Aktív évek száma".
- **`API` inside components:** it never changes, so it can live outside the component (or in `api.ts`, see 2.2). This also clears the ESLint "missing dependency" warnings.
- **`uzenet?.tipus` in `UzenetDoboz`:** `uzenet` is never `undefined`, so the `?.` and the `?? uzenetStilusok.info` fallback are unnecessary.
- **Fast refresh error in `UzenetContext.tsx`:** ESLint wants component files to export only components. Moving `useUzenet` into its own file (e.g. `useUzenet.ts`) fixes it. It only affects hot reloading during development.
- **SQL join:** the subquery for the style name works. A `LEFT JOIN stilusok s ON s.id = z.stilus_id` is the more common form, and easier to extend.
- **`dotenv.config()`** is called in both `server.js` and `app.js`. Once in `server.js` is enough.
- **`.env` in the frontend is not in `.gitignore`.** It only holds a local address now, so it's harmless. The usual practice is to commit a `.env.example` with the variable names and ignore the real `.env`.
- **Formatting:** some files use `'single quotes'` and no semicolons, others use double quotes and semicolons. Running Prettier on save keeps it consistent.

## 6. Something to learn next: tests

Your backend already has `vitest` and `supertest` installed, and `createApp({ pool })` lets you pass a fake database. A first test could check the validation:

```js
import request from "supertest";
import { test, expect } from "vitest";
import { createApp } from "./app.js";

test("a név kötelező", async () => {
  const app = createApp({ pool: { query: () => {} } });
  const res = await request(app).post("/api/ujzenekar").send({});
  expect(res.status).toBe(400);
});
```

The `aktivEvekSzama` function from 1.2 is also easy to test, because it's a plain function outside the component.

## Suggested order

1. Remove the unused `React` import (1.1). This takes a minute and fixes the build.
2. Make the active years calculation robust (1.2).
3. Fix `req.body ?? {}` and pick only the expected fields (1.3, 1.4).
4. Add `mutatUzenet` and `api.ts` (2.1–2.3). This shortens every page.
5. Rework the form: one state object, `<form>`, validation, disabled button (3.1–3.3, 1.6).
6. Everything else, when you have time.

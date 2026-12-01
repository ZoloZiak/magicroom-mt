# Refaktoring — 2026-11-29 (vetva `refactor/structure`)

Cieľ: kód, ktorý dáva zmysel na prvý pohľad, bez zmeny verejného webu, a zatvorenie bezpečnostných dier v admine.

## Overenie

- Statický build (`dist/client`, všetky verejné stránky, sitemap, RSS, obrázky, CSS/JS) je **bajt po bajte rovnaký** ako na `main` @ 42944ba, kontrolované po každom kroku.
- Unit testy: 104 → 109 (nové: GitHub helpery, form helper, skutočné testy admin-auth namiesto tautológie).
- Admin flow overený na dev serveri: falošná cookie → presmerovanie na login, správne heslo → dashboard, logout funguje.

## Commity

1. **Upratanie:** zmazané commitnuté `.astro/` cache a zatúlaný `magicroom-mt/.astro/`, oprava preklepu `.astrol` v `.gitignore`.
2. **Admin API:** 8 save endpointov kopírovalo GitHub GET/PUT kód a natvrdo `ZoloZiak/magicroom-mt/main` (872 riadkov). Teraz `05-lib/github-content.ts` (`updateContentJson`), `05-lib/form.ts`, `05-lib/api.ts` (~490 riadkov).
3. **Jeden zoznam stránok:** `05-lib/routes.ts`. Z neho sa odvodzuje `SLUG_MAP` v `i18n.ts` aj `getStaticPaths` v `[...rest].astro`.
4. **Dáta:** `03-data/content.ts` (509 riadkov) rozdelený na `03-data/content/{images,home,services,dresses,decor,gallery,blog,partners,contact,consignment}.ts`; `index.ts` zachováva import `@/03-data/content`.
5. **i18n:** `translations.ts` už nere-exportuje `Language`/`getRelativeHref`; komponenty ich berú z `i18n.ts`.
6. **Bezpečnosť (iba admin):**
   - Session cookie bola konštanta `authenticated` a kontrolovala sa iba jej existencia. Teraz `<expiresAt>.<HMAC>` podpísaná `ADMIN_SESSION_SECRET` alebo `ADMIN_PASSWORD` (`05-lib/admin-auth.ts`). Zmena hesla odhlási všetky relácie.
   - Zmazaný nepoužívaný `api/admin/github.ts`, ktorý s falošnou cookie zapísal ľubovoľný súbor do repa.
   - `GET /api/admin/analytics` vracal mená, telefóny a e-maily z rezervácií komukoľvek. Teraz iba pre admina.
   - Save/upload endpointy vyžadujú prihlásenie; `save-content` a `upload-gallery-item` odmietajú názvy s `../`.
   - Heslo sa už nevypisuje na `/admin/help` ani nie je natvrdo v testoch (E2E berie `ADMIN_PASSWORD` z prostredia).

## Čo zostalo zámerne tak, ako bolo

- **Admin ukladanie v produkcii nefunguje** (už pred refaktorom): save endpointy nemajú `prerender = false`, takže sa vygenerujú ako statické súbory. Zapnutie = samostatné rozhodnutie s majiteľkou, lebo admin by začal commitovať na `main`.
- `vercel.json` rewrites `/o-nas → /sk/o-nas` sú pravdepodobne mŕtve (statické súbory majú prednosť), ale v produkcii som ich neoveroval, takže ostali.
- `.agents/` (skilly pre AI agentov) ostali, nemajú vplyv na web.

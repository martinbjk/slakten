# Släkten Björck · Berglind

Släkthistoria för Simnatorpssläkten, Björck, Getinge (Frida) och Berglind/Bergmark – sparad för framtida generationer.

## Lägg upp sajten på GitHub Pages

1. Logga in på github.com och klicka **New repository**.
2. Döp det till `slakten` (eller vad du vill). Välj **Public**. Klicka **Create repository**.
3. Klicka **uploading an existing file**.
4. Packa upp zip-filen på datorn och dra in **allt innehåll** i mappen (index.html, style.css, app.js, data.js, favicon.svg, README.md, .nojekyll och mapparna `bilder` och `.github`).
5. Klicka **Commit changes**.
6. Gå till **Settings → Pages**.
7. Under **Branch**, välj `main` och mappen `/ (root)`. Klicka **Save**.
8. Vänta 1–2 minuter. Sajten finns sedan på `https://DITT-NAMN.github.io/slakten/`.

## Innan du publicerar – ändra i `data.js`

Överst i `data.js` finns `CONFIG`:

1. `kontaktEpost` – din e-post (dit tipsen går).
2. `githubRepo` – ditt användarnamn/repo, t.ex. `martinbjk/slakten`.
3. `bildmapp` – valfritt: länk till en delad Google Drive-mapp där släkten kan ladda upp bilder.

## Lägga till en person

Öppna `data.js`, kopiera en rad under `PERSONER` och ändra. Exempel:

```js
nyperson: { n: "Förnamn Efternamn", b: 1920, d: 1999, p: ["far-id","mor-id"], g: "sim", t: "Kort beskrivning" },
```

- `p` = föräldrarnas id (far först, mor sedan)
- `g` = gren: `sim`, `get`, `ber` eller `us`
- `liv: true` = levande person – bara födelseår visas
- Bilder läggs i mappen `bilder/` och anges med `img: "filnamn.jpg"`

Barn, syskon och släktskap räknas ut automatiskt.

## Tips från släkten

Tips kommer via e-post eller som **Issues** i GitHub-repot. Slå på Issues under **Settings → General → Features** om de inte redan är på.

## Källor

Henrik Berglind: *Fädernet* (1971) · Annalisa Sjöberg: *Simnatorpssläkten* · Karin Henry: *Syskonen Jonsson från Simnatorp* (2014) · familjens egna sammanställningar.

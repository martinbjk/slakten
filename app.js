/* Släkten Björck · Berglind – sajtens logik. Innehållet finns i data.js. */
(function () {
  "use strict";

  const P = PERSONER;
  const app = document.getElementById("app");
  const HUVUD = CONFIG.huvudperson;

  /* ---------- Hjälpfunktioner ---------- */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const wp = term => "https://sv.wikipedia.org/w/index.php?search=" + encodeURIComponent(term) + "&go=G%C3%A5";
  const gmaps = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  const osm = (lat, lng) => `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=12/${lat}/${lng}`;
  const ext = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)} ↗</a>`;

  function yrs(p) {
    if (!p) return "";
    if (p.liv) return p.b ? "f. " + p.b : "";
    if (p.b && p.d) return p.b + "–" + p.d;
    if (p.b) return "f. " + p.b;
    if (p.d) return "d. " + p.d;
    return "";
  }

  // Barn och makar räknas fram ur föräldra- och make-fälten
  const BARN = {};
  const MAKAR = {};
  Object.keys(P).forEach(id => {
    (P[id].p || []).forEach(f => { (BARN[f] = BARN[f] || []).push(id); });
    (P[id].sp || []).forEach(s => {
      (MAKAR[id] = MAKAR[id] || new Set()).add(s);
      (MAKAR[s] = MAKAR[s] || new Set()).add(id);
    });
  });
  const barn = id => (BARN[id] || []).slice().sort((a, b) => (parseInt(P[a].b) || 9999) - (parseInt(P[b].b) || 9999));
  const makar = id => Array.from(MAKAR[id] || []).filter(s => P[s]);
  const syskon = id => {
    const f = P[id].p || [];
    const s = new Set();
    f.forEach(x => barn(x).forEach(c => c !== id && s.add(c)));
    return Array.from(s);
  };

  // Martins raka linje (alla anor)
  const ANOR = new Set();
  (function walk(id) { if (!P[id] || ANOR.has(id)) return; ANOR.add(id); (P[id].p || []).forEach(walk); })(HUVUD);

  // Föräldrar och far-/morföräldrar: deras barns grenar (fastrar, farbröder, mostrar m.fl.) visas utfällda
  const NARA = new Set();
  (P[HUVUD].p || []).forEach(f => { NARA.add(f); (P[f] && P[f].p || []).forEach(g => NARA.add(g)); });
  const farg = g => (GRENAR[g] || {}).farg || "#888";
  function plink(id, extra) {
    const p = P[id];
    if (!p) return esc(id);
    return `<a class="plank" href="#/person/${id}" style="--g:${farg(p.g)}">${esc(p.n)}${extra !== false && yrs(p) ? ` <span class="ar">${yrs(p)}</span>` : ""}</a>`;
  }
  function pcard(id, cls) {
    const p = P[id];
    if (!p) return `<div class="pkort tom">okänd</div>`;
    return `<a class="pkort ${cls || ""} ${ANOR.has(id) ? "ana" : ""}" href="#/person/${id}" style="--g:${farg(p.g)}">
      <span class="pnamn">${esc(p.n)}</span><span class="ar">${yrs(p)}</span></a>`;
  }

  /* ---------- Släktskap till huvudpersonen ---------- */
  function uppat(start) {
    const dist = new Map([[start, { g: 0, väg: [] }]]);
    const kö = [start];
    while (kö.length) {
      const id = kö.shift();
      const d = dist.get(id);
      (P[id] && P[id].p || []).forEach((f, i) => {
        if (!dist.has(f)) { dist.set(f, { g: d.g + 1, väg: d.väg.concat(i === 0 ? "far" : "mor") }); kö.push(f); }
      });
    }
    return dist;
  }
  function anord(väg) {
    const delar = [];
    for (let i = 0; i < väg.length; i += 2) delar.push(väg.slice(i, i + 2).join(""));
    return delar.join("s ");
  }
  function term(n) { return ["", "syskon", "kusin", "syssling", "brylling", "pyssling"][n] || (n - 1) + "-männing"; }
  function nedat(n) { return n === 1 ? "barn" : n === 2 ? "barnbarn" : n === 3 ? "barnbarnsbarn" : "ättling i " + n + ":e led"; }

  function blodsband(id) {
    if (id === HUVUD) return { text: "huvudperson" };
    const a = uppat(HUVUD), b = uppat(id);
    let bäst = null;
    a.forEach((da, anc) => {
      if (b.has(anc)) {
        const db = b.get(anc);
        if (!bäst || da.g + db.g < bäst.ga + bäst.gb) bäst = { anc, ga: da.g, gb: db.g, väg: da.väg };
      }
    });
    if (!bäst) return null;
    const { ga, gb, väg, anc } = bäst;
    let text;
    if (gb === 0) text = anord(väg);
    else if (ga === 0) text = nedat(gb);
    else {
      text = term(Math.min(ga, gb));
      if (ga > gb) text = anord(väg.slice(0, ga - gb)) + "s " + text;
      if (gb > ga) text = text + "s " + nedat(gb - ga);
    }
    return { text, anc };
  }
  function slaktskap(id) {
    const r = blodsband(id);
    const namn = P[HUVUD].n.split(" ")[0];
    if (r && r.text === "huvudperson") return `Det här är ${esc(P[HUVUD].n)}, som sammanställt sajten.`;
    if (r) return `<strong>${esc(namn)}s ${esc(r.text)}</strong>${r.anc !== id ? ` · gemensam ana: ${plink(r.anc, false)}` : ""}`;
    for (const s of makar(id)) {
      const rs = blodsband(s);
      if (rs) return `Ingift – gift med ${plink(s, false)} (${esc(namn)}s ${esc(rs.text === "huvudperson" ? "själv" : rs.text)})`;
    }
    // Ana till en släkting (t.ex. kusinernas farfar)
    const ko = [[id, 0]], sett = new Set([id]);
    let hitDjup = null; const hit = [];
    while (ko.length) {
      const [x, d] = ko.shift();
      if (hitDjup !== null && d > hitDjup) break;
      if (d > 0) {
        const rb = blodsband(x);
        if (rb) { hitDjup = d; hit.push([x, rb]); continue; }
      }
      barn(x).forEach(c => { if (!sett.has(c)) { sett.add(c); ko.push([c, d + 1]); } });
    }
    if (hit.length) {
      const PLUR = { kusin: "kusiner", syssling: "sysslingar", brylling: "bryllingar", pyssling: "pysslingar" };
      const grupper = new Map();
      hit.forEach(([x, rb]) => {
        const v = uppat(x).get(id);
        const ord = v && v.väg.length ? anord(v.väg) : "ana i " + hitDjup + ":e led";
        if (!grupper.has(ord)) grupper.set(ord, []);
        grupper.get(ord).push([x, rb.text]);
      });
      const lista = a => a.length < 2 ? a[0] : a.slice(0, -1).join(", ") + " och " + a[a.length - 1];
      const delar = [...grupper].map(([ord, xs]) => {
        const texter = [...new Set(xs.map(([, t]) => t))];
        let rel;
        if (texter.length === 1) {
          const t = texter[0], sista = t.split(" ").pop();
          const tp = xs.length > 1 && PLUR[sista] ? t.slice(0, -sista.length) + PLUR[sista] : t;
          rel = `${lista(xs.map(([x]) => plink(x, false)))} (${esc(namn)}s ${esc(tp)})`;
        } else {
          rel = lista(xs.map(([x, t]) => `${plink(x, false)} (${esc(namn)}s ${esc(t)})`));
        }
        return `${ord.charAt(0).toUpperCase() + ord.slice(1)} till ${rel}`;
      });
      return delar.join("<br>");
    }
    // Syskon till någon som finns i en släktings anlinje
    const sys = new Set();
    (P[id].p || []).forEach(f => barn(f).forEach(c => { if (c !== id) sys.add(c); }));
    for (const s of sys) {
      if (blodsband(s) || barn(s).length) return `Syskon till ${plink(s, false)}`;
    }
    return "Ingen känd släktskap ännu – vet du hur? Tipsa!";
  }

  /* ---------- Tips-länkar ---------- */
  function tipsUrl(amne, text) {
    const body = (text || "") + "\n\nSkriv ditt tips här:\n\n\nDitt namn och hur du är släkt:\n";
    return {
      mail: `mailto:${CONFIG.kontaktEpost}?subject=${encodeURIComponent("Släktsajten: " + amne)}&body=${encodeURIComponent(body)}`,
      gh: `https://github.com/${CONFIG.githubRepo}/issues/new?title=${encodeURIComponent(amne)}&labels=tips&body=${encodeURIComponent(body)}`
    };
  }
  function tipsRuta(amne) {
    const u = tipsUrl(amne, "Gäller: " + amne);
    return `<div class="tipsruta"><span>Vet du mer, eller har du bilder?</span>
      <a class="knapp" href="${u.mail}">✉ Tipsa via e-post</a>
      <a class="knapp sek" href="${u.gh}" target="_blank" rel="noopener">Tipsa via GitHub</a></div>`;
  }

  /* ---------- Sidor ---------- */
  const IKON = {
    trad: '<path d="M12 22v-6M12 16c-4 0-7-2.5-7-6 0-2.5 2-4 3-4.5C8.5 3 10 2 12 2s3.5 1 4 3.5c1 .5 3 2 3 4.5 0 3.5-3 6-7 6z"/>',
    bok: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    karta: '<path d="M12 22s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    tid: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    bild: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 8"/>',
    sok: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    hjarta: '<path d="M4 4h16v12H8l-4 4z"/><path d="M8 9h8M8 12h5"/>',
    hem: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'
  };
  const ikon = (n, k) => `<svg class="${k || "ikon"}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IKON[n]}</svg>`;

  function antalBilder() {
    const s = new Set();
    Object.keys(P).forEach(id => P[id].img && s.add(P[id].img));
    BERATTELSER.forEach(b => { b.img && s.add(b.img); (b.bilder || []).forEach(x => s.add(x[0])); });
    return s.size;
  }

  function startsida() {
    const antal = Object.keys(P).length;
    const aldst = Math.min(...Object.values(P).map(p => parseInt(p.b) || 9999));
    const rutor = [
      ["#/trad", "trad", "Släktträd", antal + " personer i fyra grenar"],
      ["#/berattelser", "bok", "Berättelser", BERATTELSER.length + " berättelser om släkten"],
      ["#/platser", "karta", "Platser", Object.keys(PLATSER).length + " platser på karta"],
      ["#/tidslinje", "tid", "Tidslinje", aldst + " till idag"],
      ["#/bilder", "bild", "Bilder", antalBilder() + " fotografier"],
      ["#/sok", "sok", "Sök", "Hitta en person"]
    ].map(([h, i, t, u]) => `<a class="ruta" href="${h}">${ikon(i)}<span class="ruta-titel">${t}</span><span class="ruta-under">${u}</span></a>`).join("");

    const grenbild = { sim: "brollop-1896-hela-bilden.jpg", get: "frida-portratt.jpg", ber: "henrik-berglind.jpg", us: null };
    const grenar = Object.keys(GRENAR).map(g => `
      <a class="gren2" href="#/trad/${g}" style="--g:${GRENAR[g].farg}">
        ${grenbild[g] ? `<img src="bilder/${grenbild[g]}" alt="" loading="lazy">` : ""}
        <span class="gren2-text"><span class="gren-namn">${esc(GRENAR[g].namn)}</span><span>${esc(GRENAR[g].text)}</span></span></a>`).join("");

    const ber = BERATTELSER.map(berKort).join("");
    return `
      <section class="hero2" style="background-image:linear-gradient(180deg,rgba(30,20,10,.35),rgba(30,20,10,.85)),url('bilder/brollop-1896-hela-bilden.jpg')">
        <p class="overrubrik">Sparat för framtida generationer</p>
        <h1>${esc(CONFIG.titel)}</h1>
        <p class="hero2-text">Tre rötter – Simnatorp i Småland, Getinge i Halland och Bergslagen i Västmanland – från ${aldst} till idag.</p>
        <a class="knapp ljus" href="#/berattelse/moten">Börja här: Två släkter möts →</a>
        <span class="hero2-bildtext">Bröllopet i Simnatorp, 26 juni 1896</span>
      </section>

      <section>
        <h2 class="rubrik-liten">Utforska</h2>
        <div class="rutor">${rutor}</div>
      </section>

      <section>
        <div class="rubrikrad"><h2 class="rubrik-liten">Berättelser</h2><a href="#/berattelser">Alla →</a></div>
        <div class="karusell">${ber}</div>
      </section>

      <section>
        <h2 class="rubrik-liten">Släktens grenar</h2>
        <div class="grenar2">${grenar}</div>
      </section>

      <section>
        <div class="rubrikrad"><h2 class="rubrik-liten">Martins anor</h2><a href="#/trad">Hela trädet →</a></div>
        ${anorSidor()}
      </section>

      <section>
        <h2 class="rubrik-liten">Martins kusiner</h2>
        ${kusiner()}
      </section>

      <section class="bidra-band">
        <h2>Hjälp till att bevara släktens historia</h2>
        <p>Har du gamla fotografier, brev, minnen eller rättelser? Allt är värdefullt – även vem som står på en bild.</p>
        <a class="knapp" href="#/bidra">Så bidrar du</a>
      </section>`;
  }

  // Anor generation för generation, med far-/mor-etiketter
  function anorLista(id, led) {
    const rubrik = ["", "Föräldrar", "Far- och morföräldrar", "Tredje ledet", "Fjärde ledet", "Femte ledet", "Sjätte ledet"];
    let gen = [[id, ""]];
    const rader = [];
    for (let g = 1; g <= led; g++) {
      gen = gen.flatMap(([x, väg]) => {
        const f = (P[x] && P[x].p) || [];
        return [[f[0] || null, väg + "far"], [f[1] || null, väg + "mor"]].filter(y => y[0]);
      });
      if (!gen.length) break;
      rader.push(`<div class="anor-sida"><h3>${rubrik[g] || g + ":e led"}</h3><div class="anled">${gen.map(([x, väg]) => {
        const del = []; for (let i = 0; i < väg.length; i += 6) del.push(väg.slice(i, i + 6));
        const etikett = anord(väg.match(/far|mor/g));
        return `<a class="anor-kort" href="#/person/${x}" style="--g:${farg(P[x].g)}"><span class="anor-rel">${esc(etikett)}</span><span class="pnamn">${esc(P[x].n)}</span><span class="ar">${yrs(P[x])}</span></a>`;
      }).join("")}</div></div>`);
    }
    return `<div class="anor-gen">${pcard(id, "jag")}${rader.join("")}</div>`;
  }

  // Kusiner grupperade efter förälder (fars och mors syskon)
  function kusiner() {
    const f = P[HUVUD].p || [];
    const grupper = [];
    f.forEach((foralder, i) => {
      syskon(foralder).forEach(s => {
        const b = barn(s);
        if (b.length) grupper.push({ s, b, sida: i === 0 ? "Fars sida" : "Mors sida" });
      });
    });
    if (!grupper.length) return "";
    return `<div class="kusin-grid">${grupper.map(gr => `
      <div class="kusin-grupp" style="--g:${farg(P[gr.s].g)}">
        <span class="anor-rel">${gr.sida} · barn till</span>
        <a class="kusin-foralder" href="#/person/${gr.s}">${esc(P[gr.s].n)}</a>
        <div class="lankrad">${gr.b.map(x => plink(x, false)).join("")}</div>
      </div>`).join("")}</div>`;
  }

  // Anor uppdelade på fars och mors sida, med släktskapsnamn
  function anorSidor() {
    const fp = (P[HUVUD].p || []);
    const sida = (start, forsta, titel) => {
      if (!start) return "";
      const rader = [];
      let led = [[start, forsta]];
      for (let g = 0; g < 4 && led.length; g++) {
        rader.push(`<div class="anled">${led.map(([id, namn]) => `
          <a class="anor-kort ${id ? "" : "tom"}" ${id ? `href="#/person/${id}"` : ""} style="--g:${id ? farg(P[id].g) : "#ccc"}">
            <span class="anor-rel">${namn}</span>
            <span class="pnamn">${id ? esc(P[id].n) : "okänd"}</span>
            ${id ? `<span class="ar">${yrs(P[id])}</span>` : ""}</a>`).join("")}</div>`);
        led = led.flatMap(([id, namn]) => {
          const f = (id && P[id].p) || [];
          if (!id) return [];
          const bas = namn.replace(/^(.)/, c => c.toLowerCase());
          const far = g === 0 ? bas + "far" : bas + "s far", mor = g === 0 ? bas + "mor" : bas + "s mor";
          return [[f[0] || null, far.charAt(0).toUpperCase() + far.slice(1)], [f[1] || null, mor.charAt(0).toUpperCase() + mor.slice(1)]];
        }).filter(x => x[0] || g < 2);
      }
      return `<div class="anor-sida"><h3>${titel}</h3>${rader.join("")}</div>`;
    };
    return `<div class="anor-tva">${sida(fp[0], "Far", "Fars sida")}${sida(fp[1], "Mor", "Mors sida")}</div>`;
  }

  function anortavla(id, led) {
    let kol = [[id]];
    for (let i = 0; i < led; i++) {
      kol.push(kol[i].flatMap(x => { const f = (x && P[x] && P[x].p) || []; return [f[0] || null, f[1] || null]; }));
    }
    const rubrik = ["", "Föräldrar", "Far- och morföräldrar", "Farfars & morfars föräldrar", "Femte ledet"];
    return `<div class="anortavla">${kol.map((c, i) => `
      <div class="ankol"><div class="ankol-rubrik">${rubrik[i] || ""}</div>
        ${c.map(x => x ? pcard(x) : `<div class="pkort tom">okänd</div>`).join("")}</div>`).join("")}</div>`;
  }

  const ROTTER = { sim: ["samuelg"], get: ["johanl"], ber: ["larsanders"], mal: ["svenpm"], us: ["andersg", "hannah"] };
  function tradsida(gren) {
    const rotter = ROTTER;
    const g = rotter[gren] ? gren : "sim";
    const flikar = Object.keys(GRENAR).map(k => `<a class="flik ${k === g ? "aktiv" : ""}" href="#/trad/${k}" style="--g:${GRENAR[k].farg}">${esc(GRENAR[k].namn)}</a>`).join("");
    const malAnor = g === "mal" ? `<h2>Ruben Malmqvists anor</h2><p class="hjalp">Svens far Ruben och hans anor i sex led, enligt Gunilla Malmqvists släktträd.</p>${anorLista("axel", 6)}<h2>Malmqvist-linjen</h2>` : "";
    const extra = g === "sim" ? `<p class="hjalp">Köpmannen Karl Björck kommer in i Simnatorpssläkten genom Anna Maria Jonsson. <a href="#/person/karlb">Se Karl Björck →</a></p>` : "";
    return `
      <h1>Släktträd</h1>
      <div class="flikar">${flikar}</div>
      <p class="ingress">${esc(GRENAR[g].text)}.</p>
      ${extra}${malAnor}
      <p class="hjalp"><a href="#/ladda-ner/trad-${g}">Ladda ner släktträdet som PDF →</a></p>
      <p class="hjalp">Guldmarkerade namn är Martins raka linje. Tryck på ▸ för att fälla ihop eller ut en gren.</p>
      <div class="trad">${rotter[g].map(r => `<ul>${nod(r, 0)}</ul>`).join("")}</div>
      ${g === "us" ? `<p class="hjalp"><a href="#/english">In English: the Berglind family in America →</a></p>` : ""}
      ${g === "sim" ? `<p><a href="bilder/simnatorpsslakten-stort-slakttrad-v10.jpg" target="_blank">Öppna det stora släktträdet över Simnatorpssläkten som bild ↗</a></p>` : ""}
      ${g === "us" ? `<p><a href="bilder/berglind-amerika-slakttrad-v3.jpg" target="_blank">Öppna översiktsträdet över den amerikanska grenen som bild ↗</a> · <a href="bilder/berglind-amerika-slakttrad-v3.jpg" download>Ladda ner bilden</a></p>` : ""}
      ${g === "mal" ? `<p><a href="bilder/malmqvist-stort-slakttrad.jpg" target="_blank">Öppna det stora släktträdet över Malmqvist-grenen som bild ↗</a> · <a href="bilder/malmqvist-stort-slakttrad.jpg" download>Ladda ner bilden</a></p>` : ""}`;
  }

  function nod(id, djup, sett) {
    sett = sett || new Set();
    if (sett.has(id)) return "";
    sett.add(id);
    const p = P[id];
    const b = barn(id).filter(c => !sett.has(c));
    const make = [...makar(id).map(s => P[s].n), p.spx].filter(Boolean).join(" · ");
    const visadeRedan = barn(id).length > 0 && b.length === 0;
    const rad = `<span class="nod ${ANOR.has(id) ? "ana" : ""}" style="--g:${farg(p.g)}"><a href="#/person/${id}">${esc(p.n)}</a> <span class="ar">${yrs(p)}</span>${make ? `<span class="make">∞ ${esc(make)}</span>` : ""}${p.kids ? `<span class="make">Barn: ${esc(p.kids)}</span>` : ""}${visadeRedan ? `<span class="make">Barnen visas under maken/makan ovan</span>` : ""}</span>`;
    if (!b.length) return `<li>${rad}</li>`;
    const öppen = djup < 2 || ANOR.has(id) || b.some(c => ANOR.has(c)) || (P[id].p || []).some(x => NARA.has(x));
    return `<li><details ${öppen ? "open" : ""}><summary>${rad}</summary><ul>${b.map(c => nod(c, djup + 1, sett)).join("")}</ul></details></li>`;
  }

  function personsida(id) {
    const p = P[id];
    if (!p) return `<h1>Personen hittades inte</h1><p><a href="#/sok">Sök i släkten</a></p>`;
    const f = p.p || [];
    const m = makar(id);
    const b = barn(id);
    const s = syskon(id);
    const ber = BERATTELSER.filter(x => (p.st || []).includes(x.id) || x.personer.includes(id));
    const pl = (p.pl || []).filter(k => PLATSER[k]);
    const mini = `
      <div class="familj">
        <div class="frad">${f.length ? f.map(x => pcard(x)).join("") : `<div class="pkort tom">föräldrar okända</div>`}</div>
        <div class="fpil">│</div>
        <div class="frad mitten">${pcard(id, "jag")}${m.map(x => `<span class="gift">∞</span>${pcard(x)}`).join("")}${p.spx ? `<span class="gift">∞</span><div class="pkort text">${esc(p.spx)}</div>` : ""}</div>
        ${b.length || p.kids ? `<div class="fpil">│</div><div class="frad">${b.map(x => pcard(x)).join("")}${p.kids ? `<div class="pkort text">${esc(p.kids)}</div>` : ""}</div>` : ""}
      </div>`;
    return `
      <article class="person" style="--g:${farg(p.g)}">
        <div class="person-huvud">
          ${p.img2 ? `<div class="portratter"><img class="portratt" src="bilder/${esc(p.img)}" alt="${esc(p.n)}"><figure class="portratt-fig"><a href="bilder/${esc(p.img2[0])}" target="_blank"><img class="portratt" src="bilder/${esc(p.img2[0])}" alt="${esc(p.img2[1])}"></a><figcaption>${esc(p.img2[1])}</figcaption></figure></div>` : p.img ? `<img class="portratt" src="bilder/${esc(p.img)}" alt="${esc(p.n)}">` : ""}
          <div>
            <a class="chip" href="#/trad/${p.g}" style="--g:${farg(p.g)}">${esc((GRENAR[p.g] || {}).namn || "")}</a>
            <h1>${esc(p.n)}</h1>
            <p class="ar stor">${yrs(p)}</p>
            ${p.t ? `<p class="ingress">${esc(p.t)}</p>` : ""}
            <p class="relation">${slaktskap(id)}</p>
          </div>
        </div>
        ${(p.h || []).length ? `<h2>Livshändelser</h2><ol class="tidslinje kort">${p.h.map(([d, t]) => `<li style="--g:${farg(p.g)}"><span class="tl-ar liten">${esc(d)}</span><span class="tl-text">${esc(t)}</span></li>`).join("")}</ol>` : ""}
        <h2>Familjen</h2>
        ${mini}
        ${s.length ? `<h3>Syskon</h3><p class="lankrad">${s.map(x => plink(x)).join("")}</p>` : ""}
        ${ber.length ? `<h2>Berättelser</h2><div class="kortrad">${ber.map(berKort).join("")}</div>` : ""}
        ${pl.length ? `<h2>Platser</h2><ul class="platslista">${pl.map(platsRad).join("")}</ul>` : ""}
        ${(p.l || []).length ? `<h2>Läs mer</h2><ul class="historia">${p.l.map(([t, u]) => `<li>${ext(u, t)}</li>`).join("")}</ul>` : ""}
        ${p.liv ? `<p class="hjalp">${p.egen ? "Levande person – uppgifterna har han själv lämnat." : "Levande person – av hänsyn visas bara namn och födelseår."}</p>` : ""}
        ${tipsRuta(p.n + (yrs(p) ? " (" + yrs(p) + ")" : ""))}
      </article>`;
  }

  function platsRad(k) {
    const x = PLATSER[k];
    return `<li><a href="#/platser/${k}"><strong>${esc(x.n)}</strong></a> – ${esc(x.t)}<br>
      <span class="smalankar">${ext(gmaps(x.q || x.n), "Google Maps")} ${ext(osm(x.lat, x.lng), "OpenStreetMap")} ${ext(wp(x.wp || x.n), "Wikipedia")}</span></li>`;
  }

  function berKort(b) {
    return `<a class="bkort" href="#/berattelse/${b.id}" style="--g:${farg(b.g)}">
      ${b.img ? `<img src="bilder/${esc(b.img)}" alt="" loading="lazy">` : `<div class="bkort-tom">${ikon("bok")}</div>`}
      <span class="bkort-ar">${esc(b.ar)}</span>
      <span class="bkort-titel">${esc(b.titel)}</span>
      <span class="bkort-text">${esc(b.ingress)}</span></a>`;
  }

  function berattelserLista() {
    return `<h1>Berättelser</h1><p class="ingress">Släktens historia, gren för gren. <a href="#/ladda-ner">Ladda ner berättelser som PDF →</a></p><div class="kortrad">${BERATTELSER.map(berKort).join("")}</div>`;
  }

  function berattelse(id) {
    const b = BERATTELSER.find(x => x.id === id);
    if (!b) return `<h1>Berättelsen hittades inte</h1>`;
    const i = BERATTELSER.indexOf(b);
    const platser = new Set();
    b.personer.forEach(pid => (P[pid] && P[pid].pl || []).forEach(k => platser.add(k)));
    const forra = BERATTELSER[i - 1], nasta = BERATTELSER[i + 1];
    return `
      <article class="berattelse" style="--g:${farg(b.g)}">
        <a class="chip" href="#/berattelser" style="--g:${farg(b.g)}">${esc(b.ar)}</a>
        <h1>${esc(b.titel)}</h1>
        <p class="ingress">${esc(b.ingress)}</p>
        ${b.img ? `<figure><img src="bilder/${esc(b.img)}" alt=""></figure>` : ""}
        ${b.text.map(t => t.startsWith("bild:") ? (([f, c]) => `<figure><a href="bilder/${esc(f)}" target="_blank"><img src="bilder/${esc(f)}" alt="${esc(c || "")}" loading="lazy"></a>${c ? `<figcaption>${esc(c)}</figcaption>` : ""}</figure>`)(t.slice(5).split("|")) : t.startsWith("## ") ? `<h2>${esc(t.slice(3))}</h2>` : t.startsWith("> ") ? `<blockquote>${esc(t.slice(2))}</blockquote>` : `<p>${esc(t)}</p>`).join("")}
        ${(b.tabeller || []).map(tb => `<h3>${esc(tb.rubrik)}</h3><div class="tabell-wrap"><table class="tabell"><thead><tr>${tb.kol.map(k => `<th>${esc(k)}</th>`).join("")}</tr></thead><tbody>${tb.rader.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`).join("")}
        ${(b.bilder || []).length ? `<div class="galleri">${b.bilder.map(([f, c]) => `<figure><a href="bilder/${esc(f)}" target="_blank"><img src="bilder/${esc(f)}" alt="${esc(c)}" loading="lazy"></a><figcaption>${esc(c)}</figcaption></figure>`).join("")}</div>` : ""}
        <h2>Personer</h2>
        <p class="lankrad">${b.personer.map(x => plink(x)).join("")}</p>
        ${platser.size ? `<h2>Platser</h2><ul class="platslista">${Array.from(platser).filter(k => PLATSER[k]).map(platsRad).join("")}</ul>` : ""}
        ${(b.historia || []).length ? `<h2>Historisk bakgrund</h2><ul class="historia">${b.historia.map(([t, w]) => `<li>${ext(wp(w), t)}</li>`).join("")}</ul>` : ""}
        ${(b.lankar || []).length ? `<h2>Läs mer</h2><ul class="historia">${b.lankar.map(([t, u]) => `<li>${ext(u, t)}</li>`).join("")}</ul>` : ""}
        <p class="ladda-lank"><a href="#/ladda-ner/${b.id}">Ladda ner berättelsen som PDF →</a></p>
        ${tipsRuta("Berättelsen: " + b.titel)}
        <nav class="blad">${forra ? `<a href="#/berattelse/${forra.id}">← ${esc(forra.titel)}</a>` : "<span></span>"}${nasta ? `<a href="#/berattelse/${nasta.id}">${esc(nasta.titel)} →</a>` : ""}</nav>
      </article>`;
  }

  function platssida(vald) {
    const personerPa = k => Object.keys(P).filter(id => (P[id].pl || []).includes(k));
    const kort = Object.keys(PLATSER).map(k => {
      const x = PLATSER[k];
      const pp = personerPa(k);
      return `<div class="plats ${k === vald ? "vald" : ""}" id="plats-${k}">
        ${x.img ? `<img class="plats-bild" src="bilder/${esc(x.img)}" alt="${esc(x.n)}" loading="lazy">` : ""}
        <h3>${esc(x.n)}</h3><p>${esc(x.t)}</p>
        <p class="smalankar">${ext(gmaps(x.q || x.n), "Google Maps")} ${ext(osm(x.lat, x.lng), "OpenStreetMap")} ${ext(wp(x.wp || x.n), "Wikipedia")}</p>
        ${pp.length ? `<p class="lankrad">${pp.map(id => plink(id, false)).join("")}</p>` : ""}</div>`;
    }).join("");
    return `<h1>Platser</h1>
      <p class="ingress">Från Småland och Västmanland till Minneapolis och Paraguay. Markeringarna på kartan är ungefärliga – klicka för mer.</p>
      <div id="karta"></div>
      <div class="platser">${kort}</div>`;
  }

  function startaKarta(vald) {
    const el = document.getElementById("karta");
    if (!el || typeof L === "undefined") { if (el) el.innerHTML = "<p class='hjalp'>Kartan kunde inte laddas. Använd länkarna nedan.</p>"; return; }
    const karta = L.map(el, { scrollWheelZoom: false });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "© OpenStreetMap" }).addTo(karta);
    const sverige = [];
    Object.keys(PLATSER).forEach(k => {
      const x = PLATSER[k];
      const m = L.circleMarker([x.lat, x.lng], { radius: 8, color: "#7a4e1d", fillColor: "#d9a441", fillOpacity: .9, weight: 2 }).addTo(karta);
      m.bindPopup(`<strong>${esc(x.n)}</strong><br>${esc(x.t)}<br><a href="#/platser/${k}" class="mer-plats">Mer om platsen ↓</a>`);
      m.on("popupopen", e => {
        const a = e.popup.getElement().querySelector(".mer-plats");
        if (a) a.onclick = ev => { ev.preventDefault(); visaPlatskort(k); };
      });
      if (x.lat > 54 && x.lat < 61 && x.lng > 10 && x.lng < 20) sverige.push([x.lat, x.lng]);
      if (k === vald) setTimeout(() => { karta.setView([x.lat, x.lng], 9); m.openPopup(); }, 50);
    });
    if (!vald) karta.fitBounds(sverige, { padding: [20, 20] });
  }

  function visaPlatskort(k) {
    const kort = document.getElementById("plats-" + k);
    if (!kort) return;
    document.querySelectorAll(".plats.vald").forEach(e => e.classList.remove("vald"));
    kort.classList.add("vald");
    history.replaceState(null, "", "#/platser/" + k);
    kort.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function tidslinje() {
    const rader = TIDSLINJE.slice().sort((a, b) => a[0] - b[0]).map(([ar, text, pid, wiki]) => {
      const slakt = !!pid;
      const g = pid && P[pid] ? farg(P[pid].g) : "#999";
      return `<li class="${slakt ? "slakt" : "hist"}" style="--g:${g}">
        <span class="tl-ar">${ar}</span>
        <span class="tl-text">${slakt ? `<a href="#/person/${pid}">${esc(text)}</a>` : esc(text)}${wiki ? ` ${ext(wp(wiki), "Wikipedia")}` : ""}</span></li>`;
    }).join("");
    return `<h1>Tidslinje</h1>
      <p class="ingress">Släktens händelser bredvid Sveriges och världens historia.</p>
      <p class="hjalp"><span class="prick slakt"></span> Släkten &nbsp; <span class="prick hist"></span> Historia</p>
      <ol class="tidslinje">${rader}</ol>`;
  }

  function bildsida() {
    const bilder = [];
    Object.keys(P).forEach(id => P[id].img && bilder.push([P[id].img, P[id].n, "#/person/" + id]));
    BERATTELSER.forEach(b => (b.bilder || []).forEach(([f, c]) => bilder.push([f, c, "#/berattelse/" + b.id])));
    bilder.push(["simnatorpsslakten-stort-slakttrad-v10.jpg", "Simnatorpssläkten – stort släktträd", "#/trad/sim"]);
    const unika = []; const sett = new Set();
    bilder.forEach(b => { if (!sett.has(b[0])) { sett.add(b[0]); unika.push(b); } });
    return `<h1>Bilder</h1>
      <p class="ingress">Fotografier och dokument ur släktens gömmor.</p>
      <div class="galleri stort">${unika.map(([f, c, l]) => `<figure><a href="bilder/${esc(f)}" target="_blank"><img src="bilder/${esc(f)}" alt="${esc(c)}" loading="lazy"></a><figcaption><a href="${l}">${esc(c)}</a></figcaption></figure>`).join("")}</div>
      <div class="bidra-band"><h2>Har du fler bilder?</h2><p>Skanna eller fotografera dem och skicka in – skriv gärna vilka som är med, var och när bilden togs.</p><a class="knapp" href="#/bidra">Skicka bilder</a></div>`;
  }

  function soksida() {
    return `<h1>Sök i släkten</h1>
      <input id="sok" class="sokfalt" type="search" placeholder="Skriv ett namn, t.ex. Frida eller Berglind" autofocus>
      <p class="hjalp" id="antal"></p>
      <div id="traffar" class="lankrad"></div>`;
  }
  function startaSok() {
    const f = document.getElementById("sok"), ut = document.getElementById("traffar"), antal = document.getElementById("antal");
    const alla = Object.keys(P).sort((a, b) => P[a].n.localeCompare(P[b].n, "sv"));
    const kor = () => {
      const q = f.value.trim().toLowerCase();
      const t = alla.filter(id => !q || (P[id].n + " " + (P[id].t || "") + " " + (P[id].spx || "") + " " + (P[id].kids || "")).toLowerCase().includes(q));
      antal.textContent = t.length + " personer";
      ut.innerHTML = t.map(id => q && P[id].kids && P[id].kids.toLowerCase().includes(q) && !P[id].n.toLowerCase().includes(q)
        ? `<span class="sokbarn">${plink(id)}<span class="hjalp"> – barn: ${esc(P[id].kids)}</span></span>` : plink(id)).join("");
    };
    f.addEventListener("input", kor);
    kor();
  }

  function bidrasida() {
    const u = tipsUrl("Allmänt tips", "");
    return `<h1>Bidra till släktens historia</h1>
      <p class="ingress">Sajten blir bättre för varje minne, bild och rättelse. Du behöver inte kunna något om datorer.</p>

      <div class="steg">
        <div><span class="nr">1</span><h3>Skriv ditt tips</h3><p>Fyll i rutorna nedan och tryck på knappen. Ditt e-postprogram öppnas med texten ifylld.</p></div>
        <div><span class="nr">2</span><h3>Bifoga bilder</h3><p>Lägg till bilderna i mejlet${CONFIG.bildmapp ? `, eller ladda upp dem i ${ext(CONFIG.bildmapp, "den delade bildmappen")}` : ""}. Skriv vilka som är med och ungefär när bilden togs.</p></div>
        <div><span class="nr">3</span><h3>Vi lägger in det</h3><p>Martin går igenom tipsen och lägger in dem på sajten.</p></div>
      </div>

      <form id="tipsform" class="tipsform">
        <label>Ditt namn<input name="namn" required></label>
        <label>Hur är du släkt? (valfritt)<input name="slakt"></label>
        <label>Vem eller vad gäller det?<input name="om" placeholder="t.ex. Frida i Getinge, eller ett fotografi"></label>
        <label>Ditt tips, minne eller rättelse<textarea name="text" rows="6" required></textarea></label>
        <div class="knapprad">
          <button class="knapp" type="submit" name="via" value="mail">✉ Skicka via e-post</button>
          <button class="knapp sek" type="submit" name="via" value="gh">Skicka via GitHub</button>
        </div>
        <p class="hjalp">GitHub kräver ett gratis konto. E-post fungerar för alla.</p>
      </form>

      <h2>Andra sätt</h2>
      <ul>
        <li><a href="${u.mail}">Skicka ett vanligt mejl</a> till ${esc(CONFIG.kontaktEpost)}</li>
        <li>${ext(`https://github.com/${CONFIG.githubRepo}/issues`, "Se alla tips och frågor på GitHub")}</li>
        <li>Varje person och berättelse har en egen tipsknapp längst ner.</li>
      </ul>

      <h2>Vad vi söker särskilt</h2>
      <ul>${ATT_KONTROLLERA.slice(0, 6).map(([a, b]) => `<li><strong>${esc(a)}:</strong> ${esc(b)}</li>`).join("")}</ul>
      <p><a href="#/kallor">Hela listan över öppna frågor →</a></p>`;
  }
  function startaBidra() {
    const form = document.getElementById("tipsform");
    if (!form) return;
    form.addEventListener("submit", e => {
      e.preventDefault();
      const d = new FormData(form);
      const via = e.submitter ? e.submitter.value : "mail";
      const amne = "Tips: " + (d.get("om") || "allmänt");
      const text = `Från: ${d.get("namn")}\nSläktskap: ${d.get("slakt") || "-"}\nGäller: ${d.get("om") || "-"}\n\n${d.get("text")}\n\n(Bifoga gärna bilder.)`;
      const url = via === "gh"
        ? `https://github.com/${CONFIG.githubRepo}/issues/new?labels=tips&title=${encodeURIComponent(amne)}&body=${encodeURIComponent(text)}`
        : `mailto:${CONFIG.kontaktEpost}?subject=${encodeURIComponent("Släktsajten – " + amne)}&body=${encodeURIComponent(text)}`;
      if (via === "gh") window.open(url, "_blank", "noopener"); else window.location.href = url;
    });
  }

  function kallsida() {
    return `<h1>Källor &amp; att kontrollera</h1>
      <h2>Källor</h2><ul>${KALLOR.map(k => `<li>${esc(k)}</li>`).join("")}</ul>
      <h2>Att kontrollera</h2>
      <p class="hjalp">Uppgifter som är otydliga, motsäger varandra eller bygger på tolkning.</p>
      <table class="tabell"><thead><tr><th>Gäller</th><th>Vad det handlar om</th></tr></thead>
      <tbody>${ATT_KONTROLLERA.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join("")}</tbody></table>
      <h2>Forska vidare</h2><ul class="historia">${HISTORISKA_LANKAR.map(([t, u]) => `<li>${ext(u, t)}</li>`).join("")}</ul>
      <h2>Om levande personer</h2>
      <p>För levande personer visas bara namn och födelseår. Vill du att något om dig ändras eller tas bort? <a href="mailto:${esc(CONFIG.kontaktEpost)}">Hör av dig</a>.</p>`;
  }


  /* ---------- Ladda ner urval som PDF ---------- */
  let URVAL = null;
  function laddaNer(forval) {
    const ber = BERATTELSER.map(b => `<label class="val"><input type="checkbox" name="ber" value="${b.id}" ${forval === b.id ? "checked" : ""}> <span>${esc(b.titel)} <small>${esc(b.ar)}</small></span></label>`).join("");
    const tr = Object.keys(ROTTER).map(k => `<label class="val"><input type="checkbox" name="trad" value="${k}" ${forval === "trad-" + k ? "checked" : ""}> <span>${esc(GRENAR[k].namn)} <small>${esc(GRENAR[k].text)}</small></span></label>`).join("");
    return `<h1>Ladda ner</h1>
      <p class="ingress">Välj de berättelser och släktträd du vill ha. De samlas i ett dokument som du sparar som PDF eller skriver ut.</p>
      <h2>Släktträd</h2>
      <p><button class="knapp liten" data-alla="trad">Markera alla träd</button></p>
      <div class="vallista">${tr}</div>
      <h2>Berättelser</h2>
      <p><button class="knapp liten" data-alla="ber">Markera alla berättelser</button></p>
      <div class="vallista">${ber}</div>
      <p class="hjalp">Bilderna följer med. Ju fler delar, desto större fil.</p>
      <p><button class="knapp" id="skapa-pdf">Visa urvalet →</button> <span id="val-fel" class="hjalp"></span></p>`;
  }
  function startaLaddaNer() {
    document.querySelectorAll("[data-alla]").forEach(k => k.addEventListener("click", () => {
      const rutor = document.querySelectorAll(`input[name=${k.dataset.alla}]`);
      const alla = Array.from(rutor).every(r => r.checked);
      rutor.forEach(r => r.checked = !alla);
    }));
    document.getElementById("skapa-pdf").addEventListener("click", () => {
      const v = n => Array.from(document.querySelectorAll(`input[name=${n}]:checked`)).map(r => r.value);
      URVAL = { trad: v("trad"), ber: v("ber") };
      if (!URVAL.trad.length && !URVAL.ber.length) { document.getElementById("val-fel").textContent = "Välj minst en del."; return; }
      location.hash = "#/utskrift";
    });
  }
  function tradUtskrift(g) {
    const malAnor = g === "mal" ? `<h2>Ruben Malmqvists anor</h2>${anorLista("axel", 6)}<h2>Malmqvist-linjen</h2>` : "";
    return `<section class="utskrift-del"><h1>Släktträd: ${esc(GRENAR[g].namn)}</h1><p class="ingress">${esc(GRENAR[g].text)}.</p>${malAnor}
      <div class="trad">${ROTTER[g].map(r => `<ul>${nod(r, 0)}</ul>`).join("")}</div></section>`;
  }
  function utskrift() {
    if (!URVAL) return laddaNer();
    const delar = [...URVAL.trad.map(g => ["Släktträd: " + GRENAR[g].namn, tradUtskrift(g)]),
                   ...URVAL.ber.map(id => [BERATTELSER.find(b => b.id === id).titel, `<section class="utskrift-del">${berattelse(id)}</section>`])];
    const idag = new Date().toLocaleDateString("sv-SE", { year: "numeric", month: "long", day: "numeric" });
    return `<div class="utskrift-verktyg">
        <p><button class="knapp" id="skriv-ut">Spara som PDF / skriv ut</button> <a href="#/ladda-ner">← Ändra urvalet</a></p>
        <p class="hjalp">I utskriftsrutan väljer du <b>Spara som PDF</b> som skrivare. På mobilen: tryck på Dela → Skriv ut, eller välj Spara som PDF.</p>
      </div>
      <section class="utskrift-omslag">
        <p class="overrubrik">${esc(CONFIG.titel)}</p>
        <h1>Ett urval ur släktens historia</h1>
        <p class="ingress">Hämtat från martinbjk.github.io/slakten den ${idag}</p>
        <h2>Innehåll</h2><ol>${delar.map(d => `<li>${esc(d[0])}</li>`).join("")}</ol>
      </section>
      ${delar.map(d => d[1]).join("")}`;
  }
  function startaUtskrift() {
    if (!URVAL) return startaLaddaNer();
    document.body.classList.add("utskriftslage");
    app.querySelectorAll("details").forEach(d => d.open = true);
    app.querySelectorAll("img[loading]").forEach(i => i.removeAttribute("loading"));
    const knapp = document.getElementById("skriv-ut");
    knapp.addEventListener("click", () => {
      const bilder = Array.from(app.querySelectorAll("img"));
      const klar = () => bilder.every(i => i.complete);
      if (klar()) return window.print();
      knapp.textContent = "Laddar bilder …";
      const t = setInterval(() => { if (klar()) { clearInterval(t); knapp.textContent = "Spara som PDF / skriv ut"; window.print(); } }, 300);
    });
  }


  /* ---------- English page for relatives abroad ---------- */
  function english() {
    const pl = id => `<a href="#/person/${id}">${esc(P[id].n)}</a>`;
    return `<article class="berattelse" lang="en" style="--g:${GRENAR.us.farg}">
      <a class="chip" href="#/trad/us" style="--g:${GRENAR.us.farg}">In English</a>
      <h1>The Berglind family – from Sweden to Minneapolis and Chicago</h1>
      <p class="ingress">A short guide for our American relatives. The rest of this site is in Swedish, but the family tree works in any language.</p>
      <figure><img src="bilder/skultuna-messingsbruk-1873.jpg" alt="Skultuna brass works, 1873"><figcaption>Skultuna brass works near Västerås in 1873, where Per Johan Berglind worked for more than forty years.</figcaption></figure>
      <h2>Where the family comes from</h2>
      <p>The family can be traced back to Lars Anders Berg (1678–1749), a <i>bergsman</i> – a farmer who also mined and smelted iron – at Västerbyhyttan in the Bergslagen mining district of Västmanland, central Sweden. For six generations his descendants were miners, farmers and tenant farmers around Tunkarlsbo, Dingtuna and Svedvi.</p>
      <p>${pl("perpersson")} (1823–1905) was a farm foreman at Brottberga near Västerås and later a mail carrier. He took the surname <b>Berglind</b> around 1857 – in those days Swedes often chose a new family name. With his wife ${pl("katarina")} (1839–1928) he had several children, among them:</p>
      <ul>
        <li>${pl("perjohan")} (1859–c. 1950), who stayed in Sweden and worked at the Skultuna brass works for 45 years, rolling copper for the roofs of Västerås Cathedral and Kalmar Castle.</li>
        <li>${pl("andersg")} (1862–1937), an ore worker at the iron-ore port of Oxelösund. Sometime between 1900 and 1910 he emigrated with his wife Alida and their three children, sailing from Gothenburg, and settled in <b>Minneapolis</b>.</li>
        <li>${pl("mina")} (1864–1959), who kept house for her brother in Skultuna.</li>
        <li>${pl("hannah")} (1875–1960) – Johanna Katrina in Sweden – who also lived in Oxelösund with her husband Carl Otto Mellquist, likewise an ore worker, and their daughter Walborg. They emigrated between 1900 and 1910 and settled in <b>Chicago</b>.</li>
      </ul>
      <p>So everyone descended from Anders Gustaf or Hannah is related to the Swedish Berglinds through these siblings.</p>
      <h2>The family book “Fädernet”</h2>
      <p>In 1914, Per Johan's son ${pl("henrik")} (1897–1972), then 17, received old church records going back to the 1600s and wrote down the earliest generations. Henrik later headed school broadcasting at Radiotjänst, the Swedish national radio, and was headmaster of a school in Stockholm.</p>
      <p>In 1970, <b>Naomi Dahlin</b> in Chicago and <b>Elisabeth Challberg</b> in Minneapolis wrote to Henrik and asked where the family came from. Henrik gathered information from both sides of the Atlantic and in 1971 finished a family register called <i>Fädernet</i> (“The Fatherland” or “Our Fathers' Line”). All the American names on this site come from that book, which was updated with new births until 1982.</p>
      <h2>The Swedish side today</h2>
      <p>Henrik and his wife ${pl("evak")} had two daughters, Kerstin and Eva – so today there are two Swedish branches.</p>
      <ul>
        <li><b>Kerstin's family.</b> ${pl("kerstin")} married ${pl("larserik")}, a veterinarian and the son of missionaries who had worked in Kashgar in Central Asia. Their daughters are ${pl("carin")}, ${pl("marianne")} and ${pl("monica")}. Monica's children are ${pl("alexanderv")}, ${pl("ilias")} and ${pl("sarav")}.</li>
        <li><b>Eva's family.</b> ${pl("evab")} (1937–2023) married ${pl("ake")}, a professor of numerical analysis. Their children are ${pl("martin")} – who made this website – and ${pl("maria")}, whose sons are ${pl("oskar")} and ${pl("erikb")}.</li>
      </ul>
      <p>Through Åke, the site also covers the Björck family and its roots on the farms of Simnatorp in Småland and Getinge in Halland.</p>
      <h2>How to use the site</h2>
      <p><a class="knapp" href="#/trad/us">Open the American family tree →</a></p>
      <p><a href="bilder/berglind-amerika-slakttrad-v3.jpg" target="_blank">See the whole American family on one page (image) ↗</a> · <a href="bilder/berglind-amerika-slakttrad-v3.jpg" download>Download it</a> – good for printing.</p>
      <p>Tap ▸ to open a branch and tap a name to see that person's page. Each page shows parents, children and how the person is related to Martin. Some Swedish words you will see:</p>
      <div class="tabell-wrap"><table class="tabell"><tbody>
        <tr><td>f. / född</td><td>born</td></tr><tr><td>d. / död</td><td>died</td></tr>
        <tr><td>g.m. / gift med, ∞</td><td>married to</td></tr><tr><td>barn</td><td>children</td></tr>
        <tr><td>far / mor</td><td>father / mother</td></tr><tr><td>syskon</td><td>siblings</td></tr>
        <tr><td>kusin</td><td>first cousin</td></tr><tr><td>syssling</td><td>second cousin</td></tr>
        <tr><td>brylling</td><td>third cousin</td></tr><tr><td>gemensam ana</td><td>common ancestor</td></tr>
        <tr><td>Berättelser</td><td>Stories</td></tr><tr><td>Släktträd</td><td>Family tree</td></tr>
      </tbody></table></div>
      <p>For living people only the name and year of birth are shown.</p>
      <h2>Please get in touch</h2>
      <p>Do you have photos, letters, corrections or news about your branch of the family? Martin would love to hear from you: <a href="mailto:${esc(CONFIG.kontaktEpost)}">${esc(CONFIG.kontaktEpost)}</a>. If you want something about yourself changed or removed, just send an email.</p>
    </article>`;
  }

  /* ---------- Router ---------- */
  function visa() {
    const h = (location.hash || "#/").slice(2).split("/");
    const [sida, arg] = [h[0] || "", decodeURIComponent(h[1] || "")];
    let html, efter;
    switch (sida) {
      case "trad": html = tradsida(arg); break;
      case "person": html = personsida(arg); break;
      case "berattelser": html = berattelserLista(); break;
      case "berattelse": html = berattelse(arg); break;
      case "platser": html = platssida(arg); efter = () => startaKarta(arg); break;
      case "tidslinje": html = tidslinje(); break;
      case "bilder": html = bildsida(); break;
      case "sok": html = soksida(); efter = startaSok; break;
      case "bidra": html = bidrasida(); efter = startaBidra; break;
      case "kallor": html = kallsida(); break;
      case "english": html = english(); break;
      case "ladda-ner": html = laddaNer(arg); efter = startaLaddaNer; break;
      case "utskrift": html = utskrift(); efter = startaUtskrift; break;
      default: html = startsida();
    }
    document.body.classList.remove("utskriftslage");
    app.innerHTML = html;
    const aktiv = { person: "#/trad", berattelse: "#/berattelser" }[sida] || "#/" + sida;
    document.querySelectorAll("#meny a, #bottennav a").forEach(a => a.classList.toggle("aktiv", a.getAttribute("href") === aktiv));
    document.getElementById("meny").classList.remove("oppen");
    window.scrollTo(0, 0);
    const titel = app.querySelector("h1");
    document.title = (titel && sida ? titel.textContent + " – " : "") + CONFIG.titel;
    if (efter) efter();
  }

  document.getElementById("sajt-titel").textContent = CONFIG.titel;
  document.getElementById("sajt-under").textContent = CONFIG.undertitel;
  document.getElementById("fot-text").textContent = CONFIG.sammanstallt;
  document.getElementById("meny-knapp").addEventListener("click", () => document.getElementById("meny").classList.toggle("oppen"));
  window.addEventListener("hashchange", visa);
  visa();
})();

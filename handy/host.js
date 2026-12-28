// Partyscreen, Seite des großen Bildschirms: nimmt die Handys an und gibt ihre Nachrichten ans Spiel weiter (KartParty.jslib, Party.cs).
// Der kostenlose PeerJS-Server vermittelt nur den Verbindungsaufbau, danach gehen die Eingaben direkt vom Handy hierher. Kein Konto, kein Schlüssel.
window.partyHost = (function () {
  "use strict";
  const VORNE = "bariobart-party-", ordner = new URL(".", document.currentScript.src).href, anhang = new URL(document.currentScript.src).search;
  let peer = null, code = "", post = [], leitungen = new Map(), naechste = 1, versuch = 0, uhr = 0;
  const skript = datei => new Promise((ja, nein) => { const s = document.createElement("script"); s.src = ordner + datei + anhang; s.onload = ja; s.onerror = nein; document.head.appendChild(s); });
  let da = null;
  const laden = () => da || (da = Promise.all([skript("peerjs.min.js"), skript("qrcode.js")]).catch(f => { da = null; throw f; }));
  const sage = (id, text) => { if (post.length < 2000) post.push(id + "\t" + String(text).slice(0, 200).replace(/[\n\t]/g, " ")); };

  function schluss() {
    clearTimeout(uhr);
    leitungen.forEach(l => { try { l.close(); } catch (f) { /* schon zu */ } });
    leitungen.clear();
    if (peer) { const p = peer; peer = null; try { p.destroy(); } catch (f) { /* schon weg */ } }
  }
  function nochmal() { clearTimeout(uhr); const c = code; uhr = setTimeout(() => { if (code === c && c) verbinden(); }, Math.min(10000, 1500 * ++versuch)); }

  function verbinden() {
    schluss();
    const c = code;
    laden().then(() => {
      if (code !== c || !c || peer) return;
      const p = peer = new Peer(VORNE + c, { debug: 1 });
      p.on("open", () => { if (p !== peer) return; versuch = 0; sage(0, "offen"); });
      p.on("connection", l => {
        if (p !== peer) { l.close(); return; }
        const id = naechste++; leitungen.set(id, l);
        const weg = () => { if (leitungen.delete(id)) sage(id, "weg"); };
        l.on("data", t => { if (typeof t === "string" && leitungen.has(id)) sage(id, t); });
        l.on("close", weg); l.on("error", weg);
      });
      // Server kurz weg: bestehende Handys bleiben verbunden, nur neue können so lange nicht dazukommen
      p.on("disconnected", () => { if (p === peer) setTimeout(() => { if (p === peer && !p.destroyed && p.disconnected) p.reconnect(); }, 1500); });
      p.on("error", f => {
        if (p !== peer) return;
        if (f.type === "unavailable-id") { sage(0, "belegt"); return; }
        if (leitungen.size && (f.type === "network" || f.type === "server-error" || f.type === "socket-error" || f.type === "socket-closed")) return;
        if (f.type === "peer-unavailable" || f.type === "webrtc") return;
        sage(0, "fehler|" + f.type); nochmal();
      });
    }, () => { sage(0, "fehler|laden"); nochmal(); });
  }

  const link = c => ordner + "?raum=" + c;
  return {
    start(c) { code = c; versuch = 0; post = []; verbinden(); },
    ende() { code = ""; post = []; schluss(); },
    takt() { if (!post.length) return ""; const t = post.join("\n"); post = []; return t; },
    sende(id, text) { const l = leitungen.get(id); if (l && l.open) try { l.send(text); } catch (f) { /* Handy ist weg, meldet sich wieder */ } },
    // QR-Code als Folge von 0 und 1, Zeile für Zeile
    qr(c) {
      if (typeof qrcode !== "function") return "";
      const q = qrcode(0, "L"); q.addData(link(c)); q.make();
      const n = q.getModuleCount(); let t = "";
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) t += q.isDark(y, x) ? "1" : "0";
      return t;
    },
    link,
    kopieren(c) { const l = link(c); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(l).catch(() => window.prompt("Link:", l)); else window.prompt("Link:", l); }
  };
})();

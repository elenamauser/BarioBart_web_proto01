# Partyscreen (Add-on)

Ein großer Bildschirm zeigt alle Fahrer im Splitscreen, die Handys sind nur Controller.
Eigenständiger Ordner: Das Unity-Spiel in `kart-web` wird dadurch nicht verändert.

## So spielt ihr
1. Am Laptop/Fernseher öffnen: `https://elenamauser.github.io/BarioBart_web_proto01/partyscreen/`
   (Taste **F** = Vollbild)
2. Handys scannen den QR-Code (oder öffnen `…/partyscreen/controller.html` und tippen den 4-Buchstaben-Code ein).
3. Auf dem Handy Namen und Figur wählen, dann „ALLE BEREIT – LOS!“ (oder am Laptop **Enter**).
4. Bis zu 4 Spieler, freie Plätze fahren Bots. 2 Runden (mit Taste T änderbar).

## Handy-Steuerung
- ◀ ▶ lenken (Finger darf rüberrutschen), oder „Lenken durch Neigen“
- DRIFT halten + lenken = Mini-Turbo
- ITEM antippen (mit BREMSE gehalten = nach hinten)
- Auto-Gas ist an (abschaltbar, dann gibt es eine GAS-Taste)

## Tasten am Partyscreen
- „+ Tastatur“ in der Lobby: Spieler ohne Handy (W A S D + Leertaste + E / Pfeile + Shift rechts + Enter)
- F Vollbild · P Pause · M Ton · T Regler (auch Rundenzahl)

## Technik
- Grafik: Three.js (in `lib/`), Fahrphysik aus dem Browser-Prototyp `kart-game`
- Strecke: „Wohnzimmer“, Verlauf, Höhen, Sprünge, Glider und Möbel übernommen aus `WohnzimmerTrack.cs` (Unity), vereinfacht
- Verbindung Handy → Partyscreen: WebRTC über PeerJS. Der kostenlose öffentliche PeerJS-Server vermittelt nur den Verbindungsaufbau, danach gehen die Eingaben direkt vom Handy zum Laptop. Kein eigenes Konto, kein eigener Schlüssel.
- Lokal zum Testen: `?peer=localhost:9000` mit eigenem PeerJS-Server.

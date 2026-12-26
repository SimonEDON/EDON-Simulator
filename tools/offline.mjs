// Erstellt ein offline spielbares Dokument mit lesbarem Quelltext und eingebettetem Himmel.
import {readFileSync,writeFileSync} from "node:fs";
import {Script} from "node:vm";
import {strict as assert} from "node:assert";
const read=name=>readFileSync(new URL("../"+name,import.meta.url),"utf8");
const sky=readFileSync(new URL("../himmel.webp",import.meta.url));
let source=read('index.html').replace('<head>',`<head>
<!--
 EDON · 3D-Rundgang über den Flugplatz Neuhardenberg
 Zum Spielen diese Datei in Firefox, Edge oder Chrome öffnen.
 Zum Bearbeiten dieselbe Datei im Texteditor öffnen und nach den Abschnittsnamen suchen.
 Das Himmelsbild ist am Dateiende eingebettet. Alle anderen Modelle und Texturen entstehen im Code.

 welt.js        Geometrie, Maße in Metern, Beleuchtung und statische Schatten
 grafik.js      WebGL und Software-Renderer
 boden.js       Materialien, Start- und Landebahn, Rollweg A und Vorfelder
 flugzeuge.js   Flugzeugmodelle und ihre Parkpositionen in fleet()
 gebaeude.js    Hangar, Flugleitung, Windsäcke und Nebengebäude
 umgebung.js    Vegetation und Solarpark
 rundgang.js    Startpunkte, Bewegung, Kollisionen und Karte
 auto.js        Follow-Me-Wagen, Fahrzeugphysik, Federung und Fahrgeräusche
 licht.js       Tageslicht, Nachthimmel, Pistenfeuer und Scheinwerfer
 bedienung.js   Fahrzeug- und Zeitsteuerung
 menschen.js    Personal, Sitzgruppen, Grill und Dienstwagen
 tower.js       Innenraum der Flugleitung
 ankunft.js     Anflug, Rollen, Ausstieg, Funk und Verfolgerkamera
 betrieb.js     Gespräche und Ankunftsplanung
 zufahrt.js     Privatwagen, Spielausweis, Shelter und Anzeige der nächsten Aktion
 helikopter.js  Modell, Rangieren, Flugphysik und Rückflug
 platz.js       Wege, Oberflächen und begehbare Shelter
 verkehr.js     Automatischer Rollverkehr
 dienst.js      Pistenreinigung und Gebläse
 oderblick.js   Flugplatz Oderblick und Umgebung
 flug.js        Steuerung, Flug- und Rollbewegung der D-IFSB
 maschine.js    Cockpit, Motorensound, Propeller und Fahrwerk
 flugui.js      Streckenkarte, Instrumente und Bedienung
 spiel.js       Tastatur, Maus, Touch, Ton und Hauptschleife

 Die Grundmaße entsprechen den veröffentlichten Piloteninformationen des Platzes.
 Die Szene ist eine Annäherung für ein Spiel und keine Navigationskarte.
 https://www.airport-neuhardenberg.com/de/service/piloteninformationen/piloteninformation.html
--> `);
source=source.replace('<link rel="stylesheet" href="stil.css">',()=>'<style>\n'+read('stil.css')+'\n</style>');
let count=0;
source=source.replace(/<script src="([a-z]+\.js)"><\/script>/g,(_,name)=>{
 let code=read(name);
 if(name==='spiel.js'){
  code=code.replace('sky.src="himmel.webp"','sky.src=panorama').replace('init().catch(failure);',()=>`const panorama="data:image/webp;base64,${sky.toString("base64")}";\ninit().catch(failure);`);
 }
 new Script(code,{filename:name});count++;
 return '<!-- '+name+' -->\n<script>\n'+code+'\n</script>';
});
assert.equal(count,24);
assert.ok(!source.includes('src="himmel.webp"'));
assert.ok(!/<script[^>]+src=|<link rel="stylesheet"/.test(source));
const scripts=Array.from(source.matchAll(/<script>([\s\S]*?)<\/script>/g),x=>x[1]);
assert.equal(scripts.length,24);
new Script(scripts.join('\n'));
assert.deepEqual(Buffer.from(source.match(/data:image\/webp;base64,([^"]+)/)[1],"base64"),sky);
writeFileSync(process.argv[2]||"EDON-Neuhardenberg.html",source);
console.log("Offline-Datei erstellt. 24 Skripte und Panorama geprüft.");


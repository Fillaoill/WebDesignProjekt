# Průběžná zpráva – cvičení 5

## 1. Aktuální stav

Ve složce `web/` je review-ready verze webu festivalu INTERFACE 2026.
- Úvodní hero s termínem, místem, hlavním sdělením a výzvami k programu a line-upu. Pozadí tvoří AI fotografie areálu (`web/assets/images/hero.jpg`).
- Program s filtrováním podle dne, scény a typu, fulltextovým vyhledáváním, detailem položky a rezervací workshopů.
- Samostatná stránka `lineup.html` se seznamem 60 účinkujících, vyhledáváním a filtry kategorií. Karty jsou vizuálně rozlišené podle kategorie (Hudba, AV, kód, hardware) barevným popiskem a jemným přechodem, bez jednotného „proužku“ na okraji karty.
- Přehled tří scén s popisem a tlačítkem „Program scény“ (zarovnaným dole vlevo).
- Praktické informace: doprava, vstupenky, bezpečí, rozbalovací FAQ.
- „Můj program“ v hlavičce, uložený v `localStorage`.
- Zvukový náhled interpreta ve Web Audio API a lokální simulace rezervace workshopu.

Datová základna zůstává `data.json` (export `web/js/data.js`): 3 dny, 3 scény, 60 účinkujících, 60 programových položek.

Web lze spustit otevřením `web/index.html` v prohlížeči. Instalace ani lokální server nejsou potřeba.

## 2. Změny oproti cvičení 4

- Do HTML byla doplněna sekce FAQ a odkaz na nákup vstupenek; klíčová logika v `app.js` (filtry, Můj program, rezervace) se neměnila.
- `project-specification.md` byla sjednocena s implementací, aby šly projít scénáře 1 a 2 tak, jak jsou popsané.
- Vizuální úprava: tmavé festivalové téma, serifové nadpisy (Fraunces), odstranění původního hero SVG. Místo něj je fotografické pozadí hero.
- Karty line-upu se liší podle kategorie barvou štítku a přechodem pozadí.
- Tlačítka „Program scény“ jsou na kartách scén dole vlevo, aby řada vypadala srovnaně.
- Fotografii v pozadí detailu interpreta jsme po vizuální kontrole **odmítli** a vrátili čistou textovou kartu.

Drobečková navigace nebyla přidána — web má jen jednu podstránku (`lineup.html`).

## 3. Známé nedostatky

Žádná blokující chyba, která by znemožnila průchod webu nebo dvou klíčových scénářů, není známá. Níže jsou omezení, která review tým může zaznamenat:

- Fotografie jednotlivých účinkujících se na webu nezobrazují. V datech existují pole `avatarUrl`, karty i detaily jsou textové (rozsah projektu a statický export).
- Nákup vstupenek vede na fiktivní adresu `https://interfacefest.cz/vstupenky`; platební brána není součástí školního webu.
- Audio náhled je syntetický (Web Audio podle kategorie), nikoli MP3 ze souborů v datech.
- Scénář Filipa jde projít vyhledáváním v programu a sekcí Scény.



## 4. Co jsme testovali a jak

- Kontrola JavaScriptu: `node --check web/js/app.js`.
- Responzivita ručně při šířce přibližně 320 px (mobil) a od 720 px (desktop): sticky header, mobilní menu, filtry, dialogy, karty scén a line-upu.
- **Scénář Viktorie:** Program → **Pá 11/09** → **Sound & Live Stage** → Detail → profil interpreta → Poslechnout náhled → Uložit / Můj program; po obnovení stránky výběr zůstane.
- **Scénář Ondřej:** typ **Workshop** nebo hledání **modulární** → workshop *Základy zapojování analogových modulárních syntezátorů* (pátek 15:00, Creative Code & Modular Lab) → rezervace jménem a e-mailem → potvrzení, snížení kapacity, položka v Mém programu.
- Line-up: vyhledávání, filtry kategorií, otevření profilu z `lineup.html` bez rozbití programu na úvodní stránce.
- FAQ v sekci Info: rozbalení `details`, texty odpovídají specifikaci (batoh/hardware, parkové instalace, Můj program, workshopy, vstupenky).
- Přístupnost v základu: skip link, popisky filtrů, `aria-live` u počtu položek, dialogy klávesnicí (Escape, Tab), viditelné focus stavy.

## 5. Použití AI a ověření výstupů

AI jsme používali jako konzultační a pomocný nástroj. Návrh webu, priority funkcí a finální rozhodnutí zůstaly na týmu. Za výsledek odpovídáme my.

**K čemu jsme AI použili**

- Formulace a sjednocení textů specifikace, FAQ a praktických informací.
- Návrh HTML/CSS (layout, tmavé téma, hero, rozlišení karet line-upu) při zachování stávající logiky v `app.js`.
- Generování hero fotografie areálu.
- Porovnání webu se zadáním (části webu, scénáře, interaktivita, mobil/desktop).

**Jak výstupy jsme ověřili**

- Každá změna byla porovnána s `project-specification.md` a `data.json`.
- Scénáře Viktorie a Ondřej jsme prošli ručně na mobilní i desktopové šířce.
- FAQ jsme kontrolovali vůči reálnému obsahu programu (park, laser, kapacita workshopu).
- Hero fotografii jsme posuzovali vizuálně: čitelnost textu přes overlay, absence loga, použitelnost jako pozadí.

**Co jsme přijali**

- FAQ v HTML, CTA na vstupenky, tmavý vizuál, fotografické hero, barevné odlišení kategorií v line-upu, zarovnání tlačítek na kartách scén.
- Úpravy specifikace tak, aby scénáře odpovídaly webu (workshop v pátek, Filip přes vyhledávání a Scény).

**Co jsme upravili nebo odmítli**

- Původní generické / SVG hero jsme nahradili fotografií.
- Jednu sdílenou AI fotografii jako pozadí detailu interpreta jsme **odmítli** — v dialogu působila rušivě a neseděla ke všem kategoriím. Detail je opět bez obrázku.
- Drobečkovou navigaci jsme nepřidávali (jen jedna podstránka).
- Návrhy měnit JavaScriptovou logiku filtrů a rezervací jsme nepřijali; interaktivita z cvičení 4 zůstává.


## 6. Struktura stránek a odevzdání

Odevzdání obsahuje `web/index.html` a `web/lineup.html`, společné styly, data a skripty, `project-specification.md` a tento soubor `progress-04.md`. Volitelně `data.json` pro kontrolu vazeb.


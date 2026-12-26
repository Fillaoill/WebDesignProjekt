# Cross-review — INTERFACE 2026

Prošli jsme oba klíčové scénáře ze specifikace. Páteční program vedl k profilu interpreta a zvukovému náhledu. Mobilní ukázka rezervace workshopu skončila potvrzením a uložením do Mého programu. Největší dopad má ztráta fokusu v dialozích a chybějící pojmenování dialogů pro čtečku obrazovky.

## Metodika

1. **Kognitivní průchod.** Postup vychází ze scénářů Viktorie a Ondřeje v `project-specification.md`. U každého kroku jsme posuzovali, zda uživatel ví, čeho chce dosáhnout (Q1), všimne si správné akce (Q2), spojí si ji se svým cílem (Q3) a ze zpětné vazby pozná výsledek (Q4). [Wharton, Rieman, Lewis a Polson — The Cognitive Walkthrough Method](https://ics.uci.edu/~dfredmil/ics203b-SQ05/papers/Whartonetal99.pdf)  
2. **Heuristické hodnocení.** Na navigaci, filtrech, uložení, dialozích a formuláři jsme použili Nielsenovy heuristiky viditelnosti stavu (H1), shody s očekáváním uživatele (H2), kontroly uživatele (H3), konzistence (H4), prevence chyb (H5) a rozpoznání možností (H6). Například počet výsledků jsme porovnali se skutečně vykreslenými kartami (H1), vyzkoušeli odeslání prázdného formuláře (H5) a u otevřeného dialogu ověřili Escape, přechod na profil a posouvání (H3). [Nielsen — 10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)

## Průchod dvěma klíčovými scénáři

### S1 — Viktorie vybírá páteční večer na Sound & Live Stage

Výchozí stav je úvodní stránka na notebooku. Cílem je zjistit, kdo na hlavní scéně vystupuje v pátek večer, a spustit zvukový náhled.

| Krok | Q1–Q3 — záměr a nalezení akce | Q4 — ověřený výsledek |
| :---- | :---- | :---- |
| Úvod → Program | Odkaz v navigaci a tlačítko „Prozkoumat program“ jasně vedou k harmonogramu. | Program se otevře. Text hlásí 60 zobrazených položek, viditelných je devět (N02). |
| Pá 11/09 → Sound & Live Stage | Den a scéna mají vlastní ovládání. Popisky odpovídají cíli. | Filtry zobrazí sedm bloků pro zvolený den a scénu. |
| Jon Hopkins, 21:00 → Detail → jméno účinkujícího | „Detail“ je u konkrétního řádku. Jméno interpreta v detailu lze otevřít, odlišení odkazu je nenápadné. | Profil zobrazí roli, bio a vystoupení. Po výměně obsahu dialog ztratí fokus (N01). |
| Poslechnout náhled | Tlačítko popisuje akci. | Spustil se syntetický náhled ve Web Audio a tlačítko se změnilo na „Zastavit náhled“. Zastavení i zavření klávesou Escape fungovalo. |
| Uložit → Můj program | Hvězda a text „Uložit“ odpovídají osobnímu výběru. | Jon Hopkins se objevil v Mém programu, zůstal po obnovení stránky a počet 1 byl dostupný i na Line-upu. Rozložení řádku se při uložení mírně posune (N06). |

### S2 — Ondřej hledá workshop modulární syntézy a rezervuje místo

Výchozí stav je úvod na mobilu. Cílem je najít workshop, zjistit vybavení a vyzkoušet rezervaci.

| Krok | Q1–Q3 — záměr a nalezení akce | Q4 — ověřený výsledek |
| :---- | :---- | :---- |
| Menu → Program → Typ „Workshop“ | Odkaz „Program“ je v mobilním menu. Typ „Workshop“ odpovídá cíli. | Filtr zobrazil pět položek. |
| Do hledání zadat „modulární“ → Detail | Pole „Hledat v programu“ je nad výpisem. Název workshopu i tlačítko „Detail“ jsou dostupné v jednom řádku. | Dotaz s diakritikou našel jeden blok. Dotaz „modularni“ v téže kombinaci nevrátil výsledky (N04). |
| Přečíst si detaily a vyplnit formulář | V detailu je pátek 11\. 9\. v 15:00, Creative Code & Modular Lab, Roman Bartoš a požadavek na vlastní sluchátka. Jméno a e-mail mají popisky. | Zobrazilo se 25 volných míst z 25\. Prázdný formulář prohlížeč odmítl. Dlouhý detail včetně formuláře lze na mobilu posouvat uvnitř okna. |
| Rezervovat místo → Můj program | Tlačítko „Rezervovat místo“ navazuje na vyplněný formulář. | Po odeslání smyšlených údajů se zobrazilo potvrzení ukázkové rezervace a workshop zůstal v Mém programu po obnovení stránky. |

## Nálezy a doporučené úpravy

| ID a závažnost | Nález a způsob ověření | Dopad | Návrh úpravy |
| :---- | :---- | :---- | :---- |
| **N01 · významný** | **Dialogy nemají přístupný název a při změně obsahu odchází fokus.** Ve stromu přístupnosti měly Detail i Můj program roli `dialog` s prázdným názvem. Po kliknutí na Jonovo jméno uvnitř detailu byl `activeElement` na `BODY`. Totéž nastalo po odeslání rezervace a překreslení seznamu (S1, S2, H3). | Asistivní technologie nedostane pojmenování okna a uživatel klávesnice může ztratit orientaci v toku. | Propojit dialog s jeho nadpisem pomocí `aria-labelledby`. Po výměně obsahu přesunout fokus na nadpis nebo první ovládací prvek. Po zavření vracet fokus na existující spouštěč nebo jeho nově vykreslený ekvivalent. [Vzor modálního dialogu WAI-ARIA](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) |
| **N02 · drobný** | **Počet a tlačítko pro další položky neodpovídají výpisu.** Na začátku hlásí Program „Zobrazeno 60 položek“ při devíti kartách. Po přidání dalších je karet 18 a text zůstane stejný. Filtr na páteční Sound & Live Stage ukáže všech sedm výsledků, ale tlačítko „Zobrazit další položky“ je stále viditelné. Prvek má `hidden`, třída `.button` mu přesto nastaví `display: inline-block` (H1). | Uživatel nepozná, kolik položek už prohlédl, a může opakovat akci bez výsledku. | Uvádět „Zobrazeno 9 z 60“ a tlačítko skutečně skrýt po zobrazení poslední dávky. Aktualizovat živé oznámení po každé změně. |
| **N03 · drobný** | **Při otevřeném detailu se posouvá podklad.** V desktopovém detailu Amelie Lens posunulo kolečko mimo okno stránku o 560 CSS px, pozice uvnitř dialogu se nezměnila. Křížek a Escape dialog zavřou (H3). | Po zavření může návštěvník ztratit místo v dlouhém programu. | Po dobu otevření zamknout posun stránky a ponechat posuvný obsah dialogu. [Vzor modálního dialogu WAI-ARIA](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) |
| **N04 · drobný** | **Hledání v programu vyžaduje správnou diakritiku.** S filtrem „Workshop“ vrátil dotaz „modularni“ nula výsledků a „modulární“ zobrazil workshop Romana Bartoše (S2, H5). | Návštěvník při rychlém psaní na mobilu může hledaný workshop přehlédnout. | Při porovnávání dotazu s obsahem normalizovat diakritiku. |
| **N05 · drobný** | **Nesprávné označení FAQ a skok v nadpisech Line-upu.** Nu Html Checker označil `web/index.html:77`, kde je `aria-labelledby` na obyčejném `div`. Axe-core a DOM potvrdily na Line-upu přechod přímo z H1 na H3 u karet. | Slabší hierarchie zhoršuje orientaci při procházení podle nadpisů. Chybný atribut brání splnění požadavku na validní HTML. | FAQ vyznačit jako pojmenovanou sekci s nadpisem. Pod H1 přidat smysluplný H2 pro seznam účinkujících nebo použít H2 přímo u profilů. [Nu Html Checker](https://validator.github.io/validator/) · [HTML Living Standard](https://html.spec.whatwg.org/multipage/sections.html) |
| **N06 · drobný** | **Uložení mění šířku řádku a hlavičky.** Při 1 280 px se v řádku Amelie Lens po změně „Uložit“ na „Uloženo“ tlačítko rozšířilo z 70 na 84 px. Text „Sound & Live Stage / DJ Set / Live“ se posunul přibližně o 8 px doleva. Hlavní menu se při změně 9 → 10 posunulo asi o 3,5 px (H1, H4). | Mírné poskoky ztěžují porovnávání sousedních řádků a sledování prvků během opakovaného ukládání. | Vyhradit šířku pro delší stav tlačítka i dvouciferný počet. Pro počítadlo použít tabulární číslice a oddělit jeho šířku od pozice hlavního menu. |
| **N07 · drobný** | **Tlačítka v sekci Vstupenky mají nestejnou šířku.** Při 390 px jsou pod sebou, mají 173 a 189 px na šířku a shodnou výšku přibližně 43 px. Obě byla dostupná a čitelná (H4). | Nesouměrné zakončení v jednom sloupci působí vizuálně nejednotně. | Při skládání pod sebe sjednotit šířku, zarovnat ikony a ponechat barevné rozlišení hlavní akce. |
| **N08 · drobný** | **Šipka filtru je těsně u pravého okraje.** Na snímcích z Chromu při 390 i 1 280 px byla šipka „Typ“ téměř u rámečku. Výběr je nativní (`appearance: auto`), text je odsazený a samotná volba funguje (H4). | Vizuální rovnováha pole se liší od ostatních prvků a závisí na vykreslení prohlížeče. | Ponechat nativní `select` a pro jednotný vzhled vykreslit dekorativní šipku ve vlastním obalu s odsazením. Vyhradit prostor textu a ověřit klávesnici i režim vysokého kontrastu. |

## Kontrola technických požadavků

| Oblast | Výsledek |
| :---- | :---- |
| **Čistě client-side** | Ověřeno otevřením `web/index.html` a `web/lineup.html` ze souboru. HTML, CSS, lokální obrázek, klasické skripty a data z `js/data.js` stačí pro filtry, profily, náhled, simulaci rezervace i Můj program. Google Fonts ovlivňují vzhled při připojení. Při blokované síti se použije náhradní písmo a zásadní funkce zůstávají dostupné. |
| **Obsah, navigace a data** | Úvod, program, účinkující s detailem, scény, doprava a FAQ jsou dostupné z navigace a propojené. Program odkazuje na profil a profil na vystoupení. V dodaném `data.js` jsou tři scény, 60 účinkujících a 60 položek ve třech dnech. ID jsou jedinečná a odkazy na scény i účinkující existují. Shodu s původním `data.json` nelze z dodané složky ověřit, protože obsahuje pouze `data.js`. |
| **Vyhledávání** | Označená pole v Programu a na stránce Line-up aktualizují výsledky přímo na stránce. U programu jsme ověřili hledání workshopu a na Line-upu hledání Maxe Coopera. |
| **Ukázkový odkaz na vstupenky** | `progress-04.md` uvádí, že „Koupit vstupenku“ vede na fiktivní adresu. Odkaz se při kontrole nenačetl. |
| **Sémantika a validita** | Použity jsou `header`, `nav`, `main`, `section`, `article`, `aside`, nativní `dialog`, `details` a formuláře s popisky. Skok v nadpisech a chybu validátoru popisuje N05. Čas a datum jsou prostý text. Pro strojovou čitelnost dává smysl doplnit `time datetime`. |
| **Metadata** | Obě stránky mají češtinu, UTF-8, odlišný `title`, odlišný `meta description` a nastavení viewportu. Strukturovaná data Schema.org v exportu nejsou. Kanonické adresy a metadata pro náhledy při sdílení lze doplnit po určení veřejné adresy. |
| **Responzivita** | Při 11 šířkách od 320 do 1 920 CSS px jsme na obou stránkách nezjistili vodorovné přetékání ani ovládací prvky mimo viewport. Při 390 px zůstala dostupná navigace i formulář. Výška některých denních filtrů a akcí na kartách je přibližně 30 px, což nabízí prostor pro pohodlnější dotykové ovládání. Vizuální odchylky jsou v N06–N08. |
| **WCAG 2.0 AA** | Axe-core zkontroloval obě stránky při 390 a 1 440 px a otevřené menu, Detail a Můj program. Odhalil skok v hierarchii nadpisů na Line-upu, část kontrastů označil k ruční kontrole. U dvou kombinací z CSS vychází kontrast 6,37 : 1 pro tlumený text na základním pozadí a 7,93 : 1 pro text hlavního tlačítka. Klávesnicový průchod a strom přístupnosti upřesnily zjištění o dialozích (N01). Úplnou shodu s WCAG 2.0 AA tento rozsah nepotvrdil. [WCAG 2.0](https://www.w3.org/TR/2008/REC-WCAG20-20081211/) · [Axe-core](https://github.com/dequelabs/axe-core) |

## SEO, AEO, GEO a použitelnost pro agenty

- **Dostupný věcný obsah.** Aktuální doporučení Google pro generativní vyhledávání staví na dohledatelném HTML, srozumitelných titulcích a kvalitním obsahu. V exportu jsou termín, místo, praktické informace, FAQ a hlavní odkazy už v HTML. Při vypnutém JavaScriptu zůstaly seznamy scén, programu a účinkujících prázdné. Navrhujeme dát základní popisy scén a několik klíčových položek přímo do exportovaného HTML a interaktivitu doplnit JavaScriptem. Odkazy s `href` na konkrétní scénu nebo profil umožní otevření i sdílení. Google Search u generativních výsledků používá běžné základy SEO a výslovně uvádí, že `llms.txt` sám nepoužívá. [Aktuální doporučení Google pro generativní vyhledávání](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Základy SEO pro JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)  
- **Rozhraní čitelné pro lidi i agenty.** Viditelné popisky filtrů, nativní ovládací prvky a navigační odkazy už pomáhají orientaci. Přínosem bude pojmenování dialogů, stabilní rozložení a přesné názvy opakovaných tlačítek. Například „Detail vystoupení Jon Hopkins“ usnadní rozpoznání cíle z DOM a ze stromu přístupnosti. [web.dev — Build agent-friendly websites](https://web.dev/articles/ai-agent-site-ux)

## Použití AI a ověření

AI nám pomohla formulovat testovací kroky, porovnat zadání s exportem a sepsat nálezy. Pozorování vycházejí z průchodů v prohlížeči, měření rozložení, kontroly dodaných souborů a porovnání s přiloženými snímky. V tabulce je u každého nálezu popsaný postup k vlastnímu zopakování.
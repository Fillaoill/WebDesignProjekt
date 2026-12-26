# INTERFACE 2026 – dokumentace projektu

## Spuštění a obsah

Otevřete [web/index.html](web/index.html) přímo v prohlížeči. Úvod představuje třídenní festival na Výstavišti Praha, program nabízí filtry dne, scény a typu akce. Přes detail vystoupení lze přejít na profil interpreta a z něj zpět na jeho vystoupení. [Line-up](web/lineup.html) umožňuje začít stejnou cestu jménem účinkujícího. Karty scén vedou na příslušný filtrovaný program.

Pro obě stránky jsme připravili společné CSS a běžné skripty. Úvodní obrázek jsme uložili lokálně. Instalace, sestavení ani server nejsou ke spuštění potřeba. Při nedostupnosti Google Fonts prohlížeč použije náhradní písma. Pro výběr v Mém programu a počty rezervací jsme použili místní úložiště prohlížeče. Rezervaci jsme navrhli jako školní simulaci. Zvukové náhledy jsme vytvořili pomocí Web Audio API podle kategorie interpreta.

Jako zdroj jsme použili [data.json](data.json). Pro prohlížeč jsme tentýž datový objekt zapsali do proměnné, ze které jej načítá skript stránky. [Export pro prohlížeč](web/js/data.js) Díky tomu lze otevřít web přes souborový systém bez načítání JSON požadavkem na server. Při dokončení projektu jsme porovnali oba načtené objekty v celé jejich struktuře. Shodují se včetně tří scén, 60 účinkujících a 60 programových položek.

## Vývoj projektu a postup práce

| Fáze | Rozhodnutí, důvod a podklad |
| --- | --- |
| Cvičení 1–2 – specifikace a data | Určili jsme, pro koho festival navrhujeme, a rozvrhli jsme program do tří dnů a tří scén. Vycházeli jsme ze tří situací. Viktorie si vybírá páteční večer, Ondřej hledá workshop a Filip venkovní instalaci. Podle těchto scénářů jsme v datech i navigaci propojili časy, místa a účinkující. [Projektová specifikace](project-specification.md) |
| Cvičení 3 – interaktivní prototyp | V HTML, CSS a JavaScriptu jsme připravili filtry, které lze kombinovat, profily účinkujících, osobní program a lokální rezervace. Prošli jsme Viktoriinu cestu od programu ke zvukovému náhledu i Ondřejovu cestu od vyhledání workshopu po jeho uložení. [Prototyp a výsledky průchodů](progress-02.md) |
| Cvičení 4 – web | Pro 60 profilů jsme vytvořili samostatnou stránku s hledáním. V programu jsme vyhledávací pole umístili před ostatní filtry a přidali tlačítko „Zrušit filtry“. Mobilní menu jsme přesunuli ze spodní lišty do hlavičky, aby při čtení programu zabíralo méně místa. Zkontrolovali jsme rozložení na mobilu i počítači a znovu prošli oba scénáře. [Změny oproti prototypu](progress-03.md) |
| Cvičení 5 – příprava k review | Do praktických informací jsme doplnili odpovědi na otázky o vybavení, rezervacích a orientaci v areálu. Po vizuální kontrole jsme pro úvod vybrali fotografii a u detailu interpreta ponechali textovou podobu. Kategorie účinkujících jsme barevně odlišili. [Průběžná zpráva](progress-04.md) |
| Po cvičení 6 – zapracování review | Od druhého týmu jsme dostali připomínky k výběru pátečního programu na notebooku a k rezervaci workshopu na mobilu. S aktuálním kódem jsme porovnali jejich zjištění z ovládání klávesnicí, stromu přístupnosti, validátoru a měření rozložení. Podle dopadu na návštěvníky jsme vybrali opravy N01–N07 a odložili N08. [Obdržené review](review/recieved-review.md) |

Při spolupráci jsme vycházeli ze společné specifikace a jednoho datového zdroje. Průběžné zprávy jsme verzovali v Gitu. Pro externí kontrolu jsme připravili scénáře Viktorie a Ondřeje. V rámci vzájemné oponentury jsme také posoudili [projekt URBAN CANVAS](cross-review/cross-review.md).

## Cross-review

| Připomínka | Závažnost | Rozhodnutí | Provedená změna / zdůvodnění odmítnutí |
| --- | --- | --- | --- |
| N01 – nepojmenované dialogy a ztráta fokusu | Významná | Přijali jsme | Oba dialogy jsme propojili s jejich viditelnými nadpisy pomocí `aria-labelledby`. Při přechodu na profil jsme nastavili fokus na jméno interpreta. Po rezervaci aktualizujeme původní řádek, aby se fokus vrátil na jeho tlačítko. Při odebrání položky přesouváme fokus na sousední položku a po odebrání poslední na nadpis. Pro návrat z dialogu otevřeného přes mobilní menu jsme zvolili viditelné tlačítko Menu. |
| N02 – nepřesný počet a nadbytečná akce | Drobná | Přijali jsme | Upravili jsme počítadlo tak, aby oznamovalo počet zobrazených položek i celkový počet výsledků po filtraci. Po otevření hlásí „Zobrazeno 9 z 60“, po načtení další dávky „Zobrazeno 18 z 60“. Opravili jsme také styl tlačítka pro další položky, aby po poslední dávce zůstalo skryté. |
| N03 – posun stránky za dialogem | Drobná | Přijali jsme | Po dobu otevření dialogu jsme zablokovali posun stránky na pozadí. Uvnitř dialogu jsme posun ponechali, aby návštěvník dosáhl i na konec rezervačního formuláře. |
| N04 – hledání vyžaduje diakritiku | Drobná | Přijali jsme | V programu i na Line-upu jsme sjednotili způsob porovnávání textu. Dotaz i prohledávané hodnoty převádíme na malá písmena a odstraňujeme z nich diakritiku. Na kartách zobrazujeme původní zápis jmen a názvů. |
| N05 – označení FAQ a hierarchie Line-upu | Drobná | Přijali jsme | FAQ jsme označili jako sekci a propojili ji s jejím nadpisem. Na Line-upu jsme jména účinkujících označili jako H2 přímo pod hlavním H1, aby se návštěvník mohl podle nadpisů přesunout ke konkrétnímu jménu. |
| N06 – poskoky při ukládání | Drobná | Přijali jsme | Pro tlačítko v řádku jsme vyhradili místo podle delšího stavu „Uloženo“. V počítadle v hlavičce jsme použili tabulární číslice a ponechali prostor pro dvě číslice. |
| N07 – různé šířky akcí u vstupenek | Drobná | Přijali jsme | Na mobilu jsme obě akce umístili pod sebe a sjednotili jejich šířku. Při kontrole odkazů recenzenti narazili na fiktivní adresu pro nákup. Odkaz jsme proto nahradili přehledem čtyř typů vstupného, který lze rozbalit přímo na stránce. |
| N08 – šipka výběru blízko rámečku | Drobná | Odložili jsme | Recenzenti mohli při šířkách 390 i 1 280 px přečíst hodnotu a změnit výběr. Ponechali jsme proto nativní šipku. Vlastní šipku bychom museli ověřit v různých prohlížečích i v režimu vysokého kontrastu. Přednost jsme dali chybám, které ovlivnily dokončení úkolů. |

## SEO, generativní vyhledávání a čitelnost rozhraní

Při dokončování jsme doporučení z review porovnali s příručkou Google Search Central. Pro festival je podstatný dostupný věcný text a srozumitelné členění. Termín, místo, informace o dopravě a FAQ jsme uvedli přímo ve zdrojovém HTML. Pro každou stránku jsme napsali vlastní titulek a popis, uvedli češtinu jako jazyk dokumentu a nastavili viewport. V rámci N05 jsme označili FAQ jako oddíl a opravili pořadí nadpisů na Line-upu. Při opravě N01 jsme dialogům přiřadili názvy čitelné i ze stromu přístupnosti. [Google Search Central – generativní vyhledávání](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [W3C – ovládání modálního dialogu](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)

Položky programu, scény a profily účinkujících zobrazujeme pomocí JavaScriptu z jedné datové základny. Každou položku jsme označili vlastním nadpisem, aby se návštěvníci mohli v seznamu orientovat i se čtečkou obrazovky. V programu jsme umožnili hledat podle názvu akce, jména účinkujícího, popisu i štítků. Na Line-upu lze zadat třeba jméno nebo zemi původu. Na obou stránkách zobrazujeme výsledky přímo pod vyhledávacím polem a přijímáme dotazy s diakritikou i bez ní.

## Ověření po opravách

Lokální soubory jsme otevřeli v dočasném profilu Chromu. Přes Chrome DevTools Protocol jsme kontrolovali strom přístupnosti, měřili rozměry prvků a sledovali, který prvek má fokus. Node.js jsme použili ke kontrole syntaxe, porovnání dat a řízení prohlížeče.

| Kontrola | Výsledek ve finální verzi |
| --- | --- |
| Detail a klávesnice | Klávesou Enter jsme na tlačítku Detail otevřeli okno a ověřili fokus na nadpisu. Po přechodu na profil jsme zkontrolovali fokus na novém nadpisu i název dialogu ve stromu přístupnosti. Otočením kolečka mimo dialog jsme ověřili, že stránka zůstala na místě. Klávesou Escape jsme okno zavřeli a ověřili návrat fokusu na původní tlačítko. |
| Program a hledání | Po načtení další dávky jsme ověřili změnu počítadla z 9 z 60 na 18 z 60. S filtrem Workshop jsme vyzkoušeli dotazy „modularni“ i „modulární“. V obou případech jsme našli stejný workshop, viděli údaj 1 z 1 a tlačítko pro další položky zůstalo skryté. Na Line-upu jsme dotazem „bartos“ našli Romana Bartoše pod nadpisem H2. |
| Rezervace a osobní program | Vyplnili jsme a odeslali rezervační formulář a ověřili návrat fokusu na tlačítko detailu workshopu. V osobním programu jsme po odebrání položky ověřili fokus na dalším tlačítku Odebrat. Po vyprázdnění seznamu jsme zkontrolovali přesun fokusu na nadpis a po zavření dialogu na mobilní tlačítko Menu. |
| Rozložení a vstupenky | Úvodní stránku jsme zkontrolovali při šířkách 320, 390, 720 a 1 280 px. Vodorovné přetékání jsme nezaznamenali. Při obou mobilních šířkách jsme naměřili shodnou šířku akcí u vstupenek. Přehled vstupného jsme otevřeli přímo na stránce. Na desktopu jsme ověřili, že po uložení zůstala šířka tlačítka stejná a při změně počtu z 9 na 10 se navigace neposunula. |

Při kontrole přístupnosti jsme otevřeli detail vystoupení klávesou Enter a po přechodu na profil interpreta jsme ověřili, že fokus přešel na jeho jméno a že dialog má ve stromu přístupnosti uvedený název. Po zavření klávesou Escape i po odeslání rezervace jsme zkontrolovali návrat fokusu na tlačítko, kterým jsme detail otevřeli.

## Použití AI

**Návrh a prototyp.** Ze specifikace a dat festivalu jsme nejdřív vybrali obrazovky a úkoly, které jsme chtěli v prototypu vyzkoušet. S generativní AI jsme potom porovnávali varianty uspořádání informací, zpřesňovali texty rozhraní a konzultovali dílčí řešení v HTML, CSS a JavaScriptu. Návrhy jsme kontrolovali podle toho, zda se Viktorie dostane od pátečního programu ke zvukovému náhledu interpreta a zda Ondřej dokáže najít workshop, rezervovat si místo a znovu ho najít v Mém programu. Obě cesty jsme si v prototypu sami prošli. [Zpráva z prototypování](progress-02.md)

**Mobilní rozhraní.** S pomocí AI jsme porovnávali možnosti rozmístění filtrů na malém displeji. Vyhledávací pole jsme umístili jako první, za něj volbu dne a nakonec výběr scény a typu akce. Do rozhraní jsme doplnili tlačítko „Zrušit filtry“. Na mobilní i desktopové šířce jsme vyzkoušeli kombinování filtrů, návrat k celému programu i otevření detailu. U formulářů a tlačítek jsme ověřovali ovládání klávesnicí. [Zpráva o vývoji webu](progress-03.md)

**Texty a obrazové podklady.** AI jsme využili při sjednocování textů specifikace, praktických informací a FAQ. Odpovědi o instalacích v parku a kapacitě workshopů jsme porovnali s položkami v programu a s údaji v `data.json`. Pro úvodní stránku jsme pomocí AI vytvořili fotografii festivalového areálu, kterou jsme nahradili původní ilustraci v SVG. Před použitím jsme zkontrolovali, zda je přes ztmavenou fotografii čitelný nadpis a zda v obraze nejsou loga. U profilů jsme po vizuální kontrole společnou fotografii odmítli. V dialogu odváděla pozornost od textu a nehodila se ke všem kategoriím účinkujících. [Zpráva o přípravě k review](progress-04.md)

**Opravy po review.** Codex jsme nejprve požádali o porovnání připomínek s aktuálním kódem. Po přečtení návrhu jsme vybrali opravy N01–N07 a u N08 jsme požádali o zdůvodnění odkladu. S pomocí Codexu jsme pak upravili web, připravili kontroly v prohlížeči a zpracovali dokumentaci. Rozsah práce jsme upřesnili například těmito zadáními.

- „vypiš problémy, které mají velký dopad na uživatele webové stránky a je důležité je vyřešit a opravit - dej mi jejich seznam.“
- „oprav N01–N07 podle návrhu a u N08 v dokumentaci zdůvodni odložení.“

**Co se nám osvědčilo.** Největší přínos jsme viděli v převodu připomínky na kontrolu s pozorovatelným výsledkem. U nepřesného počítadla jsme v prohlížeči porovnali hlášení „Zobrazeno 9 z 60“ s počtem karet. U workshopu jsme po odeslání rezervace zkontrolovali, zda se fokus skutečně vrátil na tlačítko jeho detailu. O rozsahu změn jsme rozhodovali podle těchto návštěvnických úloh.
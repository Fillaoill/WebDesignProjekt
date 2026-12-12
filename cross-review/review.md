# Cross-review projektu: URBAN CANVAS 2027

**Hodnocený projekt:** URBAN CANVAS 2027 — Street Culture & Music Festival (Výstaviště Praha)

**Zaměření hodnocení:** Uživatelská přívětivost (UX), vizuální hierarchie, responzivita a funkční testování z pohledu návštěvníka (black-box testování)

---

## 1. Použitá metodika a průběh hodnocení

Hodnocení bylo provedeno formou **externího (black-box) testování webu v prohlížeči** na desktopu i v mobilním zobrazení, a to ve světlém i tmavém motivu. Postup kombinoval průchod dvěma klíčovými uživatelskými scénáři a dvě formalizované expertní metody:

1. **Heuristická evaluace dle 10 Nielsenových heuristik použitelnosti** – hodnocení srozumitelnosti rozhraní, viditelnosti stavu systému, prevence uživatelských chyb, vizuální konzistence a shody se zvyklostmi běžných festivalových webů.
2. **Kognitivní průchod (Cognitive Walkthrough) doplněný o vizuální a responzivní audit** – simulace chování nového návštěvníka při plnění hlavních úkolů bez předchozí znalosti webu a kontrola čitelnosti, rozložení prvků a ovládání na různých velikostech obrazovky.

### Testované klíčové uživatelské scénáře

**Scénář 1 – Prozkoumání programu a sestavení vlastního harmonogramu:** Návštěvník na úvodní stránce zjistí termín a rozsah akce, přejde do sekce *Program*, vyfiltruje si interprety podle dne, scény a žánru, přepne zobrazení na časovou osu, uloží si vybrané shows do osobního plánu (`★ Můj lineup`), zkontroluje časové kolize a vygeneruje odkaz ke sdílení s přáteli.

**Scénář 2 – Orientace v areálu a nákup vstupenek s občerstvením:** Návštěvník na interaktivní mapě prozkoumá zóny areálu, naplánuje si pěší trasu mezi scénami, objedná si jídlo a merch do košíku, otevře *Pokladnu*, upraví počet denních vstupenek, uplatní studentskou slevu (`STUDENT`), rozdělí útratu mezi přátele a dokončí nákup.

### Souhrnné zhodnocení sledovaných oblastí

**Informační architektura a navigace:** Horní lišta přehledně dělí web do 5 hlavních sekcí (`Home`, `Program`, `Map`, `Síň Slávy`, `Info`) a úvodní statistiky i patička nabízejí rychlé prokliky. Nejasné je však oddělení plánování programu od placené rezervace v košíku.

**Srozumitelnost ovládání:** Web nabízí nadstandardně užitečné nástroje (detektor časových kolizí, výpočet trasy na mapě, kalkulačku rozdělení účtu). Zmatek ale vyvolává skryté zpoplatnění přidání interpreta do osobního plánu.

**Responzivita:** Karty, mapa i dvoukrokový košík se dobře přizpůsobují mobilní obrazovce, nicméně filtrační lišta v sekci *Program* zabírá na telefonu příliš mnoho místa.

**Základní přístupnost:** Kontrast tmavého i světlého režimu je dobrý a modální okna lze pohodlně zavřít klávesou `Esc` i kliknutím mimo okno. Při ovládání bez myši však řada interaktivních karet a rozbalovacích otázek ve FAQ nereaguje.

**Konzistence:** Vizuální styl (barvy, zaoblení, akcenty) působí moderně a jednotně, ale lokalizace rozhraní je neúplná – názvy zón na mapě i položky ve Food Courtu zůstávají po přepnutí jazyka v angličtině.

**Interaktivní funkce:** Bohatá sada funkcí (ukázkový beat u interpretů, tvorba plakátu pro Instagram Stories, ověření průkazu ISIC) funguje spolehlivě, s drobnými vizuálními nedostatky při vykreslování trasy na mapě.

---

## 2. Seznam nedostatků a nálezů

### Nález 1: Skryté zpoplatnění přidání interpreta do osobního plánu

**Závažnost:** Kritický

**Jak byl objeven:** Při průchodu *Scénářem 1* a *Scénářem 2* (kognitivní průchod a heuristická evaluace – *Shoda mezi systémem a reálným světem*).

**Zdůvodnění:** V sekci *Program* mají karty interpretů tlačítko `PŘIDAT +` bez jakékoli zmínky o ceně. Celá sekce tuto funkci prezentuje jako bezplatné sestavení vlastního harmonogramu (`★ MŮJ LINEUP`, `🔗 SDÍLET PLÁN`). Po otevření *Pokladny* ale návštěvník v sekci *GARANT. SHOW (MY TICKET)* zjistí, že za každého vybraného interpreta se k základní vstupence (890 Kč) automaticky připočítalo `250 KČ`. Překvapivé navýšení ceny až v košíku bez předchozího upozornění narušuje důvěru uživatele.

**Návrh úpravy:** Oddělit bezplatné ukládání oblíbených vystoupení do osobního harmonogramu od volitelného placeného příplatku za garantovaný vstup, případně uvést cenu `+ 250 KČ` přímo na tlačítku `PŘIDAT +` na kartě interpreta.

### Nález 2: Přehlcená filtrační lišta v sekci Program na menších obrazovkách

**Závažnost:** Významný

**Jak byl objeven:** Kognitivní průchod sekcí *Program* na notebooku i na mobilním displeji.

**Zdůvodnění:** Nad samotným seznamem interpretů se nachází přes 20 samostatných ovládacích prvků najednou (přepínač *Karty / Časová osa*, vyhledávací pole, 4 filtry dnů, 2 filtry scén, 4 tlačítka nástrojů a 9 tlačítek žánrů). Na mobilním telefonu zabere tato lišta téměř celou první obrazovku, takže uživatel po přechodu do programu nevidí žádného interpreta, dokud nezačne posouvat stránku dolů.

**Návrh úpravy:** Na mobilních zařízeních sbalit méně časté filtry (žánry a doplňkové nástroje jako *Vibe kvíz* nebo *IG Story Poster*) pod jedno tlačítko „Další filtry a nástroje“, aby byly karty interpretů viditelné ihned po otevření stránky.

### Nález 3: Nedostatečná podpora ovládání z klávesnice

**Závažnost:** Významný

**Jak byl objeven:** Testování ovládání webu bez myši pomocí kláves `Tab` a `Enter`.

**Zdůvodnění:** Zatímco modální okna lze pohodlně zavřít klávesou `Esc`, řadu klíčových prvků (karty interpretů v programu, rozbalovací otázky v sekci *Pravidla & Info*, karty v *Síni slávy* či zavření košíku) nelze klávesnicí vůbec zaměřit ani aktivovat. Uživatelé spoléhající na klávesnici se tak nedostanou k detailům interpretů ani k odpovědím ve FAQ.

**Návrh úpravy:** U všech interaktivních karet, otázek ve FAQ a ovládacích prvků zajistit fokusovatelnost přes `Tab` a aktivaci klávesou `Enter` / mezerníkem.

### Nález 4: Nepřeložené názvy zón na hlavní mapě a položek v menu Food Courtu

**Závažnost:** Drobný

**Jak byl objeven:** Testování přepínače jazyků (`CS`, `EN`, `UA`, `RU`) v sekci *Mapa* a následné otevření nabídky zóny *Food Court*.

**Zdůvodnění:** Ačkoliv web nabízí přepnutí rozhraní do 4 jazyků (čeština, angličtina, ukrajinština, ruština), názvy všech míst přímo na hlavní interaktivní mapě (např. `FOOD COURT`, `URBAN MARKET`, `MAIN STAGE`, `PICK-UP POINT`), popisky sektorů i položky v navigátoru tras zůstávají po přepnutí jazyka vždy v angličtině. Stejný problém nastává po kliknutí na *Food Court* (a *Urban Market*): zatímco úvodní popis a tlačítko pro přidání do košíku se přeloží do zvoleného jazyka (např. na `PŘIDAT` v češtině nebo `ДОДАТИ` v ukrajinštině), hlavní nadpis okna (`FOOD COURT ONLINE MENU`), štítky u produktů (`BESTSELLER`, `LOCAL BREW`) i názvy jednotlivých jídel zůstávají vždy v angličtině (případně obsahují české označení `3ks` i v ukrajinské mutaci).

**Návrh úpravy:** Napojit názvy míst na interaktivní mapě, položky v navigátoru tras i obsah modálních oken (nadpisy, štítky a názvy položek v nabídce *Food Court* a *Urban Market*) na jazykový slovník webu, aby se po zvolení češtiny, ukrajinštiny nebo ruštiny zobrazilo celé rozhraní konzistentně ve vybraném jazyce.

### Nález 5: Nerealistické vykreslování trasy na mapě a šablonové biografie

**Závažnost:** Drobný

**Jak byl objeven:** Kognitivní průchod mapou areálu (výpočet trasy mezi zónami) a prohlížení profilů více interpretů.

**Zdůvodnění:** V sekci *Mapa* při výpočtu trasy (např. *Main Stage ➔ Underground*) spojuje čára oba body vzdušnou čarou přímo přes budovy areálu místo po vyznačených pěších cestách. Při rozkliknutí několika interpretů v programu je také patrné, že jejich biografie používají stejnou opakující se větnou šablonu.

**Návrh úpravy:** Vést aktivní trasu na mapě po cestách vyznačených v plánku areálu a doplnit osobitější texty alespoň u hlavních vystupujících.

---

## 3. Využití AI a způsob ověření výstupů

**Využití AI:** Nástroj AI byl použit jako pomocník pro strukturování reportu podle metodiky Nielsenových heuristik a kognitivního průchodu a pro zpřehlednění formulací navrhovaných úprav.

**Způsob ověření:** Každý návrh vygenerovaný pomocí AI byl ručně ověřen přímým otestováním v prohlížeči Google Chrome.

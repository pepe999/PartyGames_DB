import { PrismaClient, GameType, Difficulty, ContentType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Začínám seedování databáze...');

  // ============================================
  // 1. VYTVOŘENÍ HRY: Máme rádi Česko
  // ============================================
  console.log('📦 Vytvářím hru: Máme rádi Česko...');

  const mameRadiCeskoGame = await prisma.game.upsert({
    where: { slug: 'mame-radi-cesko' },
    update: {},
    create: {
      name: 'Máme rádi Česko',
      slug: 'mame-radi-cesko',
      description: 'Kvízová hra inspirovaná televizním pořadem. Dva týmy proti sobě odpovídají na otázky o České republice a světě.',
      rules: `# Pravidla hry: Máme rádi Česko

## Příprava
- Rozdělte se do dvou týmů (minimálně 2 hráči na tým)
- Každý tým si zvolí název
- Připojte se do herní místnosti pomocí room kódu

## Průběh hry
1. **Otázky**: Každé kolo se zobrazí otázka se 4 možnostmi odpovědí
2. **Časový limit**: Na odpověď máte 30 sekund
3. **Bodování**:
   - Správná odpověď = 10 bodů
   - Rychlejší odpověď = bonus body
4. **Týmy se střídají**: Každé kolo odpovídá jeden tým

## Vítězství
Vyhrává tým s nejvyšším skóre po odehrání všech kol (standardně 10 kol).

## Kategorie otázek
- 🗺️ Geografie
- 📚 Historie
- ⚽ Sport
- 🎭 Kultura
- 🔬 Věda
- 🎬 Zábava`,
      type: GameType.ONLINE,
      category: ['kvíz', 'online', 'týmová', 'vzdělávací'],
      minPlayers: 2,
      maxPlayers: 20,
      difficulty: Difficulty.MEDIUM,
      estimatedTime: 20,
      imageUrl: '/images/games/mame-radi-cesko.jpg',
      isActive: true,
    },
  });

  console.log(`✅ Hra vytvořena: ${mameRadiCeskoGame.name} (ID: ${mameRadiCeskoGame.id})`);

  // ============================================
  // 2. SEED OTÁZKY PRO "MÁME RÁDI ČESKO"
  // ============================================
  console.log('📝 Přidávám otázky pro Máme rádi Česko...');

  const questions = [
    // GEOGRAFIE
    {
      category: 'geografie',
      difficulty: Difficulty.EASY,
      content: {
        question: 'Které město je hlavním městem České republiky?',
        answers: ['Praha', 'Brno', 'Ostrava', 'Plzeň'],
        correctAnswer: 0,
        explanation: 'Praha je hlavní a největší město České republiky s více než 1,3 milionem obyvatel.',
      },
    },
    {
      category: 'geografie',
      difficulty: Difficulty.MEDIUM,
      content: {
        question: 'Kolik obyvatel má přibližně Česká republika?',
        answers: ['Asi 8 milionů', 'Asi 10,5 milionu', 'Asi 15 milionů', 'Asi 5 milionů'],
        correctAnswer: 1,
        explanation: 'Česká republika má přibližně 10,5 milionu obyvatel (2024).',
      },
    },
    {
      category: 'geografie',
      difficulty: Difficulty.EASY,
      content: {
        question: 'Která řeka protéká Prahou?',
        answers: ['Vltava', 'Labe', 'Morava', 'Odra'],
        correctAnswer: 0,
        explanation: 'Vltava je nejdelší česká řeka (430 km) a protéká centrem Prahy.',
      },
    },
    {
      category: 'geografie',
      difficulty: Difficulty.HARD,
      content: {
        question: 'Jaká je nejvyšší hora České republiky?',
        answers: ['Sněžka', 'Praděd', 'Lysá hora', 'Plechý'],
        correctAnswer: 0,
        explanation: 'Sněžka v Krkonoších má nadmořskou výšku 1603 metrů a je nejvyšším bodem ČR.',
      },
    },
    {
      category: 'geografie',
      difficulty: Difficulty.MEDIUM,
      content: {
        question: 'Se kterými státy ČR NESOUSEDÍ?',
        answers: ['Maďarsko', 'Německo', 'Slovensko', 'Rakousko'],
        correctAnswer: 0,
        explanation: 'Česká republika sousedí s Německem, Polskem, Slovenskem a Rakouskem. S Maďarskem nesousedí.',
      },
    },

    // HISTORIE
    {
      category: 'historie',
      difficulty: Difficulty.MEDIUM,
      content: {
        question: 'Ve kterém roce vznikla samostatná Česká republika?',
        answers: ['1989', '1990', '1993', '1918'],
        correctAnswer: 2,
        explanation: 'Česká republika vznikla 1. ledna 1993 rozdělením Československa.',
      },
    },
    {
      category: 'historie',
      difficulty: Difficulty.EASY,
      content: {
        question: 'Kdo byl prvním prezidentem České republiky?',
        answers: ['Václav Klaus', 'Václav Havel', 'Miloš Zeman', 'Gustáv Husák'],
        correctAnswer: 1,
        explanation: 'Václav Havel byl prvním prezidentem ČR (1993-2003), předtím byl prezidentem Československa.',
      },
    },
    {
      category: 'historie',
      difficulty: Difficulty.HARD,
      content: {
        question: 'Ve kterém roce se konala Sametová revoluce?',
        answers: ['1968', '1989', '1990', '1993'],
        correctAnswer: 1,
        explanation: 'Sametová revoluce proběhla v listopadu 1989 a ukončila komunistický režim v Československu.',
      },
    },
    {
      category: 'historie',
      difficulty: Difficulty.MEDIUM,
      content: {
        question: 'Který český král byl také císařem Svaté říše římské?',
        answers: ['Václav IV.', 'Přemysl Otakar II.', 'Karel IV.', 'Jiří z Poděbrad'],
        correctAnswer: 2,
        explanation: 'Karel IV. byl český král a císař Svaté říše římské. Za jeho vlády zažila Praha zlatý věk.',
      },
    },

    // SPORT
    {
      category: 'sport',
      difficulty: Difficulty.EASY,
      content: {
        question: 'Který český hokejista je považován za jednoho z nejlepších všech dob?',
        answers: ['Jaromír Jágr', 'Dominik Hašek', 'Petr Čech', 'Tomáš Rosický'],
        correctAnswer: 0,
        explanation: 'Jaromír Jágr je legendární hokejista s rekordy v NHL a dvojnásobný olympijský vítěz.',
      },
    },
    {
      category: 'sport',
      difficulty: Difficulty.MEDIUM,
      content: {
        question: 'Kolikrát Češi vyhráli mistrovství světa v hokeji?',
        answers: ['4x', '6x', '8x', '12x'],
        correctAnswer: 3,
        explanation: 'Česká hokejová reprezentace vyhrála MS celkem 12x (včetně titulů Československa).',
      },
    },
    {
      category: 'sport',
      difficulty: Difficulty.EASY,
      content: {
        question: 'Která česká tenistka vyhrála Wimbledon vícekrát?',
        answers: ['Petra Kvitová', 'Karolína Plíšková', 'Lucie Šafářová', 'Barbora Krejčíková'],
        correctAnswer: 0,
        explanation: 'Petra Kvitová vyhrála Wimbledon 2x (2011, 2014).',
      },
    },
    {
      category: 'sport',
      difficulty: Difficulty.HARD,
      content: {
        question: 'Ve kterém roce ČR poprvé vyhrála Davis Cup?',
        answers: ['2010', '2012', '2013', '2015'],
        correctAnswer: 1,
        explanation: 'Česká republika vyhrála Davis Cup v roce 2012, pak ještě v 2013.',
      },
    },

    // KULTURA
    {
      category: 'kultura',
      difficulty: Difficulty.EASY,
      content: {
        question: 'Kdo napsal operu Prodaná nevěsta?',
        answers: ['Antonín Dvořák', 'Bedřich Smetana', 'Leoš Janáček', 'Josef Suk'],
        correctAnswer: 1,
        explanation: 'Bedřich Smetana složil operu Prodaná nevěsta, jednu z nejslavnějších českých oper.',
      },
    },
    {
      category: 'kultura',
      difficulty: Difficulty.MEDIUM,
      content: {
        question: 'Který český režisér získal Oscara za film Kolja?',
        answers: ['Miloš Forman', 'Jan Svěrák', 'Jiří Menzel', 'Karel Kachyňa'],
        correctAnswer: 1,
        explanation: 'Jan Svěrák získal Oscara za nejlepší cizojazyčný film za Kolju v roce 1997.',
      },
    },
    {
      category: 'kultura',
      difficulty: Difficulty.HARD,
      content: {
        question: 'Který český spisovatel napsal Babičku?',
        answers: ['Karel Čapek', 'Božena Němcová', 'Alois Jirásek', 'Jan Neruda'],
        correctAnswer: 1,
        explanation: 'Božena Němcová napsala román Babička, klasiku české literatury.',
      },
    },

    // VĚDA
    {
      category: 'věda',
      difficulty: Difficulty.MEDIUM,
      content: {
        question: 'Kdo vynalezl kontaktní čočky?',
        answers: ['Otto Wichterle', 'Nikola Tesla', 'Albert Einstein', 'Jaroslav Heyrovský'],
        correctAnswer: 0,
        explanation: 'Otto Wichterle vynalezl měkké kontaktní čočky v roce 1961.',
      },
    },
    {
      category: 'věda',
      difficulty: Difficulty.HARD,
      content: {
        question: 'Který český vědec získal Nobelovu cenu za chemii?',
        answers: ['Otto Wichterle', 'Antonín Holý', 'Jaroslav Heyrovský', 'Carl Ferdinand Cori'],
        correctAnswer: 2,
        explanation: 'Jaroslav Heyrovský získal Nobelovu cenu za chemii v roce 1959 za objev polarografie.',
      },
    },
    {
      category: 'věda',
      difficulty: Difficulty.MEDIUM,
      content: {
        question: 'Který český vědec významně přispěl k vývoji léku proti AIDS?',
        answers: ['Antonín Holý', 'Otto Wichterle', 'Jaroslav Heyrovský', 'Jan Evangelista Purkyně'],
        correctAnswer: 0,
        explanation: 'Antonín Holý vyvinul látky, které se staly základem antiretrovirových léků proti AIDS.',
      },
    },

    // ZÁBAVA
    {
      category: 'zábava',
      difficulty: Difficulty.EASY,
      content: {
        question: 'Který český film získal Oscara?',
        answers: ['Pelíšky', 'Kolja', 'Obecná škola', 'Všichni dobří rodáci'],
        correctAnswer: 1,
        explanation: 'Kolja získal Oscara za nejlepší cizojazyčný film v roce 1997.',
      },
    },
    {
      category: 'zábava',
      difficulty: Difficulty.MEDIUM,
      content: {
        question: 'Kde se natáčely filmy Harry Potter (některé scény)?',
        answers: ['Pražský hrad', 'Karlův most', 'Knihovna Klementinum', 'Všechny odpovědi jsou správné'],
        correctAnswer: 2,
        explanation: 'V Praze se natáčely některé scény Harry Pottera, včetně knihovny v Klementinu.',
      },
    },
  ];

  let createdCount = 0;
  for (const question of questions) {
    await prisma.gameContent.create({
      data: {
        gameId: mameRadiCeskoGame.id,
        type: ContentType.QUESTION,
        category: question.category,
        difficulty: question.difficulty,
        content: question.content,
        isUserGenerated: false,
        status: 'APPROVED',
      },
    });
    createdCount++;
  }

  console.log(`✅ Vytvořeno ${createdCount} otázek`);

  // ============================================
  // 3. VYTVOŘENÍ HRY: Pantomima
  // ============================================
  console.log('📦 Vytvářím hru: Pantomima...');

  const pantomimaGame = await prisma.game.upsert({
    where: { slug: 'pantomima' },
    update: {},
    create: {
      name: 'Pantomima',
      slug: 'pantomima',
      description: 'Klasická hra, kde týmy soutěží ve vysvětlování, kreslení a pantomimě.',
      rules: `# Pravidla hry: Pantomima

## Příprava
- Rozdělte se do týmů (2-4 týmy)
- Každý tým potřebuje papír a tužku

## Jak se hraje
1. **Tři způsoby**: Slova se dají vysvětlovat třemi způsoby:
   - 🗣️ Vysvětlování slovně (bez kořene slova)
   - ✏️ Kreslení (bez psaní písmen/čísel)
   - 🤸 Pantomima (bez zvuků)

2. **Časový limit**: Na každé slovo máte 60 sekund

3. **Bodování**: Za každé uhodnuté slovo získá tým bod

4. **Týmy se střídají**: Každé kolo jeden hráč z týmu vysvětluje

## Vítězství
Vyhrává tým s nejvíce body po odehrání všech kol.

## Pravidla
- Nesmíte použít kořen slova
- Při kreslení nesmíte psát písmena ani čísla
- Při pantomimě nesmíte mluvit ani vydávat zvuky`,
      type: GameType.ONLINE,
      category: ['párty', 'online', 'týmová', 'kreativní'],
      minPlayers: 4,
      maxPlayers: 20,
      difficulty: Difficulty.EASY,
      estimatedTime: 30,
      imageUrl: '/images/games/pantomima.jpg',
      isActive: true,
    },
  });

  console.log(`✅ Hra vytvořena: ${pantomimaGame.name} (ID: ${pantomimaGame.id})`);

  // ============================================
  // 4. SEED SLOVA PRO PANTOMIMU
  // ============================================
  console.log('📝 Přidávám slova pro Pantomimu...');

  const pantomimaWords = [
    { word: 'Hokejista Wayne Gretzky', category: 'osobnost' },
    { word: 'Pračka', category: 'věc' },
    { word: 'Lyžování', category: 'činnost' },
    { word: 'Eiffelova věž', category: 'místo' },
    { word: 'Veterinář', category: 'povolání' },
    { word: 'Fotbalista Lionel Messi', category: 'osobnost' },
    { word: 'Mixér', category: 'věc' },
    { word: 'Tanec', category: 'činnost' },
    { word: 'Egypt', category: 'místo' },
    { word: 'Kuchař', category: 'povolání' },
    { word: 'Albert Einstein', category: 'osobnost' },
    { word: 'Deštník', category: 'věc' },
    { word: 'Plavání', category: 'činnost' },
    { word: 'Paříž', category: 'místo' },
    { word: 'Lékař', category: 'povolání' },
    { word: 'Kleopatra', category: 'osobnost' },
    { word: 'Kladivo', category: 'věc' },
    { word: 'Běhání', category: 'činnost' },
    { word: 'Londýn', category: 'místo' },
    { word: 'Učitel', category: 'povolání' },

    // ZVÍŘATA
    { word: 'Moucha', category: 'zvířata' },
    { word: 'Komár', category: 'zvířata' },
    { word: 'Lenochod', category: 'zvířata' },
    { word: 'Pštros', category: 'zvířata' },
    { word: 'Kachna', category: 'zvířata' },
    { word: 'Vrabec', category: 'zvířata' },
    { word: 'Chameleon', category: 'zvířata' },
    { word: 'Žížala', category: 'zvířata' },
    { word: 'Gorila', category: 'zvířata' },
    { word: 'Nosorožec', category: 'zvířata' },
    { word: 'Housenka', category: 'zvířata' },
    { word: 'Motýl', category: 'zvířata' },
    { word: 'Kobra', category: 'zvířata' },
    { word: 'Sova', category: 'zvířata' },
    { word: 'Chobotnice', category: 'zvířata' },
    { word: 'Jelen', category: 'zvířata' },
    { word: 'Žirafa', category: 'zvířata' },
    { word: 'Medvěd', category: 'zvířata' },
    { word: 'Krokodýl', category: 'zvířata' },
    { word: 'Slepice', category: 'zvířata' },
    { word: 'Veverka', category: 'zvířata' },
    { word: 'Kapr', category: 'zvířata' },
    { word: 'Mýval', category: 'zvířata' },
    { word: 'Králík', category: 'zvířata' },
    { word: 'Lachtan', category: 'zvířata' },
    { word: 'Tučňák', category: 'zvířata' },
    { word: 'Prase', category: 'zvířata' },

    // OBECNĚ
    { word: 'Vášnivý čtenář', category: 'obecně' },
    { word: 'Stávka v sedě', category: 'obecně' },
    { word: 'Vzteklý pes', category: 'obecně' },
    { word: 'Průvan', category: 'obecně' },
    { word: 'Ztráta paměti', category: 'obecně' },
    { word: 'Národní mužstvo', category: 'obecně' },
    { word: 'Zákaz vycházení', category: 'obecně' },
    { word: 'Atmosféra', category: 'obecně' },
    { word: 'Mraveniště', category: 'obecně' },
    { word: 'Socha svobody', category: 'obecně' },
    { word: 'Porodní bába', category: 'obecně' },
    { word: 'Jeskyně', category: 'obecně' },
    { word: 'Popelka', category: 'obecně' },
    { word: 'Šípková růženka', category: 'obecně' },
    { word: 'Kocour v botách', category: 'obecně' },
    { word: 'Zvýrazňovač', category: 'obecně' },
    { word: 'Poznámkový blok', category: 'obecně' },
    { word: 'Bezdrátová myš', category: 'obecně' },
    { word: 'Náledí', category: 'obecně' },
    { word: 'Pokojová květina', category: 'obecně' },
    { word: 'Doba kamenná', category: 'obecně' },
    { word: 'Pozemní hokej', category: 'obecně' },
    { word: 'Pokutový kop', category: 'obecně' },
    { word: 'Převozník', category: 'obecně' },
    { word: 'Zábava', category: 'obecně' },
    { word: 'Psací stůl', category: 'obecně' },
    { word: 'Slovník', category: 'obecně' },
    { word: 'Mše', category: 'obecně' },
    { word: 'Ventilátor', category: 'obecně' },
    { word: 'Hroznové víno', category: 'obecně' },
    { word: 'Dechovka', category: 'obecně' },
    { word: 'Pouštění draka', category: 'obecně' },
    { word: 'Polykat andělíčky', category: 'obecně' },
    { word: 'Totem', category: 'obecně' },
    { word: 'Těsnopis', category: 'obecně' },
    { word: 'Hospodářská krize', category: 'obecně' },
    { word: 'Manželská krize', category: 'obecně' },
    { word: 'Protéza', category: 'obecně' },
    { word: 'Kuří oko', category: 'obecně' },
    { word: 'Antivirový program', category: 'obecně' },
    { word: 'Ruční granát', category: 'obecně' },
    { word: 'Barevná tiskárna', category: 'obecně' },
    { word: 'Laserový meč', category: 'obecně' },
    { word: 'Hrdina', category: 'obecně' },
    { word: 'Masopust', category: 'obecně' },
    { word: 'Vlčí hlad', category: 'obecně' },
    { word: 'Krokodýlí slzy', category: 'obecně' },
    { word: 'Kočičí zlato', category: 'obecně' },
    { word: 'Labutí jezero', category: 'obecně' },
    { word: 'Oáza', category: 'obecně' },
    { word: 'Domorodec', category: 'obecně' },
    { word: 'Lovec lebek', category: 'obecně' },
    { word: 'Smrt hladem', category: 'obecně' },
    { word: 'Dlouhé vedení', category: 'obecně' },
    { word: 'Městská hromadná doprava', category: 'obecně' },
    { word: 'Módní salón', category: 'obecně' },
    { word: 'Symfonický orchestr', category: 'obecně' },
    { word: 'Uzávěrka', category: 'obecně' },
    { word: 'Teleskop', category: 'obecně' },
    { word: 'Periskop', category: 'obecně' },
    { word: 'Stetoskop', category: 'obecně' },
    { word: 'Rentgen', category: 'obecně' },
    { word: 'Vrtání zubů', category: 'obecně' },
    { word: 'Pohřební průvod', category: 'obecně' },
    { word: 'Černý trh', category: 'obecně' },
    { word: 'Magie', category: 'obecně' },
    { word: 'Dostihy', category: 'obecně' },
    { word: 'Nabíječka baterií', category: 'obecně' },
    { word: 'Radnice', category: 'obecně' },
    { word: 'Přestávka', category: 'obecně' },
    { word: 'Výbuch sopky', category: 'obecně' },
    { word: 'Vlna tsunami', category: 'obecně' },
    { word: 'Roubování', category: 'obecně' },
    { word: 'Mačeta', category: 'obecně' },
    { word: 'Kokosový ořech', category: 'obecně' },
    { word: 'Grilované kuře', category: 'obecně' },
    { word: 'Piják', category: 'obecně' },
    { word: 'Pijan', category: 'obecně' },
    { word: 'Ladič pian', category: 'obecně' },
    { word: 'Tajná služba', category: 'obecně' },
    { word: 'Slepý houslista', category: 'obecně' },
    { word: 'Přechod pro chodce', category: 'obecně' },
    { word: 'Sedačková lanovka', category: 'obecně' },
    { word: 'Slepecké písmo', category: 'obecně' },
    { word: 'Slepecká hůl', category: 'obecně' },
    { word: 'Naslouchátko', category: 'obecně' },
    { word: 'Akademie věd', category: 'obecně' },
    { word: 'Cenzura', category: 'obecně' },
    { word: 'Bylinný čaj', category: 'obecně' },
    { word: 'Turecká káva', category: 'obecně' },
    { word: 'Kocovina', category: 'obecně' },
    { word: 'Konec roku', category: 'obecně' },
    { word: 'Jez', category: 'obecně' },
    { word: 'Putovní tábor', category: 'obecně' },
    { word: 'Vegetarián', category: 'obecně' },
    { word: 'Vápno', category: 'obecně' },
    { word: 'Maratónský běh', category: 'obecně' },
    { word: 'Olympijské hry', category: 'obecně' },
    { word: 'Bojové umění', category: 'obecně' },
    { word: 'Márnice', category: 'obecně' },
    { word: 'Zákop', category: 'obecně' },
    { word: 'Tekuté lepidlo', category: 'obecně' },
    { word: 'Míchání barev', category: 'obecně' },
    { word: 'Skleník', category: 'obecně' },
    { word: 'Elektrický obvod', category: 'obecně' },
    { word: 'Nobelova cena', category: 'obecně' },
    { word: 'Sardinka', category: 'obecně' },
    { word: 'Paralympiáda', category: 'obecně' },
    { word: 'Mrtvé moře', category: 'obecně' },
  ];

  let pantomimaCount = 0;
  for (const item of pantomimaWords) {
    await prisma.gameContent.create({
      data: {
        gameId: pantomimaGame.id,
        type: ContentType.PANTOMIMA,
        category: item.category,
        difficulty: Difficulty.MEDIUM,
        content: {
          word: item.word,
          category: item.category,
          allowedMethods: ['explain', 'draw', 'pantomime'],
        },
        isUserGenerated: false,
        status: 'APPROVED',
      },
    });
    pantomimaCount++;
  }

  console.log(`✅ Vytvořeno ${pantomimaCount} slov pro Pantomimu`);

  // ============================================
  // SOUHRN
  // ============================================
  console.log('\n✨ Seedování dokončeno!');
  console.log('==========================================');
  console.log(`📊 Vytvořené hry: 2`);
  console.log(`📝 Celkem herního obsahu: ${createdCount + pantomimaCount}`);
  console.log(`   - Otázky (Máme rádi Česko): ${createdCount}`);
  console.log(`   - Slova (Pantomima): ${pantomimaCount}`);
  console.log('==========================================\n');
}

main()
  .catch((e) => {
    console.error('❌ Chyba při seedování:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

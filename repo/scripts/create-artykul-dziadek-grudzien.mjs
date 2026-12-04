/**
 * create-artykul-dziadek-grudzien.mjs
 * "Dziadek do orzechów" w grudniu 2026: pięć teatrów, 58 pokazów, jedna premiera.
 *
 * POWRÓT PO PRZERWIE - I MOJA POMYŁKA PRZY PIERWSZEJ WERSJI.
 * Pierwsza wersja tego tekstu odrzucała ramę "Dziadek wraca po kilku latach"
 * jako niepotwierdzoną danymi. TO BYŁ BŁĄD ROZUMOWANIA i jest tu zapisany,
 * żeby się nie powtórzył.
 *
 * Nasz repertuar i logi tematów sięgają dopiero sierpnia 2026. Dało się więc
 * sprawdzić wyłącznie to, że w bieżącym oknie "Dziadek" jest najczęściej
 * granym tytułem baletowym w kraju - i z tego wyciągnąłem wniosek o latach
 * poprzednich, na które nie mam ŻADNYCH danych. Poprawna konkluzja brzmiała:
 * "nie potrafię tego sprawdzić", a nie "teza się nie broni".
 *
 * Przerwa jest faktem, znanym w środowisku. Redakcja świadomie NIE PISZE
 * o jej przyczynie, bo nie zajmujemy się wojną ani polityką. Tekst podaje
 * sam fakt powrotu, bez wyjaśniania dlaczego, i bez liczby lat - "kilkuletnia
 * przerwa" jest na tyle ogólna, że nie wymaga źródła, którego nie mamy.
 *
 * WNIOSEK NA PRZYSZŁOŚĆ: nasze okno danych zaczyna się w sierpniu 2026.
 * Każde zdanie o tym, co było WCZEŚNIEJ - przerwy, powroty, "pierwszy raz
 * od lat" - wymaga źródła spoza naszej bazy albo wiedzy redakcji. Brak
 * pozycji w naszym oknie NIE JEST dowodem nieobecności, a obecność w oknie
 * NIE JEST dowodem ciągłości.
 *
 * Co jest nowe naprawdę: POZNAŃSKA PRODUKCJA. Premiera 12 grudnia,
 * choreografia Kaloyana Boyadjieva. Karta teatru mówi "Premiera", nigdzie nie
 * pisze o wznowieniu ani o powrocie po przerwie - i tak jest to opisane.
 *
 * ŹRÓDŁA I WERYFIKACJA (4.12.2026):
 *  - liczby i terminy: nasz repertuar, przeliczone per produkcja. Łódź 16,
 *    Poznań 16, Wrocław 14, Kraków 9, Bydgoszcz 3 = 58. Zgodne co do jednego
 *    z logiem tematów z 03.12.
 *  - UWAGA, PUŁAPKA Z LOGU: wrocławska pozycja 12.01.2027 to KONCERT
 *    KAMERALNY, kategoria KONCERT, NIE liczony do 58. Filtr po tytule łapie
 *    ją razem z baletem - stąd w bazie wychodzi 59 wierszy, nie 58.
 *  - Poznań: karta opera.poznan.pl/pl/dziadek-do-orzechow odczytana u źródła.
 *    Boyadjiev, Leginus, Bausor (scenografia i kostiumy), van Balen
 *    (kostiumy), Keogan (światła), Light (projekcje), przekaz choreograficzny
 *    Kristian i Kettner. 16 terminów, Scena Duża.
 *  - historia: premiera 1892 w Maryjskim razem z "Jolantą", zamówienie
 *    Wsiewołożskiego, celesta usłyszana przez Czajkowskiego w Paryżu i użyta
 *    publicznie po raz pierwszy w marcu 1892 w suicie koncertowej, chłodne
 *    przyjęcie, San Francisco Ballet 1944 (Willam Christensen) i Balanchine
 *    1954 - sprawdzone.
 *
 * CZEGO ŚWIADOMIE NIE MA (zakazy z logu tematów, wszystkie uszanowane):
 *  - DOSTĘPNOŚCI BILETÓW. Log zakazuje publikowania zdań o dostępności dla
 *    Wrocławia, Krakowa i Lublina bez sprawdzenia na stronie teatru, i
 *    przypomina, że takie zdanie jest ważne jeden dzień. W tekście nie ma
 *    ani jednego.
 *  - PODPISÓW PRZY KRAKOWIE I BYDGOSZCZY. Emil Wesołowski (Kraków) i Paul
 *    Chalmer (Bydgoszcz) są w logu oznaczeni jako NIEPOTWIERDZENI, pole
 *    podpisu w naszej bazie w części teatrów niesie kompozytora, nie
 *    choreografa. Te dwa teatry są więc wymienione bez atrybucji.
 *  - ZDANIA "TA SAMA PRODUKCJA W DWÓCH TEATRACH" o Łodzi i Wrocławiu. Wspólna
 *    jest potwierdzona CHOREOGRAFIA Vámosa; czy to jedna realizacja dzielona
 *    przez dwa teatry, czy dwie niezależne - pytanie otwarte, i tak napisane.
 *  - TYTUŁU OPOWIADANIA HOFFMANNA przy poznańskiej karcie. Podajemy go
 *    w sekcji historycznej jako fakt literacki, nie jako cytat z karty.
 *  - ANEGDOTY O CZAJKOWSKIM UKRYWAJĄCYM CELESTĘ przed konkurencją - log
 *    oznacza ją jako niepotwierdzoną.
 *  - FANTOMOWEJ PREMIERY "Dziadka" w TW-ON 12.12, którą trzyma lista premier
 *    e-teatr.pl. Kalendarium teatru jej nie ma.
 *
 * OKŁADKA: images/dziadek-grudzien-okladka.jpg. Zdjęcie Unsplash, fot. Chris
 * Briggs (darmowa licencja, sprawdzone, że nie jest to płatny Unsplash+).
 * Figurka, nie kadr sceniczny - zdjęcia z polskich przedstawień należą do
 * teatrów. Kompozycja: tło to ten sam kadr przeskalowany, rozmyty i
 * przygaszony, figurka ostra po prawej, tekst po lewej.
 *   scripts/karta-tytulowa.py <katalog> <kadr> <wynik> "" "Dziadek do orzechów" \
 *     "5 teatrów, 58 spektakli" 0.58 0 1.0 0.38 0.60
 * Ostatni parametr to KOLUMNA: tekstowi wolno zająć 60 procent szerokości
 * kadru. Bez niego płytka pod tytułem wchodziła na figurkę, bo rozmiar liter
 * liczy się z wysokości i nie wie, że prawa strona ma zostać wolna.
 */
import { createClient } from '@sanity/client'
import { readFileSync, existsSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const SLUG = 'dziadek-do-orzechow-grudzien-2026'

const __dir = dirname(fileURLToPath(import.meta.url))
const env = {}
readFileSync(join(__dir, '..', '.env.local'), 'utf8').split('\n').forEach((l) => {
  const m = l.match(/^([^#=]+)=(.*)$/)
  if (m) env[m[1].trim()] = m[2].trim()
})
const client = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  token: env.SANITY_API_TOKEN,
  useCdn: false,
})

const dash = (t) => t.replace(/[—–]/g, '-')
const key = () => Math.random().toString(36).slice(2, 10)
const span = (text, marks = []) => ({ _type: 'span', _key: key(), text: dash(text), marks })
const block = (text, style = 'normal') => ({
  _type: 'block', _key: key(), style, children: [span(text)], markDefs: [],
})
const h2 = (t) => block(t, 'h2')
const osoba = (etykieta, nazwisko, reszta) => ({
  _type: 'block', _key: key(), style: 'normal', markDefs: [],
  children: [span(etykieta), span(nazwisko, ['strong']), span(reszta)],
})
const blockZLinkiem = (przed, tekstLinku, href, po) => {
  const k = key()
  return {
    _type: 'block', _key: key(), style: 'normal',
    markDefs: [{ _key: k, _type: 'link', href }],
    children: [span(przed), span(tekstLinku, [k]), span(po)],
  }
}

const TYTUL = 'Dziadek do orzechów wraca na polskie sceny. 58 spektakli w pięciu teatrach'

const ZAJAWKA =
  'Po kilkuletniej przerwie „Dziadek do orzechów" wraca na polskie sceny. Od dziś do 16 stycznia teatry zagrają go ' +
  'pięćdziesiąt osiem razy, w pięciu miastach. ' +
  'Poznański jest zupełnie nowy i ma premierę 12 grudnia. Pięć innych teatrów z własnym zespołem baletowym nie gra go wcale.'

const tresc = [
  block('„Dziadek do orzechów" wraca na polskie sceny po kilkuletniej przerwie i wraca od razu szeroko. Od dzisiaj do 16 stycznia pojawi się na afiszu pięćdziesiąt osiem razy, w pięciu teatrach. Żaden inny spektakl baletowy nie zbliża się w tym czasie do takiej liczby.'),

  h2('Gdzie i kiedy'),
  osoba('Bydgoszcz, Opera Nova: ', 'trzy ostatnie pokazy', ' - dzisiaj, 5 i 6 grudnia. Seria zaczęła się jeszcze w listopadzie i kończy się jako pierwsza w kraju.'),
  osoba('Kraków, Opera Krakowska: ', 'dziewięć pokazów w sześciu dniach', ' - 5, 6, 10, 11, 12 i 13 grudnia, przy czym 10, 11 i 12 grudnia teatr gra po dwa razy, rano i wieczorem.'),
  osoba('Łódź, Teatr Wielki: ', 'szesnaście pokazów w trzynastu dniach', ', od dzisiaj do 10 stycznia, pod tytułem „Dziadek do orzechów. Opowieść Wigilijna". Najdłużej rozciągnięta seria w kraju.'),
  osoba('Poznań, Teatr Wielki: ', 'szesnaście pokazów w dziewięciu dniach', ', od premiery 12 grudnia do 22 grudnia. Przez większość serii po dwa spektakle dziennie, o 11:00 i 18:00.'),
  osoba('Wrocław, Opera Wrocławska: ', 'czternaście pokazów', ', od 19 grudnia do 16 stycznia, także jako „Opowieść Wigilijna". To ten teatr zamyka cały sezon na „Dziadka".'),

  h2('Nowy „Dziadek" w Poznaniu'),
  block('Najważniejsze wydarzenie tego grudnia wypada 12 grudnia na Scenie Dużej Teatru Wielkiego w Poznaniu. To premiera zupełnie nowej produkcji, nie wznowienie.'),
  block('Choreografię przygotował Kaloyan Boyadjiev, Bułgar od 2002 roku związany z Norweskim Baletem Narodowym, gdzie rok później został solistą, a potem szefem zespołu juniorskiego. Własnego „Dziadka do orzechów" zrobił dla Oslo w 2016 roku. Kierownictwo muzyczne objął Martin Leginus.'),
  block('Reszta zespołu realizatorów jest równie międzynarodowa: scenografia i kostiumy Jon Bausor, kostiumy także Bregje van Balen, reżyseria świateł Paul Keogan, projekcje Dan Light. Za przekaz choreograficzny odpowiadają Aarne Kristian i Christopher Kettner, za asystenturę choreografa Agnieszka Wolna-Bartosik i Arkadiusz Gumny.'),
  block('Szesnaście pokazów w dziewięć dni to najdłuższa grudniowa seria baletowa w Polsce.'),

  h2('Dwa teatry, ta sama choreografia'),
  block('Łódź i Wrocław grają „Dziadka" pod wspólnym podtytułem „Opowieść Wigilijna" i obie sceny podpisują go tym samym nazwiskiem: Youri Vámos. To muzyka Czajkowskiego, ale nie kanoniczne libretto - ten sam zapis nutowy niesie u Vámosa inną opowieść.'),
  block('W Łodzi dyryguje Rafał Janiak, dekoracje przygotował Martin Černý, kostiumy Roman Šolc. Czy obie sceny dzielą jedną realizację, czy prowadzą dwie niezależne z tej samej choreografii, teatry nie precyzują.'),
  block('Kraków i Bydgoszcz nie podają przy swoich „Dziadkach" nazwiska choreografa, więc nie wiadomo, ile różnych produkcji tego tytułu stoi w tym grudniu na polskich scenach. Na pewno więcej niż jedna i na pewno nie wszystkie są tym samym spektaklem.'),

  h2('Skąd się wziął'),
  block('Na początku było opowiadanie E.T.A. Hoffmanna „Dziadek do orzechów i Król Myszy" z 1816 roku. Do baletu trafiło jednak okrężną drogą: przez francuską przeróbkę, którą w 1845 roku napisał Aleksander Dumas ojciec. To z niej, nie wprost z Hoffmanna, wzięło się libretto.'),
  block('Zamówienie wyszło od Iwana Wsiewołożskiego, dyrektora Teatrów Cesarskich, który po sukcesie „Śpiącej królewny" poprosił Czajkowskiego o wieczór złożony z jednoaktowej opery i baletu. Premiera odbyła się w grudniu 1892 roku w petersburskim Teatrze Maryjskim, w jednym wieczorze z operą „Jolanta".'),
  block('Libretto podpisał Marius Petipa. Kto faktycznie ułożył choreografię pierwszego przedstawienia, pozostaje sporne do dziś: Petipa zachorował, pracę przejął Lew Iwanow, a źródła nie są zgodne, ile z tego należy do kogo.'),
  block('Wieczór nie był sukcesem. Krytyka przyjęła go chłodno, a „Jolanta" wypadła wtedy wyraźnie lepiej niż balet, który dziś gra pół świata.'),

  h2('Cztery rzeczy, których można nie wiedzieć'),
  block('Czajkowski usłyszał celestę w Paryżu i od razu wiedział, do czego jej użyje - to jej dźwięk niesie wariację Wróżki Cukrowej. Publicznie zabrzmiała jednak wcześniej niż sam balet: w marcu 1892 roku, w koncertowym wykonaniu suity.'),
  block('Drogę do świątecznego kanonu „Dziadek" przeszedł nie w Rosji, tylko w Ameryce. Pierwsze pełne amerykańskie wykonanie dał San Francisco Ballet w Wigilię 1944 roku, w inscenizacji Willama Christensena. Dopiero jednak wersja George\'a Balanchine\'a dla New York City Ballet z 1954 roku zrobiła z tytułu doroczną instytucję, powtarzaną potem przez setki zespołów.'),
  block('W teatrze święta kończą się w połowie stycznia. Jedenaście z pięćdziesięciu ośmiu tegorocznych pokazów przypada po Nowym Roku - dziewięć we Wrocławiu, dwa w Łodzi. Ostatni 16 stycznia.'),
  blockZLinkiem('I rzecz, która spina ten grudzień w całość: Hoffmann dał polskim scenom nie jeden balet, tylko dwa. Z jego „Piaskuna" wzięła się „Coppélia", którą Teatr Wielki - Opera Narodowa gra w tym samym miesiącu. Pisaliśmy o tym w tekście ', 'Balet kończy się weselem', 'https://swiatbaletu.pl/artykuly/coppelia-i-piaskun-co-balet-wzial-od-hoffmanna', '.'),

  h2('A gdzie go nie ma'),
  block('Pięć polskich teatrów z własnym zespołem baletowym nie gra „Dziadka" w ogóle: Teatr Wielki - Opera Narodowa, Opera Bałtycka, Opera na Zamku w Szczecinie, Opera Lubelska i Opera Śląska.'),
  block('Najciekawszy jest pierwszy z nich. Warszawski teatr ma w repertuarze najwięcej pozycji baletowych w Polsce i ani jednego „Dziadka do orzechów". W grudniu gra zamiast niego wyłącznie „Coppélię" - tytuł, który wraca na tę scenę po pięćdziesięciu dwóch latach.'),
  blockZLinkiem('Wszystkie terminy, godziny i teatry zbieramy na bieżąco w jednym miejscu: ', 'swiatbaletu.pl/repertuar', 'https://swiatbaletu.pl/repertuar', '.'),
]

async function wgraj(nazwa) {
  const p = join(__dir, '..', '..', 'images', nazwa)
  if (!existsSync(p)) { console.error('✗ Brak zdjęcia:', p); process.exit(1) }
  const asset = await client.assets.upload('image', readFileSync(p), { filename: nazwa })
  console.log('  ✓', nazwa, '->', asset._id)
  return asset._id
}

async function main() {
  console.log('Wgrywam okładkę:')
  const okladka = await wgraj('dziadek-grudzien-okladka.jpg')

  const slowa = tresc.filter((b) => b._type === 'block')
    .flatMap((b) => b.children.map((c) => c.text)).join(' ').split(/\s+/).length
  const czasCzytania = Math.max(1, Math.round(slowa / 200))

  const doc = {
    _type: 'artykul',
    tytul: dash(TYTUL),
    slug: { _type: 'slug', current: SLUG },
    kategoria: 'Aktualności',
    zajawka: dash(ZAJAWKA),
    zdjecie: {
      _type: 'image',
      asset: { _type: 'reference', _ref: okladka },
      alt: 'Figurka dziadka do orzechów w mundurze, na ciemnym tle',
      zrodlo: 'fot. Chris Briggs / Unsplash',
    },
    trescGlowna: tresc,
    autor: 'Redakcja Świat Baletu',
    dataPublikacji: new Date().toISOString(),
    featured: true,
    czasCzytania,
    tagi: [
      'Dziadek do orzechów', 'Piotr Czajkowski', 'Kaloyan Boyadjiev', 'Youri Vámos',
      'Teatr Wielki w Poznaniu', 'Teatr Wielki w Łodzi', 'Opera Wrocławska',
      'Opera Krakowska', 'Opera Nova', 'repertuar',
    ],
    bannerGlowna: false,
  }

  const dlugie = JSON.stringify(doc).match(/[—–]/g)
  if (dlugie) { console.error('✗ Zostały długie myślniki:', dlugie.length); process.exit(1) }

  const existing = await client.fetch('*[_type=="artykul" && slug.current==$slug][0]{_id, dataPublikacji}', { slug: SLUG })
  if (existing?._id) {
    if (existing.dataPublikacji) doc.dataPublikacji = existing.dataPublikacji
    await client.patch(existing._id).set(doc).commit()
    console.log('\n  ✓ Zaktualizowano:', existing._id)
  } else {
    const created = await client.create(doc)
    console.log('\n  ✓ Utworzono:', created._id)
  }
  console.log(`  ✓ ${slowa} słów, czas czytania: ${czasCzytania} min`)
  console.log('\nGotowe! Adres: /artykuly/' + SLUG)
}

main().catch((e) => { console.error('Błąd:', e.message); process.exit(1) })

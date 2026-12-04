"""Karta tytułowa: zdjęcie 16:9 + nadtytuł, tytuł i podtytuł.

UWAGA: przy ciemnych zdjęciach scenowych przyciemnienie zwykle nie jest
potrzebne - wystarczy postawić tekst tam, gdzie kadr sam jest czarny.
Zanim ustawisz poświatę, policz jasność kadru w siatce; przy okładce
"Giselle" górne 30% było czystą czernią, a gradient tylko gasił zdjęcie.
Nadtytuł można pominąć, podając pusty ciąg.

Tekst siedzi w dolnej połowie kadru, na miękkiej ciemnej poświacie, żeby był
czytelny także wtedy, gdy hero na stronie głównej przeskaluje grafikę.
Kroje: Cormorant Garamond i Plus Jakarta Sans - te same, które ładuje portal.
"""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

S, src, out, EYEBROW, TITLE, SUB = sys.argv[1:7]
# Środek bloku tekstu w pionie, jako ułamek wysokości.
CY = float(sys.argv[7]) if len(sys.argv) > 7 else 0.63
# Siła poświaty pod tekstem, 0-1. Zero znaczy: nie dotykaj zdjęcia w ogóle.
POSWIATA = float(sys.argv[8]) if len(sys.argv) > 8 else 1.0
# Rozjaśnienie zdjęcia przed naniesieniem tekstu. 1.0 zostawia kadr bez zmian,
# wyżej podciąga cienie i półtony, prawie nie ruszając świateł - inaczej niż
# zwykłe rozjaśnienie, które spłaszcza jasne partie (tu: sukienkę i reflektor).
GAMMA = float(sys.argv[9]) if len(sys.argv) > 9 else 1.0
# Krycie równej, prostokątnej płytki pod podtytułem, 0-1. Zero znaczy brak.
# Przydaje się, gdy podtytuł wypada na jasnym fragmencie kadru.
# Krycie równych, prostokątnych płytek pod każdą linijką tekstu, 0-1.
# Zero znaczy brak. Przy jasnych, gęstych kadrach płytka jest czytelniejsza
# niż przyciemnianie całego zdjęcia - gasi tylko tyle, ile trzeba pod literami.
PLYTKA = float(sys.argv[10]) if len(sys.argv) > 10 else 0.0
# Jaką część szerokości kadru wolno zająć tekstowi, licząc od lewego marginesu.
# 1.0 to cała dostępna szerokość. Mniej podaje się wtedy, gdy prawa strona
# kadru ma zostać wolna - na przykład stoi tam postać, na którą nie może
# wejść płytka pod napisem. Tytuł sam zejdzie z rozmiarem, żeby się zmieścić.
KOLUMNA = float(sys.argv[11]) if len(sys.argv) > 11 else 1.0

im = Image.open(src).convert("RGB")
if GAMMA != 1.0:
    lut = [round(255 * (i / 255) ** (1 / GAMMA)) for i in range(256)]
    im = im.point(lut * 3)
W, H = im.size
X = int(W * 0.047)

# Kroje bywają w wersji zmiennej (jeden plik, oś wagi) - wtedy domyślna
# instancja jest zbyt cienka na duży tytuł, więc wybieramy wagę po nazwie.
# Przy plikach statycznych set_variation_by_name rzuca wyjątkiem i zostaje
# waga wbudowana w plik.
def kroj(plik, rozmiar, waga):
    f = ImageFont.truetype(f"{S}/fonts/{plik}", rozmiar)
    try:
        f.set_variation_by_name(waga)
    except Exception:
        pass
    return f

ser = lambda s: kroj("cormorant.ttf", s, "SemiBold")
sans = lambda s: kroj("jakarta.ttf", s, "Medium")
f_eye = sans(int(W * 0.0135))
f_tit = ser(int(H * 0.175))
f_sub = sans(int(H * 0.047))

# Rozmiar liczony z WYSOKOŚCI, więc przy kadrze węższym niż 16:9 - na przykład
# przy 3:4 na Instagram - tytuł wychodzi poza szerokość. Tak samo dzieje się
# przy długim tytule w 16:9: "Kto prowadzi polski balet" uciekło kiedyś poza
# prawą krawędź. Zjeżdżamy więc w dół, dopóki linijka nie zmieści się w kolumnie.
_pom = ImageDraw.Draw(Image.new("RGB", (1, 1)))
DOSTEPNA = round((W - 2 * X) * KOLUMNA)


def dopasuj(tekst, font, buduj, minimum=12):
    if not tekst:
        return font
    rozmiar = font.size
    while rozmiar > minimum and _pom.textlength(tekst, font=font) > DOSTEPNA:
        rozmiar -= max(1, rozmiar // 40)
        font = buduj(rozmiar)
    return font


_tit_z_wysokosci = f_tit.size
f_tit = dopasuj(TITLE, f_tit, ser)
# Gdy tytuł musiał zejść w dół, podtytuł schodzi razem z nim w tej samej
# proporcji. Inaczej w kadrze 3:4 tytuł się kurczy, podtytuł zostaje duży
# i hierarchia znika - przy pierwszej próbie wyszło 2:1 zamiast 4:1 jak w 16:9.
if f_tit.size < _tit_z_wysokosci:
    f_sub = sans(max(10, round(f_sub.size * f_tit.size / _tit_z_wysokosci)))
f_sub = dopasuj(SUB, f_sub, sans)
f_eye = dopasuj(" ".join(EYEBROW.upper()) if EYEBROW else "", f_eye, sans)

pom = ImageDraw.Draw(Image.new("RGB", (1, 1)))
h_eye = pom.textbbox((0, 0), EYEBROW, font=f_eye)[3]
h_tit = pom.textbbox((0, 0), TITLE, font=f_tit)[3]
h_sub = pom.textbbox((0, 0), SUB, font=f_sub)[3]
# Odstępy dobrane tak, żeby płytki sąsiednich linijek się nie zlewały:
# każda dokłada do siebie margines 0.016 H z góry i z dołu.
odstep1, odstep2 = int(H * 0.042), int(H * 0.040)
h_blok = h_tit + odstep1 + h_sub + (odstep2 + h_eye if EYEBROW else 0)
y0 = int(H * CY) - h_blok // 2
szer_blok = max(pom.textbbox((0, 0), t, font=f)[2] for t, f in
                ((EYEBROW, f_eye), (TITLE, f_tit), (SUB, f_sub)))

# Ciemna poświata pod tekstem: elipsa wtopiona w tło, plus delikatne
# przyciemnienie od dołu i od lewej, żeby przejście było niewidoczne.
# Przy POSWIATA = 0 zdjęcie zostaje nietknięte - tak robimy wtedy,
# gdy kadr sam jest ciemny tam, gdzie siedzi tekst.
if POSWIATA > 0:
    mask = Image.new("L", (W, H), 0)
    md = ImageDraw.Draw(mask)
    md.ellipse([X - int(W * 0.10), y0 - int(H * 0.22),
                X + szer_blok + int(W * 0.14), y0 + h_blok + int(H * 0.22)], fill=175)
    mask = mask.filter(ImageFilter.GaussianBlur(int(W * 0.055)))
    px = mask.load()
    for y in range(H):
        v_dol = max(0.0, (y / H - 0.30) / 0.70) ** 1.5
        for x in range(0, W, 4):
            v_lewo = max(0.0, 1 - x / (W * 0.62)) ** 1.5
            a = int(min(205, px[x, y] + 70 * v_dol * v_lewo) * POSWIATA)
            for xx in range(x, min(x + 4, W)):
                px[xx, y] = a
    im = Image.composite(Image.new("RGB", (W, H), (0, 0, 0)), im, mask)

d = ImageDraw.Draw(im)
WHITE = (255, 255, 255)

# Płytka: równy prostokąt bez rozmycia, dokładnie pod jedną linijką tekstu.
def plytka(x, gora, prawo, dol):
    global im, d
    mar_x, mar_y = int(W * 0.011), int(H * 0.016)
    nak = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(nak).rectangle([x - mar_x, gora - mar_y, prawo + mar_x, dol + mar_y],
                                  fill=(0, 0, 0, round(255 * PLYTKA)))
    im = Image.alpha_composite(im.convert("RGBA"), nak).convert("RGB")
    d = ImageDraw.Draw(im)

# Linijka: najpierw płytka pod nią, potem tekst. Zwraca dolną krawędź liter.
def linijka(tekst, font, x):
    l, g, pr, dl = d.textbbox((x, y), tekst, font=font)
    if PLYTKA > 0:
        plytka(l, g, pr, dl)
    d.text((x, y), tekst, font=font, fill=WHITE)
    return dl

# Kolejność: tytuł, pod nim linia opisowa, na końcu data. Wszystko białe,
# każda linijka na własnej płytce.
y = y0
y = linijka(TITLE, f_tit, X - int(W * 0.004)) + odstep1
y = linijka(SUB, f_sub, X) + odstep2
if EYEBROW:
    linijka(" ".join(EYEBROW.upper()), f_eye, X)

im.save(out, "JPEG", quality=92, optimize=True)
print(f"  ✓ {W}x{H}, blok tekstu: y {y0}-{y0+h_blok} z {H}")

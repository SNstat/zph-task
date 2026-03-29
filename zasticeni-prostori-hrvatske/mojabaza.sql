CREATE DATABASE IF NOT EXISTS mojabaza;
USE mojabaza;

CREATE TABLE IF NOT EXISTS zasticeni_prostori (
    id INT AUTO_INCREMENT PRIMARY KEY,
    naziv VARCHAR(255) NOT NULL,
    lokacija VARCHAR(255) NOT NULL,
    kategorija INT NOT NULL
);

CREATE TABLE IF NOT EXISTS kategorije (
    id INT AUTO_INCREMENT PRIMARY KEY,
    naziv_kategorije VARCHAR(255) NOT NULL,
    namjena VARCHAR(255) NOT NULL,
    kolicina INT NOT NULL,
    povrsina VARCHAR(255) NOT NULL
);

INSERT INTO zasticeni_prostori (naziv, lokacija, kategorija) VALUES
    ('Plitvička jezera', 'Lika', 2),
    ('Brijuni', 'Istra', 2),
    ('Kornati', 'Dalmacija', 2),
    ('Paklenica', 'Dalmacija', 2),
    ('Risnjak', 'Gorski kotar', 2),
    ('Mljet', 'Dubrovnik', 2),
    ('Biokovo', 'Dalmacija', 3),
    ('Lonjsko polje', 'Sisačko-moslavačka', 3),
    ('Učka', 'Istra', 3),
    ('Krka', 'Šibenik', 6),
    ('Medvednica', 'Zagreb', 6),
    ('Kopački rit', 'Osječko-baranjska', 4),
    ('Vransko jezero', 'Zadar', 4),
    ('Velebit', 'Lika', 5),
    ('Zumberak', 'Zagreb', 5),
    ('Lastovsko otočje', 'Dubrovnik', 1),
    ('Kamenjak', 'Istra', 1),
    ('Škocjanski zatok', 'Primorsko-goranska', 2);

INSERT INTO kategorije (naziv_kategorije, namjena, kolicina, povrsina)
VALUES
    ('Strogi rezervat', 'očuvanje izvorne prirode te praćenje stanja prirode te obrazovanje', 2, 24.13),
    ('Nacionalni park', 'očuvanje izvornih prirodnih i krajobraznih vrijednosti, znanstvena, kulturna, odgojno-obrazovna i rekreativna', 8, 966.66),
    ('Park prirode', 'zaštita bioraznolikosti, georaznolikosti i krajobrazne raznolikosti, odgojno-obrazovna, kulturno-povijesna, turističko-rekreacijska namjena', 12, 4023.42),
    ('Posebni rezervat', 'očuvanje radi svoje jedinstvenosti, rijetkosti ili reprezentativnosti, a osobitog je znanstvenog značenja', 79, 396.61),
    ('Spomenik prirode', 'ekološka, znanstvena, estetska ili odgojno-obrazovna', 79, 0.02),
    ('Park-šuma', 'očuvanje prirodne ili sađene šume veće krajobrazne vrijednosti, odmor i rekreacija', 27, 0.39);
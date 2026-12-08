CREATE TABLE IF NOT EXISTS Yokais (
    Nombre       VARCHAR(100) PRIMARY KEY,
    Tribu        VARCHAR(50),
    Rango        VARCHAR(10),
    FechaAnadido VARCHAR(20),
    Animaximum   VARCHAR(100),
    Numero       VARCHAR(10),
    Altura       VARCHAR(20),
    Legendario   VARCHAR(10)
);

INSERT OR IGNORE INTO Yokais (Nombre, Tribu, Rango, FechaAnadido, Animaximum, Numero, Altura, Legendario)
VALUES
    ('Whisper', 'Misterioso', 'E', '03-12-2026', NULL, '001', '0.85 m', 'false'),
    ('Kyubi', 'Misterioso', 'S', '03-12-2026', NULL, '055', '1.35 m', 'false'),
    ('Aureonyan', 'Guapa', 'A', '03-12-2026', NULL, '081', '0.75 m', 'false'),
    ('Jibanyan', 'Guapa', 'D', '03-12-2026', 'Patitas Furiosas', '093', '0.70 m', 'false'),
    ('Komasan', 'Guapa', 'C', '03-12-2026', NULL, '099', '0.75 m', 'false'),
    ('Komajiro', 'Guapa', 'C', '03-12-2026', NULL, '101', '0.73 m', 'false'),
    ('Venocto', 'Escurridizo', 'S', '03-12-2026', NULL, '212', '1.50 m', 'false'),
    ('Venoctoscuro', 'Escurridizo', 'S', '03-12-2026', NULL, '213', '1.55 m', 'false'),
    ('Shogunyan', 'Valiente', 'S', '03-12-2026', NULL, '214', '1.10 m', 'true'),
    ('Demoniorco', 'Siniestro', 'S', '03-12-2026', NULL, '245', '1.80 m', 'false');
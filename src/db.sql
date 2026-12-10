CREATE TABLE IF NOT EXISTS Yokais (
    Nombre       VARCHAR2(100) PRIMARY KEY,
    Tribu        VARCHAR2(50),
    Rango        VARCHAR2(10),
    FechaAnadido VARCHAR2(20),
    Animaximum   VARCHAR2(100),
    Numero       VARCHAR2(10),
    Altura       VARCHAR2(20),
    Legendario   VARCHAR2(10),
    Cantidad     VARCHAR2(10)
);

INSERT OR IGNORE INTO Yokais (Nombre, Tribu, Rango, FechaAnadido, Animaximum, Numero, Altura, Legendario)
VALUES
    ('Whisper',       'Escurridiza',  'c', '03-12-2026', NULL,                                          '001', '0.85 m', 'false','0'),
    ('Sacoco',        'Valiente',       'S', '03-12-2026', 'Corre que te Pillo',                        '030', '0.80 m', 'false','0'),
    ('Kyubi',         'Misteriosa',  'S', '03-12-2026', 'Infierno',                                  '055', '1.35 m', 'false','0'),
    ('Jibanyan',      'Guapa',       'D', '03-12-2026', 'Patitas Furiosas',                          '093', '0.70 m', 'false','0'),
    ('Espinyan',      'Guapa',       'C', '03-12-2026', 'Patitas Espinosas',                         '094', '0.72 m', 'false','0'),
    ('Komasura',      'Misteriosa',  'S', '03-12-2026', 'Lluvia de Asura',                           '100', '0.78 m', 'true','0'),
    ('Abuflorido',    'Amable',       'S', '03-12-2026', 'En Flor',                                   '120', '0.90 m', 'true','0'),
    ('Noko',          'Escurridiza',  'E', '03-12-2026', 'Sonrisa de Noko',                           '165', '1.20 m', 'false','0'),
    ('Pandanoko',     'Escurridiza',  'A', '03-12-2026', 'Sonrisa de Panda',                          '166', '1.10 m', 'false','0'),
    ('Venoctoscuro',  'Escurridiza', 'S', '03-12-2026', 'Dragón Sombrío',                            '213', '1.55 m', 'false','0'),
    ('Shogunyan',     'Valiente',    'S', '03-12-2026', 'Espada Atunácea',                           '214', '1.10 m', 'true','0'),
    ('Dorantúo',      'Robusta',   'S', '03-12-2026', 'Paliza Dorada',                             '230', '1.70 m', 'true','0');
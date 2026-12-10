CREATE TABLE IF NOT EXISTS Yokais (
    Nombre       VARCHAR2(100) PRIMARY KEY,
    Tribu        VARCHAR2(50),
    Rango        VARCHAR2(10),
    FechaAnadido VARCHAR2(20),
    Animaximum   VARCHAR2(100),
    Numero       VARCHAR2(10),
    Altura       VARCHAR2(20),
    Legendario   VARCHAR2(10),
    Habilidad    VARCHAR2(100)
);

INSERT OR IGNORE INTO Yokais (Nombre, Tribu, Rango, FechaAnadido, Animaximum, Numero, Altura, Legendario, Habilidad)
VALUES
    ('Whisper',       'Escurridiza',  'c', '03-12-2026', NULL,                                          '001', '0.85 m', 'false', NULL),
    ('Sacoco',        'Valiente',       'S', '03-12-2026', 'Corre que te Pillo',                        '030', '0.80 m', 'false', 'Caza de Espadas'),
    ('Kyubi',         'Misteriosa',  'S', '03-12-2026', 'Infierno',                                  '055', '1.35 m', 'false', 'Perforacion'),
    ('Jibanyan',      'Guapa',       'D', '03-12-2026', 'Patitas Furiosas',                          '093', '0.70 m', 'false', 'Adrenalina'),
    ('Espinyan',      'Guapa',       'C', '03-12-2026', 'Patitas Espinosas',                         '094', '0.72 m', 'false', 'EspinaDefensa'),
    ('Komasura',      'Misteriosa',  'S', '03-12-2026', 'Lluvia de Asura',                           '100', '0.78 m', 'true', 'Impetu de Fuego'),
    ('Abuflorido',    'Amable',       'S', '03-12-2026', 'En Flor',                                   '120', '0.90 m', 'true', 'Tratamiento'),
    ('Noko',          'Escurridiza',  'E', '03-12-2026', 'Sonrisa de Noko',                           '165', '1.20 m', 'false', 'Fortuna'),
    ('Pandanoko',     'Escurridiza',  'A', '03-12-2026', 'Sonrisa de Panda',                          '166', '1.10 m', 'false', 'Fortuna'),
    ('Venoctoscuro',  'Escurridiza', 'S', '03-12-2026', 'Dragón Sombrío',                            '213', '1.55 m', 'false', 'Incognito'),
    ('Shogunyan',     'Valiente',    'S', '03-12-2026', 'Espada Atunácea',                           '214', '1.10 m', 'true', 'Critico Extremo'),
    ('Dorantúo',      'Robusta',   'S', '03-12-2026', 'Paliza Dorada',                             '230', '1.70 m', 'true', 'Pesadilla');
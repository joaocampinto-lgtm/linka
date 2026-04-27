create database linka;
use linka;


CREATE TABLE Usuario (
id INT AUTO_INCREMENT PRIMARY KEY,
email VARCHAR(50) UNIQUE,
nome VARCHAR(100),
senha VARCHAR(10) UNIQUE
);

CREATE TABLE Rodada (
id INT AUTO_INCREMENT PRIMARY KEY,
nome VARCHAR(100),
dat date
);
INSERT INTO Rodada (id, nome) VALUES
(1, 'Rodada 1'),
(2, 'Rodada 2'),
(3, 'Rodada 3'),
(4, 'Rodada 4'),
(5, 'Rodada 5'),
(6, 'Rodada 6'),
(7, 'Rodada 7'),
(8, 'Rodada 8'),
(9, 'Rodada 9'),
(10, 'Rodada 10'),
(11, 'Rodada 11'),
(12, 'Rodada 12'),
(13, 'Rodada 13'),
(14, 'Rodada 14'),
(15, 'Rodada 15'),
(16, 'Rodada 16'),
(17, 'Rodada 17'),
(18, 'Rodada 18'),
(19, 'Rodada 19'),
(20, 'Rodada 20'),
(21, 'Rodada 21'),
(22, 'Rodada 22'),
(23, 'Rodada 23'),
(24, 'Rodada 24'),
(25, 'Rodada 25'),
(26, 'Rodada 26'),
(27, 'Rodada 27'),
(28, 'Rodada 28'),
(29, 'Rodada 29'),
(30, 'Rodada 30');

CREATE TABLE Historico (
id INT AUTO_INCREMENT PRIMARY KEY,
vida INT,
tent INT,
stat VARCHAR(30),
temp1 INT, 
temp2 INT, 
temp3 INT, 
usuario_id int, 
rodada_id int,
FOREIGN KEY (usuario_id) REFERENCES Usuario(id),
FOREIGN KEY (rodada_id) REFERENCES Rodada(id)
);


CREATE TABLE Conteudo (
id INT AUTO_INCREMENT PRIMARY KEY,
nome VARCHAR(100),
dica VARCHAR(400),
rodad_id int,
FOREIGN KEY (rodad_id) REFERENCES Rodada(id)
);
INSERT INTO Conteudo (id, nome, dica, rodad_id) VALUES
-- Rodada 1
(1, 'Podem ser perdidas figurativamente', 'Algo que se pode perder', 1),
(2, 'Território', 'Relacionado à espaço físico', 1),
(3, 'Figuras unidimensionais', 'Formas geométricas', 1),
-- Rodada 2
(4, 'Acessórios', 'Itens de moda', 2),
(5, 'Tipos de cebola', 'Variedades de hortaliça', 2),
(6, 'Sala de ...', 'Locais', 2),
-- Rodada 3
(7, 'Embarcações', 'Meios de transporte aquático', 3),
(8, 'Personagens de Alice no País das Maravilhas', 'Personagens marcantes', 3),
(9, '... geral', 'Expressões do cotidiano', 3),
-- Rodada 4
(10, 'Eventos de conhecimento', 'Reuniões para troca de saberes', 4),
(11, 'Balão de ...', 'Objetos infláveis', 4),
(12, 'Conversa', 'Formas de diálogo', 4),
-- Rodada 5
(13, 'Utilizados no salão de beleza', 'Ferramentas comuns em estética', 5),
(14, 'Materiais de construção', 'Itens presentes em obras', 5),
(15, 'Tem banquinho', 'Associados a assento', 5),
-- Rodada 6
(16, 'Auxilio na recuperação de lesões ortopédicas', 'Objetos médicos de suporte', 6),
(17, 'Qualidade Sonora', 'Aspectos ligados à música', 6),
(18, 'Tem tinta', 'Relacionados a tinta', 6),
-- Rodada 7
(19, 'Folha de...', 'Expressões do cotidiano', 7),
(20, 'Mestre de...', 'Expressões do cotidiano', 7),
(21, 'Comodos da casa', 'Partes de uma residência', 7),
-- Rodada 8
(22, 'Peças de xadrez', 'Elementos de um jogo', 8),
(23, 'Objetos religiosos', 'Itens ligados à fé', 8),
(24, 'Bodas de...', 'Datas comemorativas de casamento', 8),
-- Rodada 9
(25, '...de Cristal', 'Expressões do cotidiano', 9),
(26, 'Brinquedos', 'Objetos da infância', 9),
(27, 'Gêneros de livros', 'Categorias narrativas', 9),
-- Rodada 10
(28, 'Equipamentos esportivos', 'Itens usados em práticas físicas', 10),
(29, 'Completo', 'Sinônimos', 10),
(30, 'Cargo', 'Funções ocupacionais', 10),
-- Rodada 11
(31, 'Parcela', 'Partes de um todo', 11),
(32, 'Termos matemáticos', 'Palavras usadas em cálculos', 11),
(33, 'Sons da natureza', 'Ruídos do ambiente', 11),
-- Rodada 12
(34, 'Componentes de câmeras fotográficas', 'Partes de um equipamento', 12),
(35, 'Tem na televisão', 'Elementos ligados de um meio de comunicação', 12),
(36, 'Patentes militares', 'Níveis hierárquicos', 12),
-- Rodada 13
(37, 'Matéria prima para escultura', 'Materiais moldáveis', 13),
(38, 'Fenda', 'Aberturas estreitas', 13),
(39, 'Ideia fixa ', 'Pensamentos insistentes', 13),
-- Rodada 14
(40, 'Marrom...', 'Expressões do cotidiano', 14),
(41, 'Personagens de Chaves', 'Personagens', 14),
(42, 'Piercings comuns', 'Perfuração', 14),
-- Rodada 15
(43, 'Sistema hidráulico', 'Encanamento', 15),
(44, 'Casa de...', 'Expressões do cotidiano', 15),
(45, 'Sobrenome de Presidentes do Brasil', 'Política Nacional', 15),
-- Rodada 16
(46, 'Quem fala a verdade', 'Sinônimos', 16),
(47, 'Associados a placa', 'Tipos de algo', 16),
(48, 'Tentativa de acertar a resposta', 'Sinônimos', 16),
-- Rodada 17
(49, 'Termos comuns a futebol e basquete', 'Vocabulário', 17),
(50, 'Mapa do...', 'Expressões do cotidiano', 17),
(51, 'Energia', 'Sinônimos', 17),
-- Rodada 18
(52, 'Ordenamento', 'Modos de organizar', 18),
(53, 'Confusão', 'Sinônimos', 18),
(54, 'Jogos de cartas', 'Baralho', 18),
-- Rodada 19
(55, 'Sons de Animais', 'Ruídos', 19),
(56, 'Letras Gregas', 'Alfabeto estrangeiro', 19),
(57, 'Peixes de aquário', 'Espécies', 19),
-- Rodada 20
(58, 'Dedos', 'Partes da mão', 20),
(59, 'O Pequeno...', 'Expressões', 20),
(60, 'Animais que vivem no gelo', 'Espécies adaptadas ao frio', 20),
-- Rodada 21
(61, 'Que é muito pequeno', 'Sinônimos', 21),
(62, 'Gírias para fofoca', 'Gírias', 21),
(63, 'Decorações em roupas', 'Detalhes ornamentais', 21),
-- Rodada 22
(64, 'A palavra moda pode se relacionar', 'Moda', 22),
(65, 'Elementos de uma onda', 'Física', 22),
(66, 'Documentos', 'Papéis oficiais', 22),
-- Rodada 23
(67, 'Jogos de tabuleiro', 'Brincadeiras clássicas de mesa', 23),
(68, 'Corpo...', 'Expressões do cotidiano', 23),
(69, 'Verbos de ligação', 'Ações', 23),
-- Rodada 24
(70, 'Palavras ambíguas', 'Têm duplo sentido', 24),
(71, 'Termos relativos a eletricidade', 'Física', 24),
(72, 'Mar', 'Água', 24),
-- Rodada 25
(73, 'A palavra vigor pode se referir', 'Vigor', 25),
(74, 'Aviamentos', 'Itens de costura', 25),
(75, 'Anões da Branca de neve', 'Personagens clássicos', 25),
-- Rodada 26
(76, 'Natal', 'Data comemorativa', 26),
(77, 'Futebol de...', 'Expressões', 26),
(78, 'Variedades de cola', 'Tipos de algo', 26),
-- Rodada 27
(79, 'Símbolos químicos de metais', 'Tabela periódica', 27),
(80, '... zero', 'Expressões do cotidiano', 27),
(81, 'Desejo', 'Sinônimos', 27),
-- Rodada 28
(82, 'Tipos de lente de contato', 'Olho', 28),
(83, 'Polícias', 'Segurança', 28),
(84, 'Corrente ...', 'Expressões', 28),
-- Rodada 29
(85, 'Armas medievais', 'Instrumentos de combate', 29),
(86, 'Relacionados ao número 7', 'Relacionados a um numeral', 29),
(87, '... de mel', 'Expressões do cotidiano', 29),
-- Rodada 30
(88, 'Tony ...', 'Nomes', 30),
(89, 'Alergias comuns', 'Reações do corpo', 30),
(90, 'Ministérios', 'Governo', 30);

CREATE TABLE Palavras (
id INT AUTO_INCREMENT PRIMARY KEY,
texto VARCHAR(400),
conteudo_id int, 
FOREIGN KEY (conteudo_id) REFERENCES Conteudo(id)
);
INSERT INTO Palavras (id, texto, conteudo_id) VALUES
-- Rodada 1
(1, 'Noção', 1), (2, 'Hora', 1), (3, 'Cabeça', 1),
(4, 'Nação', 2), (5, 'Terra', 2), (6, 'Pátria', 2),
(7, 'Risco', 3), (8, 'Traço', 3), (9, 'Reta', 3),
-- Rodada 2
(10, 'Cinto', 4), (11, 'Joia', 4), (12, 'Bolsa', 4),
(13, 'Roxa', 5), (14, 'Chalota', 5), (15, 'Doce', 5),
(16, 'Aula', 6), (17, 'Estar', 6), (18, 'Reuniões', 6),
-- Rodada 3
(19, 'Chalana', 7), (20, 'Balsa', 7), (21, 'Veleiro', 7),
(22, 'Rainha', 8), (23, 'Coelho', 8), (24, 'Gato', 8),
(25, 'Comandante', 9), (26, 'Balanço', 9), (27, 'Greve', 9),
-- Rodada 4
(28, 'Seminário', 10), (29, 'Congresso', 10), (30, 'Conferência', 10),
(31, 'Ar quente', 11), (32, 'Aniversário', 11), (33, 'Hélio', 11),
(34, 'Papo', 12), (35, 'Prosa', 12), (36, 'Comunicação', 12),
-- Rodada 5
(37, 'Tesoura', 13), (38, 'Escova', 13), (39, 'Pincel', 13),
(40, 'Argila', 14), (41, 'Brita', 14), (42, 'Madeira', 14),
(43, 'Piano', 15), (44, 'Engraxate', 15), (45, 'Penteadeira', 15),
-- Rodada 6
(46, 'Gesso', 16), (47, 'Bota', 16), (48, 'Tipoia', 16),
(49, 'Nota', 17), (50, 'Tom', 17), (51, 'Acorde', 17),
(52, 'Polvo', 18), (53, 'Caneta', 18), (54, 'Tatuagem', 18),
-- Rodada 7
(55, 'Louro', 19), (56, 'Papel', 19), (57, 'Pagamento', 19),
(58, 'Cerimônia', 20), (59, 'Sala', 20), (60, 'Obra', 20),
(61, 'Corredor', 21), (62, 'Quarto', 21), (63, 'Cozinha', 21),
-- Rodada 8
(64, 'Cavalo', 22), (65, 'Torre', 22), (66, 'Rainha', 22),
(67, 'Terço', 23), (68, 'Biblia', 23), (69, 'Crucifixo', 23),
(70, 'Papel', 24), (71, 'Ouro', 24), (72, 'Jequitibá', 24),
-- Rodada 9
(73, 'Lua', 25), (74, 'Bola', 25), (75, 'Taça', 25),
(76, 'Peteca', 26), (77, 'Boneca', 26), (78, 'Bambolê', 26),
(79, 'Romance', 27), (80, 'Mistério', 27), (81, 'Fantasia', 27),
-- Rodada 10
(82, 'Luva', 28), (83, 'Taco', 28), (84, 'Raquete', 28),
(85, 'Total', 29), (86, 'Integral', 29), (87, 'Absoluto', 29),
(88, 'Ofício', 30), (89, 'Posição', 30), (90, 'Ocupação', 30),
-- Rodada 11
(91, 'Fração', 31), (92, 'Parte', 31), (93, 'Cota', 31),
(94, 'Raiz', 32), (95, 'Função', 32), (96, 'Derivada', 32),
(97, 'Chuva', 33), (98, 'Pássaro', 33), (99, 'Vento', 33),
-- Rodada 12
(100, 'Filme', 34), (101, 'Diafragma', 34), (102, 'Filtro', 34),
(103, 'Botão', 35), (104, 'Canal', 35), (105, 'Cabo', 35),
(106, 'Sargento', 36), (107, 'Major', 36), (108, 'Capitão', 36),
-- Rodada 13
(109, 'Resina', 37), (110, 'Mármore', 37), (111, 'Pedra', 37),
(112, 'Rachadura', 38), (113, 'Fresta', 38), (114, 'Greta', 38),
(115, 'Obsessão', 39), (116, 'Fissura', 39), (117, 'Fixação', 39),
-- Rodada 14
(118, 'Bombom', 40), (119, 'Acobreado', 40), (120, 'Glacê', 40),
(121, 'Barriga', 41), (122, 'Bruxa', 41), (123, 'Madruga', 41),
(124, 'Mamilo', 42), (125, 'Umbigo', 42), (126, 'Septo', 42),
-- Rodada 15
(127, 'Válvula', 43), (128, 'Tubos', 43), (129, 'Conexões', 43),
(130, 'Apostas', 44), (131, 'Praia', 44), (132, 'Palafita', 44),
(133, 'Penas', 45), (134, 'Vargas', 45), (135, 'Quadros', 45),
-- Rodada 16
(136, 'Franco', 46), (137, 'Honesto', 46), (138, 'Sincero', 46),
(139, 'Trânsito', 47), (140, 'Dente', 47), (141, 'Carro', 47),
(142, 'Chute', 48), (143, 'Palpite', 48), (144, 'Arriscada', 48),
-- Rodada 17
(145, 'Drible', 49), (146, 'Domínio', 49), (147, 'Marcação', 49),
(148, 'Astral', 50), (149, 'Mental', 50), (150, 'Tesouro', 50),
(151, 'Disposição', 51), (152, 'Ânimo', 51), (153, 'Vigor', 51),
-- Rodada 18
(154, 'Esquema', 52), (155, 'Arranjo', 52), (156, 'Distribuição', 52),
(157, 'Desalinho', 53), (158, 'Bagunça', 53), (159, 'Transtorno', 53),
(160, 'Buraco', 54), (161, 'Porco', 54), (162, 'Truco', 54),
-- Rodada 19
(163, 'Pia', 55), (164, 'Uiva', 55), (165, 'Muge', 55),
(166, 'Alfa', 56), (167, 'Lambda', 56), (168, 'Gama', 56),
(169, 'Cascudo', 57), (170, 'Palhaço', 57), (171, 'Zebra', 57),
-- Rodada 20
(172, 'Indicador', 58), (173, 'Médio', 58), (174, 'Mínimo', 58),
(175, 'Príncipe', 59), (176, 'Polegar', 59), (177, 'Urso', 59),
(178, 'Morsa', 60), (179, 'Foca', 60), (180, 'Beluga', 60),
-- Rodada 21
(181, 'Ínfimo', 61), (182, 'Diminutivo', 61), (183, 'Minúsculo', 61),
(184, 'Bafo', 62), (185, 'Babado', 62), (186, 'Fuxico', 62),
(187, 'Renda', 63), (188, 'Bordado', 63), (189, 'Paetê', 63),
-- Rodada 22
(190, 'Desfile', 64), (191, 'Matemática', 64), (192, 'Viola', 64),
(193, 'Crista', 65), (194, 'Vale', 65), (195, 'Comprimento', 65),
(196, 'Parecer', 66), (197, 'Alvará', 66), (198, 'Mandado', 66),
-- Rodada 23
(199, 'Vida', 67), (200, 'Perfil', 67), (201, 'Ludo', 67),
(202, 'Mole', 68), (203, 'Fechado', 68), (204, 'Humano', 68),
(205, 'Ser', 69), (206, 'Estar', 69), (207, 'Ficar', 69),
-- Rodada 24
(208, 'Banco', 70), (209, 'Manga', 70), (210, 'Dama', 70),
(211, 'Corrente', 71), (212, 'Voltagem', 71), (213, 'Resistência', 71),
(214, 'Correnteza', 72), (215, 'Onda', 72), (216, 'Ressaca', 72),
-- Rodada 25
(217, 'Energia', 73), (218, 'Gil', 73), (219, 'Laticínios', 73),
(220, 'Velcro', 74), (221, 'Colchete', 74), (222, 'Fivela', 74),
(223, 'Soneca', 75), (224, 'Feliz', 75), (225, 'Mestre', 75),
-- Rodada 26
(226, 'Árvore', 76), (227, 'Chaminé', 76), (228, 'Presente', 76),
(229, 'Americano', 77), (230, 'Botão', 77), (231, 'Salão', 77),
(232, 'Branca', 78), (233, 'Bastão', 78), (234, 'Quente', 78),
-- Rodada 27
(235, 'PB', 79), (236, 'HG', 79), (237, 'NH', 79),
(238, 'Fome', 80), (239, 'NX', 80), (240, 'Taxa', 80),
(241, 'Sede', 81), (242, 'Avidez', 81), (243, 'Vontade', 81),
-- Rodada 28
(244, 'Tórica', 82), (245, 'Terapêutica', 82), (246, 'Multifical', 82),
(247, 'Federal', 83), (248, 'Militar', 83), (249, 'Rodoviária', 83),
(250, 'Teórica', 84), (251, 'Alternada', 84), (252, 'Elétrica', 84),
-- Rodada 29
(253, 'Pique', 85), (254, 'Maça', 85), (255, 'Lança', 85),
(256, 'Julho', 86), (257, 'Anões', 86), (258, 'Notas musicais', 86),
(259, 'Lua', 87), (260, 'Pão', 87), (261, 'Favo', 87),
-- Rodada 30
(262, 'Ramos', 88), (263, 'Stark', 88), (264, 'Garrido', 88),
(265, 'Lactose', 89), (266, 'Camarão', 89), (267, 'Poeira', 89),
(268, 'Cultura', 90), (269, 'Mulheres', 90), (270, 'Fazenda', 90);
 



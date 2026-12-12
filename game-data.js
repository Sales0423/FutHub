// ==========================================
// FUTHUB — BASE DE DATOS Y MOTOR ESTÁTICO
// ==========================================

const BANDERAS = {
  "Brasil": "https://flagcdn.com/w80/br.png",
  "Argentina": "https://flagcdn.com/w80/ar.png",
  "Colombia": "https://flagcdn.com/w80/co.png",
  "Francia": "https://flagcdn.com/w80/fr.png",
  "Portugal": "https://flagcdn.com/w80/pt.png",
  "España": "https://flagcdn.com/w80/es.png",
  "Alemania": "https://flagcdn.com/w80/de.png",
  "Inglaterra": "https://flagcdn.com/w80/gb-eng.png",
  "Uruguay": "https://flagcdn.com/w80/uy.png",
  "Países Bajos": "https://flagcdn.com/w80/nl.png",
  "Polonia": "https://flagcdn.com/w80/pl.png",
  "Noruega": "https://flagcdn.com/w80/no.png",
  "Croacia": "https://flagcdn.com/w80/hr.png",
  "Egipto": "https://flagcdn.com/w80/eg.png",
  "Suecia": "https://flagcdn.com/w80/se.png"
};

const ESCUDOS_CLUBES = {
  "Real Madrid": "https://upload.wikimedia.org/wikipedia/en/thumb/5/56/Real_Madrid_CF.svg/150px-Real_Madrid_CF.svg.png",
  "FC Barcelona": "https://upload.wikimedia.org/wikipedia/en/thumb/4/47/FC_Barcelona_%28crest%29.svg/150px-FC_Barcelona_%28crest%29.svg.png",
  "Manchester City": "https://upload.wikimedia.org/wikipedia/en/thumb/e/eb/Manchester_City_FC_badge.svg/150px-Manchester_City_FC_badge.svg.png",
  "Bayern Munich": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg/150px-FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg.png",
  "FC Porto": "https://upload.wikimedia.org/wikipedia/en/thumb/f/f1/FC_Porto.svg/150px-FC_Porto.svg.png",
  "Paris Saint-Germain": "https://upload.wikimedia.org/wikipedia/en/thumb/a/a7/Paris_Saint-Germain_F.C..svg/150px-Paris_Saint-Germain_F.C..svg.png",
  "Liverpool": "https://upload.wikimedia.org/wikipedia/en/thumb/0/0c/Liverpool_FC.svg/150px-Liverpool_FC.svg.png",
  "Atlético de Madrid": "https://upload.wikimedia.org/wikipedia/en/thumb/f/f9/Atletico_Madrid_Logo_2024.svg/150px-Atletico_Madrid_Logo_2024.svg.png",
  "Juventus": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Juventus_FC_-_pictogram_black_%28Italy%2C_2017%29.svg/150px-Juventus_FC_-_pictogram_black_%28Italy%2C_2017%29.svg.png",
  "Inter de Milán": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/FC_Internazionale_Milano_2021.svg/150px-FC_Internazionale_Milano_2021.svg.png",
  "Manchester United": "https://upload.wikimedia.org/wikipedia/en/thumb/7/7a/Manchester_United_FC_crest.svg/150px-Manchester_United_FC_crest.svg.png",
  "Chelsea": "https://upload.wikimedia.org/wikipedia/en/thumb/c/cc/Chelsea_FC.svg/150px-Chelsea_FC.svg.png",
  "Arsenal": "https://upload.wikimedia.org/wikipedia/en/thumb/5/53/Arsenal_FC.svg/150px-Arsenal_FC.svg.png"
};

const FOTOS_JUGADORES = {
  "Lionel Messi": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Lionel-Messi-Argentina-2022-FIFA-World-Cup_%28cropped%29.jpg/220px-Lionel-Messi-Argentina-2022-FIFA-World-Cup_%28cropped%29.jpg",
  "Cristiano Ronaldo": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Cristiano_Ronaldo_2018.jpg/220px-Cristiano_Ronaldo_2018.jpg",
  "Neymar Jr": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Neymar_Jr._with_Al_Hilal%2C_3_October_2023_-_03_%28cropped%29.jpg/220px-Neymar_Jr._with_Al_Hilal%2C_3_October_2023_-_03_%28cropped%29.jpg",
  "James Rodríguez": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/James_Rodr%C3%ADguez_2018.jpg/220px-James_Rodr%C3%ADguez_2018.jpg",
  "Radamel Falcao": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Radamel_Falcao_2018.jpg/220px-Radamel_Falcao_2018.jpg",
  "Luis Díaz": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Luis_D%C3%ADaz_2021.jpg/220px-Luis_D%C3%ADaz_2021.jpg",
  "Juan Cuadrado": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Juan_Cuadrado_2018.jpg/220px-Juan_Cuadrado_2018.jpg",
  "Luis Suárez": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Luis_Su%C3%A1rez_Atl%C3%A9tico_Madrid.jpg/220px-Luis_Su%C3%A1rez_Atl%C3%A9tico_Madrid.jpg",
  "Karim Benzema": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Karim_Benzema_wearing_Real_Madrid_home_kit_2021-2022.jpg/220px-Karim_Benzema_wearing_Real_Madrid_home_kit_2021-2022.jpg",
  "Robert Lewandowski": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/2019147183134_2019-05-27_Fussball_1.FC_Kaiserslautern_vs_FC_Bayern_M%C3%BCnchen_-_Sven_-_1D_X_MK_II_-_0228_-_B70I8527_%28cropped%29.jpg/220px-2019147183134_2019-05-27_Fussball_1.FC_Kaiserslautern_vs_FC_Bayern_M%C3%BCnchen_-_Sven_-_1D_X_MK_II_-_0228_-_B70I8527_%28cropped%29.jpg",
  "Kylian Mbappé": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/2019-07-17_SG_Dynamo_Dresden_vs._Paris_Saint-Germain_by_Sandro_Halank%E2%80%93129_%28cropped%29.jpg/220px-2019-07-17_SG_Dynamo_Dresden_vs._Paris_Saint-Germain_by_Sandro_Halank%E2%80%93129_%28cropped%29.jpg",
  "Erling Haaland": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Erling_Haaland_2023_%28cropped%29.jpg/220px-Erling_Haaland_2023_%28cropped%29.jpg",
  "Vinícius Júnior": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Vinicius_Jr_2021.jpg/220px-Vinicius_Jr_2021.jpg",
  "Toni Kroos": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Toni_Kroos_2018.jpg/220px-Toni_Kroos_2018.jpg",
  "Luka Modrić": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Luka_Modric_Interview_2021_%28cropped%29.jpg/220px-Luka_Modric_Interview_2021_%28cropped%29.jpg",
  "Ángel Di María": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/%C3%81ngel_Di_Mar%C3%ADa_2022.jpg/220px-%C3%81ngel_Di_Mar%C3%ADa_2022.jpg",
  "Mohamed Salah": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Mohamed_Salah_2018.jpg/220px-Mohamed_Salah_2018.jpg",
  "Thomas Müller": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Thomas_M%C3%BCller_2018.jpg/220px-Thomas_M%C3%BCller_2018.jpg",
  "Antoine Griezmann": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Antoine_Griezmann_2018.jpg/220px-Antoine_Griezmann_2018.jpg",
  "Harry Kane": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Harry_Kane_in_Russia_2.jpg/220px-Harry_Kane_in_Russia_2.jpg",
  "Sergio Agüero": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Sergio_Ag%C3%BCero_2018.jpg/220px-Sergio_Ag%C3%BCero_2018.jpg",
  "Zlatan Ibrahimović": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Zlatan_Ibrahimovi%C4%87_June_2018.jpg/220px-Zlatan_Ibrahimovi%C4%87_June_2018.jpg",
  "Ronaldinho": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Ronaldinho_in_2019.jpg/220px-Ronaldinho_in_2019.jpg",
  "Jude Bellingham": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Jude_Bellingham_2022.jpg/220px-Jude_Bellingham_2022.jpg",
  "Federico Valverde": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Federico_Valverde_2021.jpg/220px-Federico_Valverde_2021.jpg",
  "Virgil van Dijk": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/20160604_AUT_NED_8876_%28cropped%29.jpg/220px-20160604_AUT_NED_8876_%28cropped%29.jpg",
  "Emiliano Martínez": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Emiliano_Mart%C3%ADnez_2022.jpg/220px-Emiliano_Mart%C3%ADnez_2022.jpg"
};

function obtenerUrlFoto(nombre) {
  return FOTOS_JUGADORES[nombre] || "";
}

function obtenerUrlEscudo(club) {
  if (ESCUDOS_CLUBES[club]) return ESCUDOS_CLUBES[club];
  const ini = club.split(" ").map(p => p[0]).slice(0, 2).join("").toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#1e293b" stroke="#10b981" stroke-width="3"/><text x="32" y="38" font-family="sans-serif" font-size="18" font-weight="bold" fill="#f8fafc" text-anchor="middle">${ini}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

const JUGADORES_DB = [
  // Estrellas principales
  { id: 1, nombre: "Lionel Messi", nacionalidad: "Argentina", posiciones: ["ED", "MCO", "DC"], clubes: ["FC Barcelona", "Paris Saint-Germain"], titulos: ["Champions League", "LaLiga"], alias: ["Messi", "Leo Messi"] },
  { id: 2, nombre: "Cristiano Ronaldo", nacionalidad: "Portugal", posiciones: ["DC", "EI"], clubes: ["Real Madrid", "Manchester United", "Juventus", "Sporting CP"], titulos: ["Champions League", "LaLiga", "Premier League", "Serie A"], alias: ["CR7", "Cristiano"] },
  { id: 3, nombre: "Neymar Jr", nacionalidad: "Brasil", posiciones: ["EI", "MI", "MCO"], clubes: ["FC Barcelona", "Paris Saint-Germain", "Santos"], titulos: ["Champions League", "LaLiga", "Copa Libertadores"], alias: ["Neymar"] },
  { id: 4, nombre: "James Rodríguez", nacionalidad: "Colombia", posiciones: ["MCO", "ED", "MD", "MC"], clubes: ["Real Madrid", "Bayern Munich", "FC Porto", "AS Monaco"], titulos: ["Champions League", "LaLiga", "Bundesliga", "Europa League"], alias: ["James"] },
  { id: 5, nombre: "Radamel Falcao", nacionalidad: "Colombia", posiciones: ["DC"], clubes: ["Atlético de Madrid", "FC Porto", "AS Monaco", "Manchester United", "Chelsea", "River Plate"], titulos: ["Europa League"], alias: ["Falcao", "El Tigre"] },
  { id: 6, nombre: "Luis Díaz", nacionalidad: "Colombia", posiciones: ["EI", "MI", "ED"], clubes: ["Liverpool", "FC Porto"], titulos: ["Premier League"], alias: ["Lucho Diaz", "Luis Diaz"] },
  { id: 7, nombre: "Juan Cuadrado", nacionalidad: "Colombia", posiciones: ["LD", "MD", "ED"], clubes: ["Juventus", "Inter de Milán", "Chelsea", "Fiorentina"], titulos: ["Serie A", "Premier League"], alias: ["Cuadrado"] },
  { id: 8, nombre: "Ángel Di María", nacionalidad: "Argentina", posiciones: ["ED", "MD", "EI", "MCO"], clubes: ["Real Madrid", "Paris Saint-Germain", "Manchester United", "Juventus", "Benfica"], titulos: ["Champions League", "LaLiga"], alias: ["Di Maria", "Fideo"] },
  { id: 9, nombre: "Luis Suárez", nacionalidad: "Uruguay", posiciones: ["DC"], clubes: ["FC Barcelona", "Atlético de Madrid", "Liverpool", "Ajax"], titulos: ["Champions League", "LaLiga"], alias: ["Luis Suarez"] },
  { id: 10, nombre: "Karim Benzema", nacionalidad: "Francia", posiciones: ["DC"], clubes: ["Real Madrid"], titulos: ["Champions League", "LaLiga"], alias: ["Benzema"] },
  { id: 11, nombre: "Robert Lewandowski", nacionalidad: "Polonia", posiciones: ["DC"], clubes: ["FC Barcelona", "Bayern Munich"], titulos: ["Champions League", "LaLiga", "Bundesliga"], alias: ["Lewandowski"] },
  { id: 12, nombre: "Kylian Mbappé", nacionalidad: "Francia", posiciones: ["DC", "EI", "MI"], clubes: ["Real Madrid", "Paris Saint-Germain", "AS Monaco"], titulos: ["Champions League", "LaLiga"], alias: ["Mbappe"] },
  { id: 13, nombre: "Erling Haaland", nacionalidad: "Noruega", posiciones: ["DC"], clubes: ["Manchester City"], titulos: ["Champions League", "Premier League"], alias: ["Haaland"] },
  { id: 14, nombre: "Vinícius Júnior", nacionalidad: "Brasil", posiciones: ["EI", "MI"], clubes: ["Real Madrid", "Flamengo"], titulos: ["Champions League", "LaLiga"], alias: ["Vinicius", "Vini Jr"] },
  { id: 15, nombre: "Toni Kroos", nacionalidad: "Alemania", posiciones: ["MC", "MCD"], clubes: ["Real Madrid", "Bayern Munich"], titulos: ["Champions League", "LaLiga", "Bundesliga"], alias: ["Kroos"] },
  { id: 16, nombre: "Luka Modrić", nacionalidad: "Croacia", posiciones: ["MC", "MCO"], clubes: ["Real Madrid"], titulos: ["Champions League", "LaLiga"], alias: ["Modric"] },
  { id: 17, nombre: "Ronaldinho", nacionalidad: "Brasil", posiciones: ["EI", "MI", "MCO"], clubes: ["FC Barcelona", "Paris Saint-Germain", "AC Milan", "Flamengo"], titulos: ["Champions League", "LaLiga", "Serie A", "Copa Libertadores"], alias: ["Ronaldinho Gaucho"] },
  { id: 18, nombre: "Sergio Agüero", nacionalidad: "Argentina", posiciones: ["DC"], clubes: ["Manchester City", "Atlético de Madrid", "FC Barcelona"], titulos: ["Premier League", "Europa League"], alias: ["Kun Aguero", "Aguero"] },
  { id: 19, nombre: "Philippe Coutinho", nacionalidad: "Brasil", posiciones: ["MCO", "EI", "MC"], clubes: ["FC Barcelona", "Liverpool", "Bayern Munich", "Inter de Milán"], titulos: ["Champions League", "LaLiga", "Bundesliga"], alias: ["Coutinho"] },
  { id: 20, nombre: "Gabriel Jesus", nacionalidad: "Brasil", posiciones: ["DC", "ED"], clubes: ["Manchester City", "Arsenal"], titulos: ["Premier League", "Copa Libertadores"], alias: ["Gabriel Jesus"] },
  { id: 21, nombre: "Danilo", nacionalidad: "Brasil", posiciones: ["LD", "DFC", "LI"], clubes: ["Real Madrid", "Manchester City", "Juventus", "FC Porto"], titulos: ["Champions League", "LaLiga", "Premier League", "Serie A", "Copa Libertadores"], alias: ["Danilo"] },
  { id: 22, nombre: "Carlos Tevez", nacionalidad: "Argentina", posiciones: ["DC", "MCO"], clubes: ["Manchester City", "Manchester United", "Juventus"], titulos: ["Champions League", "Premier League", "Serie A", "Copa Libertadores"], alias: ["Tevez"] },
  { id: 23, nombre: "Javier Mascherano", nacionalidad: "Argentina", posiciones: ["MCD", "DFC"], clubes: ["FC Barcelona", "Liverpool", "River Plate"], titulos: ["Champions League", "LaLiga"], alias: ["Mascherano"] },
  { id: 24, nombre: "Eder Militão", nacionalidad: "Brasil", posiciones: ["DFC", "LD"], clubes: ["Real Madrid", "FC Porto"], titulos: ["Champions League", "LaLiga"], alias: ["Militao"] },
  { id: 25, nombre: "Thiago Alcántara", nacionalidad: "España", posiciones: ["MC", "MCD"], clubes: ["FC Barcelona", "Bayern Munich", "Liverpool"], titulos: ["Champions League", "LaLiga", "Bundesliga"], alias: ["Thiago"] },
  { id: 26, nombre: "Arturo Vidal", nacionalidad: "Chile", posiciones: ["MC", "MCD"], clubes: ["FC Barcelona", "Bayern Munich", "Juventus", "Inter de Milán", "Flamengo"], titulos: ["LaLiga", "Bundesliga", "Serie A", "Copa Libertadores"], alias: ["Vidal"] },
  { id: 27, nombre: "Alexis Sánchez", nacionalidad: "Chile", posiciones: ["DC", "EI", "ED"], clubes: ["FC Barcelona", "Arsenal", "Manchester United", "Inter de Milán"], titulos: ["LaLiga", "Serie A"], alias: ["Alexis Sanchez"] },
  { id: 28, nombre: "Gonzalo Higuaín", nacionalidad: "Argentina", posiciones: ["DC"], clubes: ["Real Madrid", "Juventus", "AC Milan", "Chelsea", "River Plate"], titulos: ["LaLiga", "Serie A", "Europa League"], alias: ["Higuain"] },
  { id: 29, nombre: "Paulo Dybala", nacionalidad: "Argentina", posiciones: ["MCO", "DC", "ED"], clubes: ["Juventus"], titulos: ["Serie A"], alias: ["Dybala"] },
  { id: 30, nombre: "Lautaro Martínez", nacionalidad: "Argentina", posiciones: ["DC"], clubes: ["Inter de Milán"], titulos: ["Serie A"], alias: ["Lautaro"] },
  { id: 31, nombre: "Diego Milito", nacionalidad: "Argentina", posiciones: ["DC"], clubes: ["Inter de Milán"], titulos: ["Champions League", "Serie A"], alias: ["Diego Milito"] },
  { id: 32, nombre: "Esteban Cambiasso", nacionalidad: "Argentina", posiciones: ["MCD", "MC"], clubes: ["Real Madrid", "Inter de Milán", "River Plate"], titulos: ["Champions League", "LaLiga", "Serie A"], alias: ["Cambiasso"] },
  { id: 33, nombre: "Lúcio", nacionalidad: "Brasil", posiciones: ["DFC"], clubes: ["Bayern Munich", "Juventus", "Inter de Milán"], titulos: ["Champions League", "Bundesliga", "Serie A"], alias: ["Lucio"] },
  { id: 34, nombre: "Maicon", nacionalidad: "Brasil", posiciones: ["LD"], clubes: ["Inter de Milán", "Manchester City", "AS Monaco"], titulos: ["Champions League", "Serie A"], alias: ["Maicon"] },
  { id: 35, nombre: "Douglas Costa", nacionalidad: "Brasil", posiciones: ["ED", "EI"], clubes: ["Bayern Munich", "Juventus"], titulos: ["Bundesliga", "Serie A"], alias: ["Douglas Costa"] },
  { id: 36, nombre: "Rafinha Alcántara", nacionalidad: "Brasil", posiciones: ["MC", "MCO", "ED"], clubes: ["FC Barcelona", "Paris Saint-Germain", "Inter de Milán"], titulos: ["Champions League", "LaLiga"], alias: ["Rafinha"] },
  { id: 37, nombre: "Pepe", nacionalidad: "Portugal", posiciones: ["DFC"], clubes: ["Real Madrid", "FC Porto"], titulos: ["Champions League", "LaLiga"], alias: ["Pepe"] },
  { id: 38, nombre: "Xabi Alonso", nacionalidad: "España", posiciones: ["MCD", "MC"], clubes: ["Real Madrid", "Liverpool", "Bayern Munich"], titulos: ["Champions League", "LaLiga", "Bundesliga"], alias: ["Xabi Alonso"] },

  // Plantilla ampliada por país y posición para FutHub11
  { id: 1001, nombre: "Diogo Costa", nacionalidad: "Portugal", posiciones: ["POR"], clubes: ["FC Porto"], titulos: [], alias: ["Diogo Costa"] },
  { id: 1002, nombre: "Rúben Dias", nacionalidad: "Portugal", posiciones: ["DFC"], clubes: ["Manchester City", "Benfica"], titulos: ["Champions League", "Premier League"], alias: ["Ruben Dias"] },
  { id: 1004, nombre: "João Cancelo", nacionalidad: "Portugal", posiciones: ["LD", "LI"], clubes: ["Manchester City", "FC Barcelona", "Bayern Munich", "Juventus"], titulos: ["Premier League", "Bundesliga"], alias: ["Joao Cancelo", "Cancelo"] },
  { id: 1005, nombre: "Nuno Mendes", nacionalidad: "Portugal", posiciones: ["LI", "MI"], clubes: ["Paris Saint-Germain", "Sporting CP"], titulos: [], alias: ["Nuno Mendes"] },
  { id: 1006, nombre: "Bruno Fernandes", nacionalidad: "Portugal", posiciones: ["MCO", "MC"], clubes: ["Manchester United", "Sporting CP"], titulos: [], alias: ["Bruno Fernandes"] },
  { id: 1007, nombre: "Bernardo Silva", nacionalidad: "Portugal", posiciones: ["ED", "MD", "MC", "MCO"], clubes: ["Manchester City", "AS Monaco"], titulos: ["Champions League", "Premier League"], alias: ["Bernardo Silva"] },
  { id: 1008, nombre: "Vitinha", nacionalidad: "Portugal", posiciones: ["MC", "MCD"], clubes: ["Paris Saint-Germain", "FC Porto"], titulos: [], alias: ["Vitinha"] },
  { id: 1009, nombre: "Rafael Leão", nacionalidad: "Portugal", posiciones: ["EI", "MI", "DC"], clubes: ["AC Milan", "Sporting CP"], titulos: ["Serie A"], alias: ["Rafael Leao", "Leao"] },

  { id: 1011, nombre: "Emiliano Martínez", nacionalidad: "Argentina", posiciones: ["POR"], clubes: ["Arsenal"], titulos: [], alias: ["Dibu Martinez", "Dibu", "Emiliano Martinez"] },
  { id: 1012, nombre: "Cristian Romero", nacionalidad: "Argentina", posiciones: ["DFC"], clubes: ["Juventus"], titulos: [], alias: ["Cuti Romero", "Cristian Romero"] },
  { id: 1013, nombre: "Nicolás Otamendi", nacionalidad: "Argentina", posiciones: ["DFC"], clubes: ["Manchester City", "Benfica", "FC Porto"], titulos: ["Premier League"], alias: ["Otamendi"] },
  { id: 1014, nombre: "Nahuel Molina", nacionalidad: "Argentina", posiciones: ["LD", "MD"], clubes: ["Atlético de Madrid"], titulos: [], alias: ["Nahuel Molina"] },
  { id: 1015, nombre: "Nicolás Tagliafico", nacionalidad: "Argentina", posiciones: ["LI"], clubes: ["Ajax"], titulos: [], alias: ["Tagliafico"] },
  { id: 1016, nombre: "Rodrigo De Paul", nacionalidad: "Argentina", posiciones: ["MC", "MD"], clubes: ["Atlético de Madrid"], titulos: [], alias: ["De Paul"] },
  { id: 1017, nombre: "Enzo Fernández", nacionalidad: "Argentina", posiciones: ["MC", "MCD"], clubes: ["Chelsea", "Benfica", "River Plate"], titulos: [], alias: ["Enzo Fernandez"] },
  { id: 1018, nombre: "Alexis Mac Allister", nacionalidad: "Argentina", posiciones: ["MC", "MCO", "MCD"], clubes: ["Liverpool"], titulos: [], alias: ["Mac Allister"] },
  { id: 1019, nombre: "Julián Álvarez", nacionalidad: "Argentina", posiciones: ["DC", "ED", "MCO"], clubes: ["Manchester City", "Atlético de Madrid", "River Plate"], titulos: ["Champions League", "Premier League", "Copa Libertadores"], alias: ["Julian Alvarez"] },

  { id: 1021, nombre: "Alisson Becker", nacionalidad: "Brasil", posiciones: ["POR"], clubes: ["Liverpool"], titulos: ["Champions League", "Premier League"], alias: ["Alisson"] },
  { id: 1022, nombre: "Ederson", nacionalidad: "Brasil", posiciones: ["POR"], clubes: ["Manchester City", "Benfica"], titulos: ["Champions League", "Premier League"], alias: ["Ederson"] },
  { id: 1024, nombre: "Marquinhos", nacionalidad: "Brasil", posiciones: ["DFC", "MCD"], clubes: ["Paris Saint-Germain"], titulos: [], alias: ["Marquinhos"] },
  { id: 1025, nombre: "Marcelo", nacionalidad: "Brasil", posiciones: ["LI", "MI"], clubes: ["Real Madrid"], titulos: ["Champions League", "LaLiga", "Copa Libertadores"], alias: ["Marcelo"] },
  { id: 1026, nombre: "Dani Alves", nacionalidad: "Brasil", posiciones: ["LD", "MD"], clubes: ["FC Barcelona", "Juventus", "Paris Saint-Germain"], titulos: ["Champions League", "LaLiga", "Serie A"], alias: ["Dani Alves"] },
  { id: 1027, nombre: "Casemiro", nacionalidad: "Brasil", posiciones: ["MCD", "MC"], clubes: ["Real Madrid", "Manchester United", "FC Porto"], titulos: ["Champions League", "LaLiga"], alias: ["Casemiro"] },
  { id: 1028, nombre: "Rodrygo", nacionalidad: "Brasil", posiciones: ["ED", "EI", "DC"], clubes: ["Real Madrid", "Santos"], titulos: ["Champions League", "LaLiga"], alias: ["Rodrygo"] },
  { id: 1029, nombre: "Raphinha", nacionalidad: "Brasil", posiciones: ["ED", "MD", "EI"], clubes: ["FC Barcelona"], titulos: ["LaLiga"], alias: ["Raphinha"] },

  { id: 1030, nombre: "Mike Maignan", nacionalidad: "Francia", posiciones: ["POR"], clubes: ["AC Milan", "Paris Saint-Germain"], titulos: ["Serie A"], alias: ["Maignan"] },
  { id: 1031, nombre: "William Saliba", nacionalidad: "Francia", posiciones: ["DFC"], clubes: ["Arsenal"], titulos: [], alias: ["Saliba"] },
  { id: 1032, nombre: "Jules Koundé", nacionalidad: "Francia", posiciones: ["LD", "DFC"], clubes: ["FC Barcelona"], titulos: ["LaLiga"], alias: ["Kounde", "Jules Kounde"] },
  { id: 1033, nombre: "Theo Hernández", nacionalidad: "Francia", posiciones: ["LI", "MI"], clubes: ["AC Milan", "Real Madrid"], titulos: ["Serie A", "Champions League"], alias: ["Theo Hernandez"] },
  { id: 1034, nombre: "Aurélien Tchouaméni", nacionalidad: "Francia", posiciones: ["MCD", "MC", "DFC"], clubes: ["Real Madrid", "AS Monaco"], titulos: ["Champions League", "LaLiga"], alias: ["Tchouameni"] },
  { id: 1035, nombre: "Eduardo Camavinga", nacionalidad: "Francia", posiciones: ["MC", "MCD", "LI"], clubes: ["Real Madrid"], titulos: ["Champions League", "LaLiga"], alias: ["Camavinga"] },
  { id: 1036, nombre: "N'Golo Kanté", nacionalidad: "Francia", posiciones: ["MCD", "MC"], clubes: ["Chelsea"], titulos: ["Champions League", "Premier League"], alias: ["Kante"] },
  { id: 1037, nombre: "Ousmane Dembélé", nacionalidad: "Francia", posiciones: ["ED", "MD", "EI"], clubes: ["FC Barcelona", "Paris Saint-Germain"], titulos: ["LaLiga"], alias: ["Dembele"] },
  { id: 10370, nombre: "Antoine Griezmann", nacionalidad: "Francia", posiciones: ["DC", "MCO", "ED"], clubes: ["Atlético de Madrid", "FC Barcelona"], titulos: ["Europa League"], alias: ["Griezmann"] },

  { id: 1038, nombre: "David Ospina", nacionalidad: "Colombia", posiciones: ["POR"], clubes: ["Arsenal"], titulos: [], alias: ["Ospina"] },
  { id: 1039, nombre: "Camilo Vargas", nacionalidad: "Colombia", posiciones: ["POR"], clubes: [], titulos: [], alias: ["Camilo Vargas"] },
  { id: 1040, nombre: "Davinson Sánchez", nacionalidad: "Colombia", posiciones: ["DFC"], clubes: ["Ajax"], titulos: [], alias: ["Davinson Sanchez"] },
  { id: 1041, nombre: "Yerry Mina", nacionalidad: "Colombia", posiciones: ["DFC"], clubes: ["FC Barcelona"], titulos: ["LaLiga"], alias: ["Yerry Mina"] },
  { id: 1042, nombre: "Daniel Muñoz", nacionalidad: "Colombia", posiciones: ["LD", "MD"], clubes: [], titulos: [], alias: ["Daniel Munoz"] },
  { id: 1043, nombre: "Johan Mojica", nacionalidad: "Colombia", posiciones: ["LI", "MI"], clubes: [], titulos: [], alias: ["Mojica"] },
  { id: 1044, nombre: "Jefferson Lerma", nacionalidad: "Colombia", posiciones: ["MCD", "MC", "DFC"], clubes: [], titulos: [], alias: ["Lerma"] },
  { id: 1045, nombre: "Richard Ríos", nacionalidad: "Colombia", posiciones: ["MC", "MCD"], clubes: ["Flamengo"], titulos: [], alias: ["Richard Rios"] },
  { id: 1046, nombre: "Jhon Arias", nacionalidad: "Colombia", posiciones: ["ED", "MD", "MC", "MCO"], clubes: [], titulos: ["Copa Libertadores"], alias: ["Jhon Arias"] },

  { id: 1047, nombre: "Unai Simón", nacionalidad: "España", posiciones: ["POR"], clubes: [], titulos: [], alias: ["Unai Simon"] },
  { id: 1048, nombre: "Iker Casillas", nacionalidad: "España", posiciones: ["POR"], clubes: ["Real Madrid", "FC Porto"], titulos: ["Champions League", "LaLiga"], alias: ["Casillas"] },
  { id: 1049, nombre: "Sergio Ramos", nacionalidad: "España", posiciones: ["DFC", "LD"], clubes: ["Real Madrid", "Paris Saint-Germain"], titulos: ["Champions League", "LaLiga"], alias: ["Sergio Ramos"] },
  { id: 1050, nombre: "Dani Carvajal", nacionalidad: "España", posiciones: ["LD", "MD"], clubes: ["Real Madrid"], titulos: ["Champions League", "LaLiga"], alias: ["Carvajal"] },
  { id: 1051, nombre: "Marc Cucurella", nacionalidad: "España", posiciones: ["LI", "MI"], clubes: ["Chelsea", "FC Barcelona"], titulos: [], alias: ["Cucurella"] },
  { id: 1052, nombre: "Rodri", nacionalidad: "España", posiciones: ["MCD", "MC"], clubes: ["Manchester City", "Atlético de Madrid"], titulos: ["Champions League", "Premier League"], alias: ["Rodri"] },
  { id: 1053, nombre: "Pedri", nacionalidad: "España", posiciones: ["MC", "MCO", "MI"], clubes: ["FC Barcelona"], titulos: ["LaLiga"], alias: ["Pedri"] },
  { id: 1054, nombre: "Lamine Yamal", nacionalidad: "España", posiciones: ["ED", "MD"], clubes: ["FC Barcelona"], titulos: ["LaLiga"], alias: ["Lamine Yamal", "Yamal"] },
  { id: 1055, nombre: "Nico Williams", nacionalidad: "España", posiciones: ["EI", "MI", "ED"], clubes: [], titulos: [], alias: ["Nico Williams"] },
  { id: 1056, nombre: "Álvaro Morata", nacionalidad: "España", posiciones: ["DC"], clubes: ["Real Madrid", "Juventus", "Atlético de Madrid", "Chelsea", "AC Milan"], titulos: ["Champions League", "LaLiga", "Serie A"], alias: ["Morata"] },

  { id: 1057, nombre: "Manuel Neuer", nacionalidad: "Alemania", posiciones: ["POR"], clubes: ["Bayern Munich"], titulos: ["Champions League", "Bundesliga"], alias: ["Neuer"] },
  { id: 1058, nombre: "Antonio Rüdiger", nacionalidad: "Alemania", posiciones: ["DFC"], clubes: ["Real Madrid", "Chelsea"], titulos: ["Champions League", "LaLiga"], alias: ["Rudiger"] },
  { id: 1059, nombre: "Joshua Kimmich", nacionalidad: "Alemania", posiciones: ["LD", "MCD", "MC"], clubes: ["Bayern Munich"], titulos: ["Champions League", "Bundesliga"], alias: ["Kimmich"] },
  { id: 1060, nombre: "Jamal Musiala", nacionalidad: "Alemania", posiciones: ["MCO", "EI", "MI", "MC"], clubes: ["Bayern Munich"], titulos: ["Bundesliga"], alias: ["Musiala"] },
  { id: 1061, nombre: "Florian Wirtz", nacionalidad: "Alemania", posiciones: ["MCO", "EI", "MI"], clubes: [], titulos: ["Bundesliga"], alias: ["Wirtz"] },
  { id: 1062, nombre: "Kai Havertz", nacionalidad: "Alemania", posiciones: ["DC", "MCO"], clubes: ["Chelsea", "Arsenal"], titulos: ["Champions League"], alias: ["Havertz"] },

  { id: 1063, nombre: "Jordan Pickford", nacionalidad: "Inglaterra", posiciones: ["POR"], clubes: [], titulos: [], alias: ["Pickford"] },
  { id: 1064, nombre: "John Stones", nacionalidad: "Inglaterra", posiciones: ["DFC", "MCD"], clubes: ["Manchester City"], titulos: ["Champions League", "Premier League"], alias: ["Stones"] },
  { id: 1065, nombre: "Kyle Walker", nacionalidad: "Inglaterra", posiciones: ["LD", "DFC"], clubes: ["Manchester City"], titulos: ["Champions League", "Premier League"], alias: ["Walker"] },
  { id: 1066, nombre: "Trent Alexander-Arnold", nacionalidad: "Inglaterra", posiciones: ["LD", "MD", "MC"], clubes: ["Liverpool"], titulos: ["Champions League", "Premier League"], alias: ["Alexander-Arnold", "Trent"] },
  { id: 1067, nombre: "Declan Rice", nacionalidad: "Inglaterra", posiciones: ["MCD", "MC"], clubes: ["Arsenal"], titulos: [], alias: ["Declan Rice"] },
  { id: 1068, nombre: "Jude Bellingham", nacionalidad: "Inglaterra", posiciones: ["MCO", "MC"], clubes: ["Real Madrid"], titulos: ["Champions League", "LaLiga"], alias: ["Bellingham"] },
  { id: 1069, nombre: "Bukayo Saka", nacionalidad: "Inglaterra", posiciones: ["ED", "MD"], clubes: ["Arsenal"], titulos: [], alias: ["Saka"] },
  { id: 1070, nombre: "Phil Foden", nacionalidad: "Inglaterra", posiciones: ["ED", "MCO", "EI", "MI"], clubes: ["Manchester City"], titulos: ["Champions League", "Premier League"], alias: ["Foden"] },
  { id: 1071, nombre: "Cole Palmer", nacionalidad: "Inglaterra", posiciones: ["MCO", "ED", "MD"], clubes: ["Chelsea", "Manchester City"], titulos: ["Champions League", "Premier League"], alias: ["Cole Palmer"] },
  { id: 10710, nombre: "Harry Kane", nacionalidad: "Inglaterra", posiciones: ["DC"], clubes: ["Bayern Munich"], titulos: [], alias: ["Kane"] },

  { id: 1072, nombre: "Federico Valverde", nacionalidad: "Uruguay", posiciones: ["MC", "ED", "MD", "MCD"], clubes: ["Real Madrid"], titulos: ["Champions League", "LaLiga"], alias: ["Valverde", "Fede Valverde"] },
  { id: 1073, nombre: "Ronald Araújo", nacionalidad: "Uruguay", posiciones: ["DFC", "LD"], clubes: ["FC Barcelona"], titulos: ["LaLiga"], alias: ["Araujo", "Ronald Araujo"] },
  { id: 1074, nombre: "Darwin Núñez", nacionalidad: "Uruguay", posiciones: ["DC", "EI"], clubes: ["Liverpool", "Benfica"], titulos: [], alias: ["Darwin Nunez"] },
  { id: 1075, nombre: "Edinson Cavani", nacionalidad: "Uruguay", posiciones: ["DC"], clubes: ["Paris Saint-Germain", "Manchester United"], titulos: [], alias: ["Cavani"] },

  { id: 1076, nombre: "Virgil van Dijk", nacionalidad: "Países Bajos", posiciones: ["DFC"], clubes: ["Liverpool"], titulos: ["Champions League", "Premier League"], alias: ["Van Dijk"] },
  { id: 1077, nombre: "Matthijs de Ligt", nacionalidad: "Países Bajos", posiciones: ["DFC"], clubes: ["Bayern Munich", "Juventus", "Ajax", "Manchester United"], titulos: ["Bundesliga", "Serie A"], alias: ["De Ligt"] },
  { id: 1078, nombre: "Nathan Aké", nacionalidad: "Países Bajos", posiciones: ["DFC", "LI"], clubes: ["Manchester City", "Chelsea"], titulos: ["Champions League", "Premier League"], alias: ["Ake", "Nathan Ake"] },
  { id: 1079, nombre: "Frenkie de Jong", nacionalidad: "Países Bajos", posiciones: ["MC", "MCD"], clubes: ["FC Barcelona", "Ajax"], titulos: ["LaLiga"], alias: ["De Jong", "Frenkie"] },
  { id: 1080, nombre: "Tijjani Reijnders", nacionalidad: "Países Bajos", posiciones: ["MC", "MCO", "MCD"], clubes: ["AC Milan"], titulos: [], alias: ["Reijnders"] },
  { id: 1081, nombre: "Xavi Simons", nacionalidad: "Países Bajos", posiciones: ["MCO", "ED", "EI", "MI"], clubes: ["Paris Saint-Germain"], titulos: [], alias: ["Xavi Simons"] },
  { id: 1082, nombre: "Cody Gakpo", nacionalidad: "Países Bajos", posiciones: ["EI", "MI", "DC"], clubes: ["Liverpool"], titulos: [], alias: ["Gakpo"] },
 { id: 1083, nombre: "Denzel Dumfries", nacionalidad: "Países Bajos", posiciones: ["LD", "MD"], clubes: ["Inter de Milán"], titulos: ["Serie A"], alias: ["Dumfries"] },

  // Ampliación de plantilla por selecciones y clubes
  { id: 1084, nombre: " Thibaut Courtois", nacionalidad: "Bélgica", posiciones: ["POR"], clubes: ["Real Madrid", "Chelsea", "Atlético de Madrid"], titulos: ["Champions League", "LaLiga", "Premier League"], alias: ["Courtois"] },
  { id: 1085, nombre: "Kevin De Bruyne", nacionalidad: "Bélgica", posiciones: ["MCO", "MC"], clubes: ["Manchester City", "Chelsea"], titulos: ["Champions League", "Premier League"], alias: ["De Bruyne", "KDB"] },
  { id: 1086, nombre: "Romelu Lukaku", nacionalidad: "Bélgica", posiciones: ["DC"], clubes: ["Inter de Milán", "Chelsea", "Manchester United"], titulos: ["Serie A"], alias: ["Lukaku"] },
  { id: 1087, nombre: "Gianluigi Donnarumma", nacionalidad: "Italia", posiciones: ["POR"], clubes: ["Paris Saint-Germain", "AC Milan"], titulos: [], alias: ["Donnarumma"] },
  { id: 1088, nombre: "Nicolò Barella", nacionalidad: "Italia", posiciones: ["MC"], clubes: ["Inter de Milán"], titulos: ["Serie A"], alias: ["Barella"] },
  { id: 1089, nombre: "Federico Chiesa", nacionalidad: "Italia", posiciones: ["ED", "EI"], clubes: ["Juventus", "Liverpool", "Fiorentina"], titulos: ["Premier League"], alias: ["Chiesa"] },
  { id: 1090, nombre: "Marco Verratti", nacionalidad: "Italia", posiciones: ["MC", "MCD"], clubes: ["Paris Saint-Germain"], titulos: [], alias: ["Verratti"] },
  { id: 1091, nombre: "Marc-André ter Stegen", nacionalidad: "Alemania", posiciones: ["POR"], clubes: ["FC Barcelona"], titulos: ["Champions League", "LaLiga"], alias: ["Ter Stegen"] },
  { id: 1092, nombre: "İlkay Gündoğan", nacionalidad: "Alemania", posiciones: ["MC", "MCO", "MCD"], clubes: ["Manchester City", "FC Barcelona"], titulos: ["Champions League", "Premier League"], alias: ["Gundogan"] },
  { id: 1093, nombre: "Leroy Sané", nacionalidad: "Alemania", posiciones: ["ED", "EI", "MD", "MI"], clubes: ["Bayern Munich", "Manchester City"], titulos: ["Premier League", "Bundesliga"], alias: ["Sane", "Leroy Sane"] },
  { id: 1094, nombre: "Serge Gnabry", nacionalidad: "Alemania", posiciones: ["ED", "EI", "MD"], clubes: ["Bayern Munich", "Arsenal"], titulos: ["Champions League", "Bundesliga"], alias: ["Gnabry"] },
  { id: 1095, nombre: "Mats Hummels", nacionalidad: "Alemania", posiciones: ["DFC"], clubes: ["Bayern Munich"], titulos: ["Bundesliga"], alias: ["Hummels"] },
  { id: 1096, nombre: "David Raya", nacionalidad: "España", posiciones: ["POR"], clubes: ["Arsenal"], titulos: [], alias: ["David Raya"] },
  { id: 1097, nombre: "Gerard Piqué", nacionalidad: "España", posiciones: ["DFC"], clubes: ["FC Barcelona", "Manchester United"], titulos: ["Champions League", "LaLiga", "Premier League"], alias: ["Pique"] },
  { id: 1098, nombre: "Jordi Alba", nacionalidad: "España", posiciones: ["LI", "MI"], clubes: ["FC Barcelona"], titulos: ["Champions League", "LaLiga"], alias: ["Jordi Alba"] },
  { id: 1099, nombre: "Sergio Busquets", nacionalidad: "España", posiciones: ["MCD"], clubes: ["FC Barcelona"], titulos: ["Champions League", "LaLiga"], alias: ["Busquets"] },
  { id: 1100, nombre: "Andrés Iniesta", nacionalidad: "España", posiciones: ["MC", "MCO", "MI"], clubes: ["FC Barcelona"], titulos: ["Champions League", "LaLiga"], alias: ["Iniesta"] },
  { id: 1101, nombre: "Xavi Hernández", nacionalidad: "España", posiciones: ["MC"], clubes: ["FC Barcelona"], titulos: ["Champions League", "LaLiga"], alias: ["Xavi"] },
  { id: 1102, nombre: "Gavi", nacionalidad: "España", posiciones: ["MC", "MI"], clubes: ["FC Barcelona"], titulos: ["LaLiga"], alias: ["Gavi"] },
  { id: 1103, nombre: "Dani Olmo", nacionalidad: "España", posiciones: ["MCO", "EI", "ED"], clubes: ["FC Barcelona"], titulos: ["LaLiga"], alias: ["Dani Olmo"] },
  { id: 1104, nombre: "Ferran Torres", nacionalidad: "España", posiciones: ["DC", "ED", "EI"], clubes: ["FC Barcelona", "Manchester City"], titulos: ["LaLiga", "Premier League"], alias: ["Ferran Torres"] },
  { id: 1105, nombre: "Hugo Lloris", nacionalidad: "Francia", posiciones: ["POR"], clubes: [], titulos: [], alias: ["Lloris"] },
  { id: 1106, nombre: "Raphaël Varane", nacionalidad: "Francia", posiciones: ["DFC"], clubes: ["Real Madrid", "Manchester United"], titulos: ["Champions League", "LaLiga"], alias: ["Varane"] },
  { id: 1107, nombre: "Ibrahima Konaté", nacionalidad: "Francia", posiciones: ["DFC"], clubes: ["Liverpool"], titulos: ["Premier League"], alias: ["Konate"] },
  { id: 1108, nombre: "Dayot Upamecano", nacionalidad: "Francia", posiciones: ["DFC"], clubes: ["Bayern Munich"], titulos: ["Bundesliga"], alias: ["Upamecano"] },
  { id: 1109, nombre: "Ferland Mendy", nacionalidad: "Francia", posiciones: ["LI"], clubes: ["Real Madrid"], titulos: ["Champions League", "LaLiga"], alias: ["Ferland Mendy"] },
  { id: 1110, nombre: "Paul Pogba", nacionalidad: "Francia", posiciones: ["MC", "MCO"], clubes: ["Juventus", "Manchester United"], titulos: ["Serie A", "Europa League"], alias: ["Pogba"] },
  { id: 1111, nombre: "Kingsley Coman", nacionalidad: "Francia", posiciones: ["EI", "ED", "MI", "MD"], clubes: ["Bayern Munich", "Juventus", "Paris Saint-Germain"], titulos: ["Champions League", "Bundesliga", "Serie A"], alias: ["Coman"] },
  { id: 1112, nombre: "Olivier Giroud", nacionalidad: "Francia", posiciones: ["DC"], clubes: ["Arsenal", "Chelsea", "AC Milan"], titulos: ["Champions League", "Serie A", "Europa League"], alias: ["Giroud"] },
  { id: 1113, nombre: "Marcus Thuram", nacionalidad: "Francia", posiciones: ["DC", "EI"], clubes: ["Inter de Milán"], titulos: ["Serie A"], alias: ["Marcus Thuram"] },
  { id: 1114, nombre: "Thiago Silva", nacionalidad: "Brasil", posiciones: ["DFC"], clubes: ["Paris Saint-Germain", "Chelsea", "AC Milan"], titulos: ["Champions League", "Serie A"], alias: ["Thiago Silva"] },
  { id: 1115, nombre: "Gabriel Magalhães", nacionalidad: "Brasil", posiciones: ["DFC"], clubes: ["Arsenal"], titulos: [], alias: ["Gabriel Magalhaes"] },
  { id: 1116, nombre: "Bremer", nacionalidad: "Brasil", posiciones: ["DFC"], clubes: ["Juventus"], titulos: [], alias: ["Bremer"] },
  { id: 1117, nombre: "Alex Sandro", nacionalidad: "Brasil", posiciones: ["LI", "DFC"], clubes: ["Juventus", "FC Porto"], titulos: ["Serie A"], alias: ["Alex Sandro"] },
  { id: 1118, nombre: "Fabinho", nacionalidad: "Brasil", posiciones: ["MCD", "LD"], clubes: ["Liverpool", "AS Monaco", "Real Madrid"], titulos: ["Champions League", "Premier League"], alias: ["Fabinho"] },
  { id: 1119, nombre: "Bruno Guimarães", nacionalidad: "Brasil", posiciones: ["MC", "MCD"], clubes: [], titulos: [], alias: ["Bruno Guimaraes"] },
  { id: 1120, nombre: "Lucas Paquetá", nacionalidad: "Brasil", posiciones: ["MCO", "MC", "MI"], clubes: ["AC Milan", "Flamengo"], titulos: [], alias: ["Paqueta"] },
  { id: 1121, nombre: "Roberto Firmino", nacionalidad: "Brasil", posiciones: ["DC", "MCO"], clubes: ["Liverpool"], titulos: ["Champions League", "Premier League"], alias: ["Firmino"] },
  { id: 1122, nombre: "Lisandro Martínez", nacionalidad: "Argentina", posiciones: ["DFC", "LI"], clubes: ["Manchester United", "Ajax"], titulos: [], alias: ["Lisandro Martinez"] },
  { id: 1123, nombre: "Marcos Acuña", nacionalidad: "Argentina", posiciones: ["LI", "MI"], clubes: ["Sporting CP", "River Plate"], titulos: [], alias: ["Acuna"] },
  { id: 1124, nombre: "Leandro Paredes", nacionalidad: "Argentina", posiciones: ["MCD", "MC"], clubes: ["Paris Saint-Germain", "Juventus"], titulos: [], alias: ["Paredes"] },
  { id: 1125, nombre: "Giovani Lo Celso", nacionalidad: "Argentina", posiciones: ["MC", "MCO"], clubes: ["Paris Saint-Germain"], titulos: [], alias: ["Lo Celso"] },
  { id: 1126, nombre: "Alejandro Garnacho", nacionalidad: "Argentina", posiciones: ["EI", "ED", "MI"], clubes: ["Manchester United"], titulos: [], alias: ["Garnacho"] },
  { id: 1127, nombre: "Gerónimo Rulli", nacionalidad: "Argentina", posiciones: ["POR"], clubes: ["Ajax", "Real Sociedad"], titulos: ["Europa League"], alias: ["Rulli"] },
  { id: 1128, nombre: "José María Giménez", nacionalidad: "Uruguay", posiciones: ["DFC"], clubes: ["Atlético de Madrid"], titulos: ["LaLiga", "Europa League"], alias: ["Gimenez", "Josema Gimenez"] },
  { id: 1129, nombre: "Diego Godín", nacionalidad: "Uruguay", posiciones: ["DFC"], clubes: ["Atlético de Madrid", "Inter de Milán"], titulos: ["LaLiga", "Europa League"], alias: ["Godin"] },
  { id: 1130, nombre: "Manuel Ugarte", nacionalidad: "Uruguay", posiciones: ["MCD", "MC"], clubes: ["Paris Saint-Germain", "Manchester United", "Sporting CP"], titulos: [], alias: ["Ugarte"] },
  { id: 1131, nombre: "Rodrigo Bentancur", nacionalidad: "Uruguay", posiciones: ["MC", "MCD"], clubes: ["Juventus"], titulos: ["Serie A"], alias: ["Bentancur"] },
  { id: 1132, nombre: "Giorgian de Arrascaeta", nacionalidad: "Uruguay", posiciones: ["MCO", "MI"], clubes: ["Flamengo"], titulos: ["Copa Libertadores"], alias: ["De Arrascaeta"] },
  { id: 1133, nombre: "Sergio Rochet", nacionalidad: "Uruguay", posiciones: ["POR"], clubes: [], titulos: [], alias: ["Rochet"] },
  { id: 1134, nombre: "Bart Verbruggen", nacionalidad: "Países Bajos", posiciones: ["POR"], clubes: [], titulos: [], alias: ["Verbruggen"] },
  { id: 1135, nombre: "Jeremie Frimpong", nacionalidad: "Países Bajos", posiciones: ["LD", "MD", "ED"], clubes: [], titulos: ["Bundesliga"], alias: ["Frimpong"] },
  { id: 1136, nombre: "Memphis Depay", nacionalidad: "Países Bajos", posiciones: ["DC", "EI", "MCO"], clubes: ["FC Barcelona", "Atlético de Madrid", "Manchester United"], titulos: ["LaLiga"], alias: ["Memphis", "Depay"] },
  { id: 1137, nombre: "Arjen Robben", nacionalidad: "Países Bajos", posiciones: ["ED", "MD"], clubes: ["Bayern Munich", "Real Madrid", "Chelsea"], titulos: ["Champions League", "LaLiga", "Bundesliga", "Premier League"], alias: ["Robben"] },
  { id: 1138, nombre: "Wesley Sneijder", nacionalidad: "Países Bajos", posiciones: ["MCO", "MC"], clubes: ["Inter de Milán", "Real Madrid", "Ajax"], titulos: ["Champions League", "LaLiga", "Serie A"], alias: ["Sneijder"] },
  { id: 1139, nombre: "Rui Patrício", nacionalidad: "Portugal", posiciones: ["POR"], clubes: ["Sporting CP"], titulos: [], alias: ["Rui Patricio"] },
  { id: 1140, nombre: "Diogo Jota", nacionalidad: "Portugal", posiciones: ["EI", "DC", "ED"], clubes: ["Liverpool", "FC Porto"], titulos: ["Premier League"], alias: ["Diogo Jota"] },
  { id: 1141, nombre: "João Félix", nacionalidad: "Portugal", posiciones: ["MCO", "DC", "EI"], clubes: ["Atlético de Madrid", "FC Barcelona", "Chelsea", "Benfica", "AC Milan"], titulos: ["LaLiga"], alias: ["Joao Felix"] },
  { id: 1142, nombre: "Wayne Rooney", nacionalidad: "Inglaterra", posiciones: ["DC", "MCO"], clubes: ["Manchester United"], titulos: ["Champions League", "Premier League", "Europa League"], alias: ["Rooney"] },
  { id: 1143, nombre: "Marcus Rashford", nacionalidad: "Inglaterra", posiciones: ["EI", "DC", "MI"], clubes: ["Manchester United"], titulos: ["Europa League"], alias: ["Rashford"] },
  { id: 1144, nombre: "Raheem Sterling", nacionalidad: "Inglaterra", posiciones: ["EI", "ED", "MI", "MD"], clubes: ["Manchester City", "Liverpool", "Chelsea", "Arsenal"], titulos: ["Premier League"], alias: ["Sterling"] },
  { id: 1145, nombre: "Harry Maguire", nacionalidad: "Inglaterra", posiciones: ["DFC"], clubes: ["Manchester United"], titulos: [], alias: ["Maguire"] },
  { id: 1146, nombre: "Luke Shaw", nacionalidad: "Inglaterra", posiciones: ["LI"], clubes: ["Manchester United"], titulos: ["Europa League"], alias: ["Luke Shaw"] },
  { id: 1147, nombre: "Jhon Córdoba", nacionalidad: "Colombia", posiciones: ["DC"], clubes: [], titulos: [], alias: ["Jhon Cordoba"] },
  { id: 1148, nombre: "Carlos Bacca", nacionalidad: "Colombia", posiciones: ["DC"], clubes: ["AC Milan"], titulos: ["Europa League"], alias: ["Bacca"] },
  { id: 1149, nombre: "Mateus Uribe", nacionalidad: "Colombia", posiciones: ["MC", "MCD"], clubes: ["FC Porto"], titulos: [], alias: ["Mateus Uribe"] },
  { id: 1150, nombre: "Wilmar Barrios", nacionalidad: "Colombia", posiciones: ["MCD"], clubes: [], titulos: [], alias: ["Wilmar Barrios"] }
];
function clubItem(nombre) {
  return { tipo: "club", valor: nombre, img: obtenerUrlEscudo(nombre) };
}
function paisItem(nombre) {
  return { tipo: "pais", valor: nombre, img: BANDERAS[nombre] };
}
function tituloItem(valor, texto, icono = "🏆") {
  return { tipo: "titulo", valor, icono, texto };
}

const POOL_TABLEROS = {
  canterano: [
    {
      columnas: [clubItem("Real Madrid"), clubItem("FC Barcelona"), clubItem("Manchester City")],
      filas: [paisItem("Brasil"), paisItem("Argentina"), tituloItem("Champions League", "CHAMPIONS LEAGUE WINNER", "🏆")]
    },
    {
      columnas: [clubItem("Real Madrid"), clubItem("FC Barcelona"), clubItem("Manchester City")],
      filas: [paisItem("Brasil"), tituloItem("LaLiga", "LALIGA WINNER", "🏆"), tituloItem("Premier League", "PREMIER LEAGUE WINNER", "🏆")]
    }
  ],
  titular: [
    {
      columnas: [clubItem("Real Madrid"), clubItem("Bayern Munich"), clubItem("FC Porto")],
      filas: [paisItem("Colombia"), paisItem("Brasil"), tituloItem("Europa League", "EUROPA LEAGUE WINNER", "🏆")]
    },
    {
      columnas: [clubItem("Real Madrid"), clubItem("Bayern Munich"), clubItem("FC Barcelona")],
      filas: [paisItem("Brasil"), tituloItem("Bundesliga", "BUNDESLIGA WINNER", "🏆"), tituloItem("Champions League", "CHAMPIONS LEAGUE WINNER", "🏆")]
    }
  ],
  balon_de_oro: [
    {
      columnas: [clubItem("Paris Saint-Germain"), clubItem("Atlético de Madrid"), clubItem("Liverpool")],
      filas: [paisItem("Argentina"), paisItem("Colombia"), tituloItem("Copa Libertadores", "LIBERTADORES WINNER", "🏆")]
    },
    {
      columnas: [clubItem("Real Madrid"), clubItem("Juventus"), clubItem("Inter de Milán")],
      filas: [paisItem("Brasil"), paisItem("Argentina"), tituloItem("Serie A", "SERIE A WINNER", "🏆")]
    }
  ]
};

const POOL_TRAYECTORIA = {
  canterano: [
    { jugador_id: 17, clubes: ["Paris Saint-Germain", "FC Barcelona", "AC Milan", "Flamengo"] },
    { jugador_id: 3, clubes: ["Santos", "FC Barcelona", "Paris Saint-Germain", "Al-Hilal"] },
    { jugador_id: 2, clubes: ["Sporting CP", "Manchester United", "Real Madrid", "Juventus"] }
  ],
  titular: [
    { jugador_id: 4, clubes: ["FC Porto", "AS Monaco", "Real Madrid", "Bayern Munich"] },
    { jugador_id: 5, clubes: ["River Plate", "FC Porto", "Atlético de Madrid", "AS Monaco"] },
    { jugador_id: 9, clubes: ["Ajax", "Liverpool", "FC Barcelona", "Atlético de Madrid"] }
  ],
  balon_de_oro: [
    { jugador_id: 38, clubes: ["Real Madrid", "Liverpool", "Bayern Munich", "Real Sociedad"] },
    { jugador_id: 8, clubes: ["Benfica", "Real Madrid", "Manchester United", "Paris Saint-Germain"] },
    { jugador_id: 7, clubes: ["Fiorentina", "Chelsea", "Juventus", "Inter de Milán"] }
  ]
};

const FACTOS_JUGADORES = [
  { nombre: "Cristiano Ronaldo", goles: 915, titulos: 35, ucl_goles: 140 },
  { nombre: "Lionel Messi", goles: 850, titulos: 46, ucl_goles: 129 },
  { nombre: "Robert Lewandowski", goles: 685, titulos: 29, ucl_goles: 101 },
  { nombre: "Luis Suárez", goles: 583, titulos: 24, ucl_goles: 27 },
  { nombre: "Karim Benzema", goles: 485, titulos: 34, ucl_goles: 90 },
  { nombre: "Neymar Jr", goles: 440, titulos: 28, ucl_goles: 43 },
  { nombre: "Zlatan Ibrahimović", goles: 561, titulos: 32, ucl_goles: 48 },
  { nombre: "Sergio Agüero", goles: 426, titulos: 21, ucl_goles: 41 },
  { nombre: "Radamel Falcao", goles: 346, titulos: 12, ucl_goles: 14 },
  { nombre: "Kylian Mbappé", goles: 355, titulos: 19, ucl_goles: 50 },
  { nombre: "Erling Haaland", goles: 275, titulos: 9, ucl_goles: 46 },
  { nombre: "Mohamed Salah", goles: 370, titulos: 11, ucl_goles: 49 },
  { nombre: "Thomas Müller", goles: 295, titulos: 33, ucl_goles: 55 },
  { nombre: "Antoine Griezmann", goles: 330, titulos: 6, ucl_goles: 39 },
  { nombre: "Harry Kane", goles: 430, titulos: 0, ucl_goles: 34 },
  { nombre: "Vinícius Júnior", goles: 125, titulos: 14, ucl_goles: 26 },
  { nombre: "Toni Kroos", goles: 85, titulos: 34, ucl_goles: 27 },
  { nombre: "Luka Modrić", goles: 110, titulos: 33, ucl_goles: 15 },
  { nombre: "Ángel Di María", goles: 215, titulos: 35, ucl_goles: 24 },
  { nombre: "James Rodríguez", goles: 165, titulos: 25, ucl_goles: 5 }
];

const CATEGORIAS_FACTOS = [
  { clave: "goles", etiqueta: "Goles oficiales en carrera" },
  { clave: "titulos", etiqueta: "Títulos oficiales ganados" },
  { clave: "ucl_goles", etiqueta: "Goles en UEFA Champions League" }
];

const FORMACIONES_F11 = [
  {
    nombre: "4-3-3 Ofensivo",
    slots: [
      { id: 0, pos: "POR", x: 50, y: 88 },
      { id: 1, pos: "LD",  x: 84, y: 71 },
      { id: 2, pos: "DFC", x: 63, y: 74 },
      { id: 3, pos: "DFC", x: 37, y: 74 },
      { id: 4, pos: "LI",  x: 16, y: 71 },
      { id: 5, pos: "MCD", x: 50, y: 54 },
      { id: 6, pos: "MC",  x: 70, y: 43 },
      { id: 7, pos: "MC",  x: 30, y: 43 },
      { id: 8, pos: "ED",  x: 82, y: 22 },
      { id: 9, pos: "DC",  x: 50, y: 15 },
      { id: 10,pos: "EI",  x: 18, y: 22 }
    ]
  },
  {
    nombre: "3-4-1-2",
    slots: [
      { id: 0, pos: "POR", x: 50, y: 88 },
      { id: 1, pos: "DFC", x: 74, y: 72 },
      { id: 2, pos: "DFC", x: 50, y: 74 },
      { id: 3, pos: "DFC", x: 26, y: 72 },
      { id: 4, pos: "MCD", x: 64, y: 54 },
      { id: 5, pos: "MCD", x: 36, y: 54 },
      { id: 6, pos: "MD",  x: 85, y: 42 },
      { id: 7, pos: "MI",  x: 15, y: 42 },
      { id: 8, pos: "MCO", x: 50, y: 35 },
      { id: 9, pos: "DC",  x: 66, y: 17 },
      { id: 10,pos: "DC",  x: 34, y: 17 }
    ]
  },
  {
    nombre: "4-2-3-1",
    slots: [
      { id: 0, pos: "POR", x: 50, y: 88 },
      { id: 1, pos: "LD",  x: 84, y: 71 },
      { id: 2, pos: "DFC", x: 63, y: 74 },
      { id: 3, pos: "DFC", x: 37, y: 74 },
      { id: 4, pos: "LI",  x: 16, y: 71 },
      { id: 5, pos: "MCD", x: 65, y: 54 },
      { id: 6, pos: "MCD", x: 35, y: 54 },
      { id: 7, pos: "ED",  x: 81, y: 33 },
      { id: 8, pos: "MCO", x: 50, y: 35 },
      { id: 9, pos: "EI",  x: 19, y: 33 },
      { id: 10,pos: "DC",  x: 50, y: 15 }
    ]
  },
  {
    nombre: "4-4-2 Clásico",
    slots: [
      { id: 0, pos: "POR", x: 50, y: 88 },
      { id: 1, pos: "LD",  x: 84, y: 71 },
      { id: 2, pos: "DFC", x: 63, y: 74 },
      { id: 3, pos: "DFC", x: 37, y: 74 },
      { id: 4, pos: "LI",  x: 16, y: 71 },
      { id: 5, pos: "MD",  x: 83, y: 44 },
      { id: 6, pos: "MC",  x: 63, y: 47 },
      { id: 7, pos: "MC",  x: 37, y: 47 },
      { id: 8, pos: "MI",  x: 17, y: 44 },
      { id: 9, pos: "DC",  x: 64, y: 18 },
      { id: 10,pos: "DC",  x: 36, y: 18 }
    ]
  }
];

const PAISES_F11 = ["Portugal", "Argentina", "Brasil", "Francia", "Colombia", "España", "Alemania", "Inglaterra", "Uruguay", "Países Bajos"];

// ==========================================
// FUNCIONES DE LÓGICA LOCAL (SIN SERVIDOR)
// ==========================================

function obtenerIndiceDia() {
  return Math.floor(Date.now() / 86400000);
}

function normalizarTexto(str) {
  return (str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function apiBuscarJugadores(q) {
  const query = normalizarTexto(q);
  if (query.length < 2) return [];
  const empiezan = [];
  const contienen = [];
  for (const j of JUGADORES_DB) {
    const nombreN = normalizarTexto(j.nombre);
    const aliasN = (j.alias || []).map(normalizarTexto);
    const item = { id: j.id, nombre: j.nombre, pais: j.nacionalidad, posiciones: j.posiciones || [] };
    if (nombreN.startsWith(query) || aliasN.some(a => a.startsWith(query))) {
      empiezan.push(item);
    } else if (nombreN.includes(query) || aliasN.some(a => a.includes(query))) {
      contienen.push(item);
    }
  }
  return [...empiezan, ...contienen].slice(0, 8);
}

function cumpleCondicion(jugador, tipo, valor) {
  if (tipo === "club") return jugador.clubes.includes(valor);
  if (tipo === "pais") return jugador.nacionalidad.toLowerCase() === valor.toLowerCase();
  if (tipo === "titulo") return jugador.titulos.includes(valor);
  return false;
}

function apiObtenerTableroGrid(dificultad) {
  const opciones = POOL_TABLEROS[dificultad] || POOL_TABLEROS.canterano;
  return opciones[obtenerIndiceDia() % opciones.length];
}

function apiEvaluarJugadorGrid(dificultad, jugadorId, usadosIds) {
  const tablero = apiObtenerTableroGrid(dificultad);
  const jugador = JUGADORES_DB.find(j => j.id === jugadorId);
  if (!jugador) return { valido: false, celdas: [] };

  const usadosSet = new Set([...usadosIds, jugadorId]);
  const celdasValidas = [];

  tablero.filas.forEach((f, fIdx) => {
    tablero.columnas.forEach((c, cIdx) => {
      if (cumpleCondicion(jugador, f.tipo, f.valor) && cumpleCondicion(jugador, c.tipo, c.valor)) {
        const otrosDisponibles = JUGADORES_DB.filter(otro =>
          !usadosSet.has(otro.id) &&
          cumpleCondicion(otro, f.tipo, f.valor) &&
          cumpleCondicion(otro, c.tipo, c.valor)
        ).length;
        celdasValidas.push({ fila: fIdx, col: cIdx, otros_disponibles: otrosDisponibles });
      }
    });
  });

  return {
    valido: celdasValidas.length > 0,
    nombre: jugador.nombre,
    foto: celdasValidas.length > 0 ? obtenerUrlFoto(jugador.nombre) : "",
    celdas: celdasValidas
  };
}

function apiObtenerSolucionesGrid(dificultad, usadosIds) {
  const tablero = apiObtenerTableroGrid(dificultad);
  const usadosSet = new Set(usadosIds);
  const soluciones = {};

  tablero.filas.forEach((f, fIdx) => {
    tablero.columnas.forEach((c, cIdx) => {
      const nuevos = JUGADORES_DB.filter(j =>
        !usadosSet.has(j.id) && cumpleCondicion(j, f.tipo, f.valor) && cumpleCondicion(j, c.tipo, c.valor)
      );
      let elegido = nuevos[0];
      if (elegido) {
        usadosSet.add(elegido.id);
      } else {
        elegido = JUGADORES_DB.find(j => cumpleCondicion(j, f.tipo, f.valor) && cumpleCondicion(j, c.tipo, c.valor));
      }
      soluciones[`${fIdx}-${cIdx}`] = elegido
        ? { nombre: elegido.nombre, foto: obtenerUrlFoto(elegido.nombre) }
        : { nombre: "Sin datos", foto: "" };
    });
  });
  return soluciones;
}

function apiObtenerRetoTrayectoria(dificultad) {
  const opciones = POOL_TRAYECTORIA[dificultad] || POOL_TRAYECTORIA.canterano;
  const reto = opciones[obtenerIndiceDia() % opciones.length];
  const jugador = JUGADORES_DB.find(j => j.id === reto.jugador_id) || JUGADORES_DB[0];
  return {
    jugador_id: jugador.id,
    nombre: jugador.nombre,
    foto: obtenerUrlFoto(jugador.nombre),
    clubes: reto.clubes
  };
}

function apiObtenerDuelosFactos() {
  const dia = obtenerIndiceDia();
  const pool = [...FACTOS_JUGADORES];
  // Barajado determinístico por día
  let seed = dia + 1337;
  for (let i = pool.length - 1; i > 0; i--) {
    seed = (seed * 9301 + 49297) % 233280;
    const j = Math.floor((seed / 233280) * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const duelos = [];
  let idx = 0;
  for (let ronda = 0; ronda < 5; ronda++) {
    const cat = CATEGORIAS_FACTOS[(ronda + dia) % CATEGORIAS_FACTOS.length];
    const clave = cat.clave;
    const j1 = pool[idx % pool.length];
    let j2 = pool[(idx + 1) % pool.length];
    idx += 2;
    if (j1[clave] === j2[clave]) {
      j2 = pool[(idx + 2) % pool.length];
      idx += 1;
    }
    duelos.push({
      ronda: ronda + 1,
      categoria: cat.etiqueta,
      izq: { nombre: j1.nombre, valor: j1[clave], foto: obtenerUrlFoto(j1.nombre) },
      der: { nombre: j2.nombre, valor: j2[clave], foto: obtenerUrlFoto(j2.nombre) }
    });
  }
  return duelos;
}

function apiObtenerFormacionF11() {
  const f = FORMACIONES_F11[obtenerIndiceDia() % FORMACIONES_F11.length];
  return { formacion: f.nombre, slots: f.slots };
}

function apiSiguientePaisF11(posicionesLibres, usadosIds, evitarPais) {
  if (!posicionesLibres || posicionesLibres.length === 0) {
    return { pais: "Brasil", bandera: BANDERAS["Brasil"] };
  }
  const usadosSet = new Set(usadosIds);
  let paisesValidos = PAISES_F11.filter(p =>
    JUGADORES_DB.some(j =>
      j.nacionalidad === p &&
      !usadosSet.has(j.id) &&
      (j.posiciones || []).some(pos => posicionesLibres.includes(pos))
    )
  );
  if (paisesValidos.length === 0) paisesValidos = [...PAISES_F11];

  const sinRepetir = paisesValidos.filter(p => p.toLowerCase() !== (evitarPais || "").toLowerCase());
  const pool = sinRepetir.length > 0 ? sinRepetir : paisesValidos;
  const elegido = pool[Math.floor(Math.random() * pool.length)];
  return { pais: elegido, bandera: BANDERAS[elegido] };
}

function apiEvaluarJugadorF11(jugadorId, paisTurno) {
  const formacion = apiObtenerFormacionF11();
  const jugador = JUGADORES_DB.find(j => j.id === jugadorId);
  if (!jugador) return { valido: false, motivo: "Jugador no encontrado", slots_validos: [] };

  if (jugador.nacionalidad.toLowerCase() !== paisTurno.trim().toLowerCase()) {
    return {
      valido: false,
      motivo: `${jugador.nombre} es de ${jugador.nacionalidad}, no de ${paisTurno}.`,
      slots_validos: []
    };
  }

  const slotsValidos = formacion.slots
    .filter(s => (jugador.posiciones || []).includes(s.pos))
    .map(s => s.id);

  return {
    valido: slotsValidos.length > 0,
    motivo: slotsValidos.length > 0 ? "" : `${jugador.nombre} (${(jugador.posiciones || []).join("/")}) no encaja en ningún puesto libre.`,
    nombre: jugador.nombre,
    pais: jugador.nacionalidad,
    posiciones: jugador.posiciones || [],
    foto: obtenerUrlFoto(jugador.nombre),
    slots_validos: slotsValidos
  };
}

function apiObtenerSolucionesF11(usadosIds) {
  const formacion = apiObtenerFormacionF11();
  const usadosSet = new Set(usadosIds);
  const soluciones = {};

  formacion.slots.forEach(s => {
    let candidatos = JUGADORES_DB.filter(j => !usadosSet.has(j.id) && (j.posiciones || []).includes(s.pos));
    if (candidatos.length === 0) {
      candidatos = JUGADORES_DB.filter(j => (j.posiciones || []).includes(s.pos));
    }
    if (candidatos.length > 0) {
      const elegido = candidatos[0];
      usadosSet.add(elegido.id);
      soluciones[String(s.id)] = {
        nombre: elegido.nombre,
        pais: elegido.nacionalidad,
        bandera: BANDERAS[elegido.nacionalidad] || "",
        foto: obtenerUrlFoto(elegido.nombre)
      };
    } else {
      soluciones[String(s.id)] = { nombre: "Sin datos", pais: "", bandera: "", foto: "" };
    }
  });
  return soluciones;
}

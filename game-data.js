// ==========================================
// FUTHUB — BASE DE DATOS Y MOTOR ESTÁTICO (2026)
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
  "Suecia": "https://flagcdn.com/w80/se.png",
  "Bélgica": "https://flagcdn.com/w80/be.png",
  "Italia": "https://flagcdn.com/w80/it.png",
  "Chile": "https://flagcdn.com/w80/cl.png",
  "Ghana": "https://flagcdn.com/w80/gh.png",
  "Escocia": "https://flagcdn.com/w80/gb-sct.png",
  "Senegal": "https://flagcdn.com/w80/sn.png",
  "Marruecos": "https://flagcdn.com/w80/ma.png",
  "Japón": "https://flagcdn.com/w80/jp.png",
  "Corea del Sur": "https://flagcdn.com/w80/kr.png",
  "Nigeria": "https://flagcdn.com/w80/ng.png",
  "Suiza": "https://flagcdn.com/w80/ch.png",
  "Dinamarca": "https://flagcdn.com/w80/dk.png",
  "Ecuador": "https://flagcdn.com/w80/ec.png"
};

const ESCUDOS_CLUBES = {
  // Europa
  "Real Madrid": "https://a.espncdn.com/i/teamlogos/soccer/500/86.png",
  "FC Barcelona": "https://a.espncdn.com/i/teamlogos/soccer/500/83.png",
  "Manchester City": "https://a.espncdn.com/i/teamlogos/soccer/500/382.png",
  "Bayern Munich": "https://a.espncdn.com/i/teamlogos/soccer/500/132.png",
  "FC Porto": "https://a.espncdn.com/i/teamlogos/soccer/500/437.png",
  "Paris Saint-Germain": "https://a.espncdn.com/i/teamlogos/soccer/500/160.png",
  "Liverpool": "https://a.espncdn.com/i/teamlogos/soccer/500/364.png",
  "Atlético de Madrid": "https://a.espncdn.com/i/teamlogos/soccer/500/1068.png",
  "Juventus": "https://a.espncdn.com/i/teamlogos/soccer/500/111.png",
  "Inter de Milán": "https://a.espncdn.com/i/teamlogos/soccer/500/110.png",
  "Manchester United": "https://a.espncdn.com/i/teamlogos/soccer/500/360.png",
  "Chelsea": "https://a.espncdn.com/i/teamlogos/soccer/500/363.png",
  "Arsenal": "https://a.espncdn.com/i/teamlogos/soccer/500/359.png",
  "AC Milan": "https://a.espncdn.com/i/teamlogos/soccer/500/103.png",
  "Napoli": "https://a.espncdn.com/i/teamlogos/soccer/500/114.png",
  "Bayer Leverkusen": "https://a.espncdn.com/i/teamlogos/soccer/500/131.png",
  "Borussia Dortmund": "https://a.espncdn.com/i/teamlogos/soccer/500/124.png",
  "Sporting CP": "https://a.espncdn.com/i/teamlogos/soccer/500/2250.png",
  "Benfica": "https://a.espncdn.com/i/teamlogos/soccer/500/1929.png",
  "Ajax": "https://a.espncdn.com/i/teamlogos/soccer/500/139.png",
  "AS Monaco": "https://a.espncdn.com/i/teamlogos/soccer/500/174.png",

  // América (Sudamérica, Norteamérica y MLS)
  "River Plate": "https://a.espncdn.com/i/teamlogos/soccer/500/16.png",
  "Boca Juniors": "https://a.espncdn.com/i/teamlogos/soccer/500/5.png",
  "Racing Club": "https://a.espncdn.com/i/teamlogos/soccer/500/15.png",
  "Independiente": "https://a.espncdn.com/i/teamlogos/soccer/500/11.png",
  "Flamengo": "https://a.espncdn.com/i/teamlogos/soccer/500/819.png",
  "Santos": "https://a.espncdn.com/i/teamlogos/soccer/500/2674.png",
  "Palmeiras": "https://a.espncdn.com/i/teamlogos/soccer/500/2029.png",
  "São Paulo": "https://a.espncdn.com/i/teamlogos/soccer/500/2026.png",
  "Corinthians": "https://a.espncdn.com/i/teamlogos/soccer/500/874.png",
  "Fluminense": "https://a.espncdn.com/i/teamlogos/soccer/500/3445.png",
  "Grêmio": "https://a.espncdn.com/i/teamlogos/soccer/500/6273.png",
  "Junior de Barranquilla": "https://a.espncdn.com/i/teamlogos/soccer/500/5277.png",
  "Atlético Nacional": "https://a.espncdn.com/i/teamlogos/soccer/500/5272.png",
  "Millonarios": "https://a.espncdn.com/i/teamlogos/soccer/500/5273.png",
  "Inter Miami": "https://a.espncdn.com/i/teamlogos/soccer/500/20232.png",

  // Otros
  "Al-Hilal": "https://a.espncdn.com/i/teamlogos/soccer/500/929.png",
  "Al-Nassr": "https://a.espncdn.com/i/teamlogos/soccer/500/817.png"
};

const FOTOS_JUGADORES = {};

function obtenerUrlFoto(nombre) {
  return FOTOS_JUGADORES[(nombre || "").trim()] || "";
}

function obtenerUrlEscudo(club) {
  if (ESCUDOS_CLUBES[club]) return ESCUDOS_CLUBES[club];
  const ini = club.split(" ").map(p => p[0]).slice(0, 2).join("").toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#1e293b" stroke="#10b981" stroke-width="3"/><text x="32" y="38" font-family="sans-serif" font-size="18" font-weight="bold" fill="#f8fafc" text-anchor="middle">${ini}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

const JUGADORES_DB = [
  // Estrellas principales
  { id: 1, nombre: "Lionel Messi", nacionalidad: "Argentina", posiciones: ["ED", "MCO", "DC"], clubes: ["FC Barcelona", "Paris Saint-Germain", "Inter Miami"], titulos: ["Champions League", "LaLiga"], alias: ["Messi", "Leo Messi"] },
  { id: 2, nombre: "Cristiano Ronaldo", nacionalidad: "Portugal", posiciones: ["DC", "EI"], clubes: ["Real Madrid", "Manchester United", "Juventus", "Sporting CP", "Al-Nassr"], titulos: ["Champions League", "LaLiga", "Premier League", "Serie A"], alias: ["CR7", "Cristiano"] },
  { id: 3, nombre: "Neymar Jr", nacionalidad: "Brasil", posiciones: ["EI", "MI", "MCO"], clubes: ["FC Barcelona", "Paris Saint-Germain", "Santos", "Al-Hilal"], titulos: ["Champions League", "LaLiga", "Copa Libertadores"], alias: ["Neymar"] },
  { id: 4, nombre: "James Rodríguez", nacionalidad: "Colombia", posiciones: ["MCO", "ED", "MD", "MC"], clubes: ["Real Madrid", "Bayern Munich", "FC Porto", "AS Monaco", "São Paulo"], titulos: ["Champions League", "LaLiga", "Bundesliga", "Europa League"], alias: ["James"] },
  { id: 5, nombre: "Radamel Falcao", nacionalidad: "Colombia", posiciones: ["DC"], clubes: ["Atlético de Madrid", "FC Porto", "AS Monaco", "Manchester United", "Chelsea", "River Plate", "Millonarios"], titulos: ["Europa League"], alias: ["Falcao", "El Tigre"] },
  { id: 6, nombre: "Luis Díaz", nacionalidad: "Colombia", posiciones: ["EI", "MI", "ED"], clubes: ["Bayern Munich", "Liverpool", "FC Porto", "Junior de Barranquilla"], titulos: ["Premier League", "Bundesliga"], alias: ["Lucho Diaz", "Luis Diaz"] },
  { id: 7, nombre: "Juan Cuadrado", nacionalidad: "Colombia", posiciones: ["LD", "MD", "ED"], clubes: ["Juventus", "Inter de Milán", "Chelsea", "Fiorentina", "Atalanta"], titulos: ["Serie A", "Premier League"], alias: ["Cuadrado"] },
  { id: 8, nombre: "Ángel Di María", nacionalidad: "Argentina", posiciones: ["ED", "MD", "EI", "MCO"], clubes: ["Real Madrid", "Paris Saint-Germain", "Manchester United", "Juventus", "Benfica"], titulos: ["Champions League", "LaLiga"], alias: ["Di Maria", "Fideo"] },
  { id: 9, nombre: "Luis Suárez", nacionalidad: "Uruguay", posiciones: ["DC"], clubes: ["FC Barcelona", "Atlético de Madrid", "Liverpool", "Ajax", "Grêmio", "Inter Miami"], titulos: ["Champions League", "LaLiga"], alias: ["Luis Suarez"] },
  { id: 10, nombre: "Karim Benzema", nacionalidad: "Francia", posiciones: ["DC"], clubes: ["Real Madrid"], titulos: ["Champions League", "LaLiga"], alias: ["Benzema"] },
  { id: 11, nombre: "Robert Lewandowski", nacionalidad: "Polonia", posiciones: ["DC"], clubes: ["FC Barcelona", "Bayern Munich", "Borussia Dortmund"], titulos: ["Champions League", "LaLiga", "Bundesliga"], alias: ["Lewandowski"] },
  { id: 12, nombre: "Kylian Mbappé", nacionalidad: "Francia", posiciones: ["DC", "EI", "MI"], clubes: ["Real Madrid", "Paris Saint-Germain", "AS Monaco"], titulos: ["Champions League", "LaLiga"], alias: ["Mbappe"] },
  { id: 13, nombre: "Erling Haaland", nacionalidad: "Noruega", posiciones: ["DC"], clubes: ["Manchester City", "Borussia Dortmund"], titulos: ["Champions League", "Premier League"], alias: ["Haaland"] },
  { id: 14, nombre: "Vinícius Júnior", nacionalidad: "Brasil", posiciones: ["EI", "MI"], clubes: ["Real Madrid", "Flamengo"], titulos: ["Champions League", "LaLiga"], alias: ["Vinicius", "Vini Jr"] },
  { id: 15, nombre: "Toni Kroos", nacionalidad: "Alemania", posiciones: ["MC", "MCD"], clubes: ["Real Madrid", "Bayern Munich"], titulos: ["Champions League", "LaLiga", "Bundesliga"], alias: ["Kroos"] },
  { id: 16, nombre: "Luka Modrić", nacionalidad: "Croacia", posiciones: ["MC", "MCO"], clubes: ["Real Madrid", "AC Milan"], titulos: ["Champions League", "LaLiga"], alias: ["Modric"] },
  { id: 17, nombre: "Ronaldinho", nacionalidad: "Brasil", posiciones: ["EI", "MI", "MCO"], clubes: ["FC Barcelona", "Paris Saint-Germain", "AC Milan", "Flamengo", "Grêmio"], titulos: ["Champions League", "LaLiga", "Serie A", "Copa Libertadores"], alias: ["Ronaldinho Gaucho"] },
  { id: 18, nombre: "Sergio Agüero", nacionalidad: "Argentina", posiciones: ["DC"], clubes: ["Manchester City", "Atlético de Madrid", "FC Barcelona", "Independiente"], titulos: ["Premier League", "Europa League"], alias: ["Kun Aguero", "Aguero"] },
  { id: 19, nombre: "Philippe Coutinho", nacionalidad: "Brasil", posiciones: ["MCO", "EI", "MC"], clubes: ["FC Barcelona", "Liverpool", "Bayern Munich", "Inter de Milán"], titulos: ["Champions League", "LaLiga", "Bundesliga"], alias: ["Coutinho"] },
  { id: 20, nombre: "Gabriel Jesus", nacionalidad: "Brasil", posiciones: ["DC", "ED"], clubes: ["Manchester City", "Arsenal", "Palmeiras"], titulos: ["Premier League", "Copa Libertadores"], alias: ["Gabriel Jesus"] },
  { id: 21, nombre: "Danilo", nacionalidad: "Brasil", posiciones: ["LD", "DFC", "LI"], clubes: ["Real Madrid", "Manchester City", "Juventus", "FC Porto", "Santos", "Flamengo"], titulos: ["Champions League", "LaLiga", "Premier League", "Serie A", "Copa Libertadores"], alias: ["Danilo"] },
  { id: 22, nombre: "Carlos Tevez", nacionalidad: "Argentina", posiciones: ["DC", "MCO"], clubes: ["Manchester City", "Manchester United", "Juventus", "Boca Juniors", "Corinthians"], titulos: ["Champions League", "Premier League", "Serie A", "Copa Libertadores"], alias: ["Tevez"] },
  { id: 23, nombre: "Javier Mascherano", nacionalidad: "Argentina", posiciones: ["MCD", "DFC"], clubes: ["FC Barcelona", "Liverpool", "River Plate", "Corinthians"], titulos: ["Champions League", "LaLiga"], alias: ["Mascherano"] },
  { id: 24, nombre: "Éder Militão", nacionalidad: "Brasil", posiciones: ["DFC", "LD"], clubes: ["Real Madrid", "FC Porto", "São Paulo"], titulos: ["Champions League", "LaLiga"], alias: ["Militao", "Eder Militao"] },
  { id: 25, nombre: "Thiago Alcántara", nacionalidad: "España", posiciones: ["MC", "MCD"], clubes: ["FC Barcelona", "Bayern Munich", "Liverpool"], titulos: ["Champions League", "LaLiga", "Bundesliga"], alias: ["Thiago"] },
  { id: 26, nombre: "Arturo Vidal", nacionalidad: "Chile", posiciones: ["MC", "MCD"], clubes: ["FC Barcelona", "Bayern Munich", "Juventus", "Inter de Milán", "Flamengo"], titulos: ["LaLiga", "Bundesliga", "Serie A", "Copa Libertadores"], alias: ["Vidal"] },
  { id: 27, nombre: "Alexis Sánchez", nacionalidad: "Chile", posiciones: ["DC", "EI", "ED"], clubes: ["FC Barcelona", "Arsenal", "Manchester United", "Inter de Milán", "River Plate"], titulos: ["LaLiga", "Serie A"], alias: ["Alexis Sanchez"] },
  { id: 28, nombre: "Gonzalo Higuaín", nacionalidad: "Argentina", posiciones: ["DC"], clubes: ["Real Madrid", "Juventus", "AC Milan", "Chelsea", "River Plate", "Inter Miami"], titulos: ["LaLiga", "Serie A", "Europa League"], alias: ["Higuain"] },
  { id: 29, nombre: "Paulo Dybala", nacionalidad: "Argentina", posiciones: ["MCO", "DC", "ED"], clubes: ["Juventus", "AS Roma"], titulos: ["Serie A"], alias: ["Dybala"] },
  { id: 30, nombre: "Lautaro Martínez", nacionalidad: "Argentina", posiciones: ["DC"], clubes: ["Inter de Milán", "Racing Club"], titulos: ["Serie A"], alias: ["Lautaro"] },
  { id: 31, nombre: "Diego Milito", nacionalidad: "Argentina", posiciones: ["DC"], clubes: ["Inter de Milán", "Racing Club"], titulos: ["Champions League", "Serie A"], alias: ["Diego Milito"] },
  { id: 32, nombre: "Esteban Cambiasso", nacionalidad: "Argentina", posiciones: ["MCD", "MC"], clubes: ["Real Madrid", "Inter de Milán", "River Plate", "Independiente"], titulos: ["Champions League", "LaLiga", "Serie A"], alias: ["Cambiasso"] },
  { id: 33, nombre: "Lúcio", nacionalidad: "Brasil", posiciones: ["DFC"], clubes: ["Bayern Munich", "Juventus", "Inter de Milán", "Bayer Leverkusen", "São Paulo", "Palmeiras"], titulos: ["Champions League", "Bundesliga", "Serie A"], alias: ["Lucio"] },
  { id: 34, nombre: "Maicon", nacionalidad: "Brasil", posiciones: ["LD"], clubes: ["Inter de Milán", "Manchester City", "AS Monaco"], titulos: ["Champions League", "Serie A"], alias: ["Maicon"] },
  { id: 35, nombre: "Douglas Costa", nacionalidad: "Brasil", posiciones: ["ED", "EI"], clubes: ["Bayern Munich", "Juventus", "Grêmio", "Fluminense"], titulos: ["Bundesliga", "Serie A"], alias: ["Douglas Costa"] },
  { id: 36, nombre: "Rafinha Alcántara", nacionalidad: "Brasil", posiciones: ["MC", "MCO", "ED"], clubes: ["FC Barcelona", "Paris Saint-Germain", "Inter de Milán"], titulos: ["Champions League", "LaLiga"], alias: ["Rafinha"] },
  { id: 37, nombre: "Pepe", nacionalidad: "Portugal", posiciones: ["DFC"], clubes: ["Real Madrid", "FC Porto"], titulos: ["Champions League", "LaLiga"], alias: ["Pepe"] },
  { id: 38, nombre: "Xabi Alonso", nacionalidad: "España", posiciones: ["MCD", "MC"], clubes: ["Real Madrid", "Liverpool", "Bayern Munich", "Real Sociedad"], titulos: ["Champions League", "LaLiga", "Bundesliga"], alias: ["Xabi Alonso"] },

  // Plantilla por país y posición (2026)
  { id: 1001, nombre: "Diogo Costa", nacionalidad: "Portugal", posiciones: ["POR"], clubes: ["FC Porto"], titulos: [], alias: ["Diogo Costa"] },
  { id: 1002, nombre: "Rúben Dias", nacionalidad: "Portugal", posiciones: ["DFC"], clubes: ["Manchester City", "Benfica"], titulos: ["Champions League", "Premier League"], alias: ["Ruben Dias"] },
  { id: 1004, nombre: "João Cancelo", nacionalidad: "Portugal", posiciones: ["LD", "LI"], clubes: ["Manchester City", "FC Barcelona", "Bayern Munich", "Juventus", "Al-Hilal"], titulos: ["Premier League", "Bundesliga"], alias: ["Joao Cancelo", "Cancelo"] },
  { id: 1005, nombre: "Nuno Mendes", nacionalidad: "Portugal", posiciones: ["LI", "MI"], clubes: ["Paris Saint-Germain", "Sporting CP"], titulos: ["Champions League"], alias: ["Nuno Mendes"] },
  { id: 1006, nombre: "Bruno Fernandes", nacionalidad: "Portugal", posiciones: ["MCO", "MC"], clubes: ["Manchester United", "Sporting CP"], titulos: [], alias: ["Bruno Fernandes"] },
  { id: 1007, nombre: "Bernardo Silva", nacionalidad: "Portugal", posiciones: ["ED", "MD", "MC", "MCO"], clubes: ["Manchester City", "AS Monaco", "Benfica"], titulos: ["Champions League", "Premier League"], alias: ["Bernardo Silva"] },
  { id: 1008, nombre: "Vitinha", nacionalidad: "Portugal", posiciones: ["MC", "MCD"], clubes: ["Paris Saint-Germain", "FC Porto"], titulos: ["Champions League"], alias: ["Vitinha"] },
  { id: 1009, nombre: "Rafael Leão", nacionalidad: "Portugal", posiciones: ["EI", "MI", "DC"], clubes: ["AC Milan", "Sporting CP"], titulos: ["Serie A"], alias: ["Rafael Leao", "Leao"] },
  { id: 1010, nombre: "João Neves", nacionalidad: "Portugal", posiciones: ["MC", "MCD"], clubes: ["Paris Saint-Germain", "Benfica"], titulos: ["Champions League"], alias: ["Joao Neves"] },

  { id: 1011, nombre: "Emiliano Martínez", nacionalidad: "Argentina", posiciones: ["POR"], clubes: ["Arsenal", "Aston Villa", "Independiente"], titulos: [], alias: ["Dibu Martinez", "Dibu", "Emiliano Martinez"] },
  { id: 1012, nombre: "Cristian Romero", nacionalidad: "Argentina", posiciones: ["DFC"], clubes: ["Juventus", "Tottenham Hotspur"], titulos: ["Europa League"], alias: ["Cuti Romero", "Cristian Romero"] },
  { id: 1013, nombre: "Nicolás Otamendi", nacionalidad: "Argentina", posiciones: ["DFC"], clubes: ["Manchester City", "Benfica", "FC Porto"], titulos: ["Premier League"], alias: ["Otamendi"] },
  { id: 1014, nombre: "Nahuel Molina", nacionalidad: "Argentina", posiciones: ["LD", "MD"], clubes: ["Atlético de Madrid", "Boca Juniors"], titulos: [], alias: ["Nahuel Molina"] },
  { id: 1015, nombre: "Nicolás Tagliafico", nacionalidad: "Argentina", posiciones: ["LI"], clubes: ["Ajax", "Olympique de Lyon", "Independiente"], titulos: [], alias: ["Tagliafico"] },
  { id: 1016, nombre: "Rodrigo De Paul", nacionalidad: "Argentina", posiciones: ["MC", "MD"], clubes: ["Atlético de Madrid", "Racing Club"], titulos: [], alias: ["De Paul"] },
  { id: 1017, nombre: "Enzo Fernández", nacionalidad: "Argentina", posiciones: ["MC", "MCD"], clubes: ["Chelsea", "Benfica", "River Plate"], titulos: [], alias: ["Enzo Fernandez"] },
  { id: 1018, nombre: "Alexis Mac Allister", nacionalidad: "Argentina", posiciones: ["MC", "MCO", "MCD"], clubes: ["Liverpool"], titulos: ["Premier League"], alias: ["Mac Allister"] },
  { id: 1019, nombre: "Julián Álvarez", nacionalidad: "Argentina", posiciones: ["DC", "ED", "MCO"], clubes: ["Atlético de Madrid", "Manchester City", "River Plate"], titulos: ["Champions League", "Premier League", "Copa Libertadores"], alias: ["Julian Alvarez"] },

  { id: 1021, nombre: "Alisson Becker", nacionalidad: "Brasil", posiciones: ["POR"], clubes: ["Liverpool", "AS Roma"], titulos: ["Champions League", "Premier League"], alias: ["Alisson"] },
  { id: 1022, nombre: "Ederson", nacionalidad: "Brasil", posiciones: ["POR"], clubes: ["Manchester City", "Benfica", "São Paulo"], titulos: ["Champions League", "Premier League"], alias: ["Ederson"] },
  { id: 1024, nombre: "Marquinhos", nacionalidad: "Brasil", posiciones: ["DFC", "MCD"], clubes: ["Paris Saint-Germain", "AS Roma", "Corinthians"], titulos: ["Champions League"], alias: ["Marquinhos"] },
  { id: 1025, nombre: "Marcelo", nacionalidad: "Brasil", posiciones: ["LI", "MI"], clubes: ["Real Madrid", "Fluminense"], titulos: ["Champions League", "LaLiga", "Copa Libertadores"], alias: ["Marcelo"] },
  { id: 1026, nombre: "Dani Alves", nacionalidad: "Brasil", posiciones: ["LD", "MD"], clubes: ["FC Barcelona", "Juventus", "Paris Saint-Germain", "Sevilla", "São Paulo"], titulos: ["Champions League", "LaLiga", "Serie A"], alias: ["Dani Alves"] },
  { id: 1027, nombre: "Casemiro", nacionalidad: "Brasil", posiciones: ["MCD", "MC"], clubes: ["Real Madrid", "Manchester United", "FC Porto", "São Paulo"], titulos: ["Champions League", "LaLiga"], alias: ["Casemiro"] },
  { id: 1028, nombre: "Rodrygo", nacionalidad: "Brasil", posiciones: ["ED", "EI", "DC"], clubes: ["Real Madrid", "Santos"], titulos: ["Champions League", "LaLiga"], alias: ["Rodrygo"] },
  { id: 1029, nombre: "Raphinha", nacionalidad: "Brasil", posiciones: ["ED", "MD", "EI"], clubes: ["FC Barcelona", "Sporting CP"], titulos: ["LaLiga"], alias: ["Raphinha"] },

  { id: 1030, nombre: "Mike Maignan", nacionalidad: "Francia", posiciones: ["POR"], clubes: ["AC Milan", "Paris Saint-Germain", "Lille"], titulos: ["Serie A"], alias: ["Maignan"] },
  { id: 1031, nombre: "William Saliba", nacionalidad: "Francia", posiciones: ["DFC"], clubes: ["Arsenal"], titulos: [], alias: ["Saliba"] },
  { id: 1032, nombre: "Jules Koundé", nacionalidad: "Francia", posiciones: ["LD", "DFC"], clubes: ["FC Barcelona", "Sevilla"], titulos: ["LaLiga", "Europa League"], alias: ["Kounde", "Jules Kounde"] },
  { id: 1033, nombre: "Theo Hernández", nacionalidad: "Francia", posiciones: ["LI", "MI"], clubes: ["AC Milan", "Real Madrid", "Al-Hilal"], titulos: ["Serie A", "Champions League"], alias: ["Theo Hernandez"] },
  { id: 1034, nombre: "Aurélien Tchouaméni", nacionalidad: "Francia", posiciones: ["MCD", "MC", "DFC"], clubes: ["Real Madrid", "AS Monaco"], titulos: ["Champions League", "LaLiga"], alias: ["Tchouameni"] },
  { id: 1035, nombre: "Eduardo Camavinga", nacionalidad: "Francia", posiciones: ["MC", "MCD", "LI"], clubes: ["Real Madrid"], titulos: ["Champions League", "LaLiga"], alias: ["Camavinga"] },
  { id: 1036, nombre: "N'Golo Kanté", nacionalidad: "Francia", posiciones: ["MCD", "MC"], clubes: ["Chelsea"], titulos: ["Champions League", "Premier League"], alias: ["Kante"] },
  { id: 1037, nombre: "Ousmane Dembélé", nacionalidad: "Francia", posiciones: ["ED", "MD", "EI"], clubes: ["Paris Saint-Germain", "FC Barcelona", "Borussia Dortmund"], titulos: ["Champions League", "LaLiga"], alias: ["Dembele"] },
  { id: 10370, nombre: "Antoine Griezmann", nacionalidad: "Francia", posiciones: ["DC", "MCO", "ED"], clubes: ["Atlético de Madrid", "FC Barcelona", "Real Sociedad"], titulos: ["Europa League"], alias: ["Griezmann"] },

  { id: 1038, nombre: "David Ospina", nacionalidad: "Colombia", posiciones: ["POR"], clubes: ["Arsenal", "Napoli", "Al-Nassr", "Atlético Nacional"], titulos: [], alias: ["Ospina"] },
  { id: 1039, nombre: "Camilo Vargas", nacionalidad: "Colombia", posiciones: ["POR"], clubes: ["Junior de Barranquilla"], titulos: [], alias: ["Camilo Vargas"] },
  { id: 1040, nombre: "Davinson Sánchez", nacionalidad: "Colombia", posiciones: ["DFC"], clubes: ["Ajax", "Tottenham Hotspur", "Atlético Nacional"], titulos: ["Copa Libertadores"], alias: ["Davinson Sanchez"] },
  { id: 1041, nombre: "Yerry Mina", nacionalidad: "Colombia", posiciones: ["DFC"], clubes: ["FC Barcelona", "Fiorentina", "Palmeiras"], titulos: ["LaLiga"], alias: ["Yerry Mina"] },
  { id: 1042, nombre: "Daniel Muñoz", nacionalidad: "Colombia", posiciones: ["LD", "MD"], clubes: ["Atlético Nacional"], titulos: [], alias: ["Daniel Munoz"] },
  { id: 1043, nombre: "Johan Mojica", nacionalidad: "Colombia", posiciones: ["LI", "MI"], clubes: ["Villarreal"], titulos: [], alias: ["Mojica"] },
  { id: 1044, nombre: "Jefferson Lerma", nacionalidad: "Colombia", posiciones: ["MCD", "MC", "DFC"], clubes: ["Atlético Nacional"], titulos: [], alias: ["Lerma"] },
  { id: 1045, nombre: "Richard Ríos", nacionalidad: "Colombia", posiciones: ["MC", "MCD"], clubes: ["Flamengo", "Palmeiras", "Benfica"], titulos: [], alias: ["Richard Rios"] },
  { id: 1046, nombre: "Jhon Arias", nacionalidad: "Colombia", posiciones: ["ED", "MD", "MC", "MCO"], clubes: ["Fluminense"], titulos: ["Copa Libertadores"], alias: ["Jhon Arias"] },
  { id: 10461, nombre: "Jhon Durán", nacionalidad: "Colombia", posiciones: ["DC"], clubes: ["Aston Villa", "Al-Nassr"], titulos: [], alias: ["Jhon Duran"] },

  { id: 1047, nombre: "Unai Simón", nacionalidad: "España", posiciones: ["POR"], clubes: ["Athletic Club"], titulos: [], alias: ["Unai Simon"] },
  { id: 1048, nombre: "Iker Casillas", nacionalidad: "España", posiciones: ["POR"], clubes: ["Real Madrid", "FC Porto"], titulos: ["Champions League", "LaLiga"], alias: ["Casillas"] },
  { id: 1049, nombre: "Sergio Ramos", nacionalidad: "España", posiciones: ["DFC", "LD"], clubes: ["Real Madrid", "Paris Saint-Germain", "Sevilla"], titulos: ["Champions League", "LaLiga"], alias: ["Sergio Ramos"] },
  { id: 1050, nombre: "Dani Carvajal", nacionalidad: "España", posiciones: ["LD", "MD"], clubes: ["Real Madrid", "Bayer Leverkusen"], titulos: ["Champions League", "LaLiga"], alias: ["Carvajal"] },
  { id: 1051, nombre: "Marc Cucurella", nacionalidad: "España", posiciones: ["LI", "MI"], clubes: ["Chelsea", "FC Barcelona"], titulos: [], alias: ["Cucurella"] },
  { id: 1052, nombre: "Rodri", nacionalidad: "España", posiciones: ["MCD", "MC"], clubes: ["Manchester City", "Atlético de Madrid", "Villarreal"], titulos: ["Champions League", "Premier League"], alias: ["Rodri"] },
  { id: 1053, nombre: "Pedri", nacionalidad: "España", posiciones: ["MC", "MCO", "MI"], clubes: ["FC Barcelona"], titulos: ["LaLiga"], alias: ["Pedri"] },
  { id: 1054, nombre: "Lamine Yamal", nacionalidad: "España", posiciones: ["ED", "MD"], clubes: ["FC Barcelona"], titulos: ["LaLiga"], alias: ["Lamine Yamal", "Yamal"] },
  { id: 1055, nombre: "Nico Williams", nacionalidad: "España", posiciones: ["EI", "MI", "ED"], clubes: ["Athletic Club"], titulos: [], alias: ["Nico Williams"] },
  { id: 1056, nombre: "Álvaro Morata", nacionalidad: "España", posiciones: ["DC"], clubes: ["Real Madrid", "Juventus", "Atlético de Madrid", "Chelsea", "AC Milan"], titulos: ["Champions League", "LaLiga", "Serie A"], alias: ["Morata"] },

  { id: 1057, nombre: "Manuel Neuer", nacionalidad: "Alemania", posiciones: ["POR"], clubes: ["Bayern Munich"], titulos: ["Champions League", "Bundesliga"], alias: ["Neuer"] },
  { id: 1058, nombre: "Antonio Rüdiger", nacionalidad: "Alemania", posiciones: ["DFC"], clubes: ["Real Madrid", "Chelsea", "AS Roma"], titulos: ["Champions League", "LaLiga"], alias: ["Rudiger"] },
  { id: 1059, nombre: "Joshua Kimmich", nacionalidad: "Alemania", posiciones: ["LD", "MCD", "MC"], clubes: ["Bayern Munich"], titulos: ["Champions League", "Bundesliga"], alias: ["Kimmich"] },
  { id: 1060, nombre: "Jamal Musiala", nacionalidad: "Alemania", posiciones: ["MCO", "EI", "MI", "MC"], clubes: ["Bayern Munich"], titulos: ["Bundesliga"], alias: ["Musiala"] },
  { id: 1061, nombre: "Florian Wirtz", nacionalidad: "Alemania", posiciones: ["MCO", "EI", "MI"], clubes: ["Liverpool", "Bayer Leverkusen"], titulos: ["Bundesliga"], alias: ["Wirtz"] },
  { id: 1062, nombre: "Kai Havertz", nacionalidad: "Alemania", posiciones: ["DC", "MCO"], clubes: ["Arsenal", "Chelsea", "Bayer Leverkusen"], titulos: ["Champions League"], alias: ["Havertz"] },

  { id: 1063, nombre: "Jordan Pickford", nacionalidad: "Inglaterra", posiciones: ["POR"], clubes: [], titulos: [], alias: ["Pickford"] },
  { id: 1064, nombre: "John Stones", nacionalidad: "Inglaterra", posiciones: ["DFC", "MCD"], clubes: ["Manchester City"], titulos: ["Champions League", "Premier League"], alias: ["Stones"] },
  { id: 1065, nombre: "Kyle Walker", nacionalidad: "Inglaterra", posiciones: ["LD", "DFC"], clubes: ["Manchester City", "AC Milan", "Tottenham Hotspur"], titulos: ["Champions League", "Premier League"], alias: ["Walker"] },
  { id: 1066, nombre: "Trent Alexander-Arnold", nacionalidad: "Inglaterra", posiciones: ["LD", "MD", "MC"], clubes: ["Real Madrid", "Liverpool"], titulos: ["Champions League", "Premier League"], alias: ["Alexander-Arnold", "Trent"] },
  { id: 1067, nombre: "Declan Rice", nacionalidad: "Inglaterra", posiciones: ["MCD", "MC"], clubes: ["Arsenal", "West Ham United"], titulos: [], alias: ["Declan Rice"] },
  { id: 1068, nombre: "Jude Bellingham", nacionalidad: "Inglaterra", posiciones: ["MCO", "MC"], clubes: ["Real Madrid", "Borussia Dortmund"], titulos: ["Champions League", "LaLiga"], alias: ["Bellingham"] },
  { id: 1069, nombre: "Bukayo Saka", nacionalidad: "Inglaterra", posiciones: ["ED", "MD"], clubes: ["Arsenal"], titulos: [], alias: ["Saka"] },
  { id: 1070, nombre: "Phil Foden", nacionalidad: "Inglaterra", posiciones: ["ED", "MCO", "EI", "MI"], clubes: ["Manchester City"], titulos: ["Champions League", "Premier League"], alias: ["Foden"] },
  { id: 1071, nombre: "Cole Palmer", nacionalidad: "Inglaterra", posiciones: ["MCO", "ED", "MD"], clubes: ["Chelsea", "Manchester City"], titulos: ["Champions League", "Premier League"], alias: ["Cole Palmer"] },
  { id: 10710, nombre: "Harry Kane", nacionalidad: "Inglaterra", posiciones: ["DC"], clubes: ["Bayern Munich", "Tottenham Hotspur"], titulos: ["Bundesliga"], alias: ["Kane"] },

  { id: 1072, nombre: "Federico Valverde", nacionalidad: "Uruguay", posiciones: ["MC", "ED", "MD", "MCD"], clubes: ["Real Madrid"], titulos: ["Champions League", "LaLiga"], alias: ["Valverde", "Fede Valverde"] },
  { id: 1073, nombre: "Ronald Araújo", nacionalidad: "Uruguay", posiciones: ["DFC", "LD"], clubes: ["FC Barcelona"], titulos: ["LaLiga"], alias: ["Araujo", "Ronald Araujo"] },
  { id: 1074, nombre: "Darwin Núñez", nacionalidad: "Uruguay", posiciones: ["DC", "EI"], clubes: ["Liverpool", "Benfica", "Al-Hilal"], titulos: ["Premier League"], alias: ["Darwin Nunez"] },
  { id: 1075, nombre: "Edinson Cavani", nacionalidad: "Uruguay", posiciones: ["DC"], clubes: ["Paris Saint-Germain", "Manchester United", "Napoli", "Boca Juniors"], titulos: [], alias: ["Cavani"] },

  { id: 1076, nombre: "Virgil van Dijk", nacionalidad: "Países Bajos", posiciones: ["DFC"], clubes: ["Liverpool"], titulos: ["Champions League", "Premier League"], alias: ["Van Dijk"] },
  { id: 1077, nombre: "Matthijs de Ligt", nacionalidad: "Países Bajos", posiciones: ["DFC"], clubes: ["Manchester United", "Bayern Munich", "Juventus", "Ajax"], titulos: ["Bundesliga", "Serie A"], alias: ["De Ligt"] },
  { id: 1078, nombre: "Nathan Aké", nacionalidad: "Países Bajos", posiciones: ["DFC", "LI"], clubes: ["Manchester City", "Chelsea"], titulos: ["Champions League", "Premier League"], alias: ["Ake", "Nathan Ake"] },
  { id: 1079, nombre: "Frenkie de Jong", nacionalidad: "Países Bajos", posiciones: ["MC", "MCD"], clubes: ["FC Barcelona", "Ajax"], titulos: ["LaLiga"], alias: ["De Jong", "Frenkie"] },
  { id: 1080, nombre: "Tijjani Reijnders", nacionalidad: "Países Bajos", posiciones: ["MC", "MCO", "MCD"], clubes: ["Manchester City", "AC Milan"], titulos: [], alias: ["Reijnders"] },
  { id: 1081, nombre: "Xavi Simons", nacionalidad: "Países Bajos", posiciones: ["MCO", "ED", "EI", "MI"], clubes: ["Paris Saint-Germain", "RB Leipzig", "PSV Eindhoven"], titulos: [], alias: ["Xavi Simons"] },
  { id: 1082, nombre: "Cody Gakpo", nacionalidad: "Países Bajos", posiciones: ["EI", "MI", "DC"], clubes: ["Liverpool", "PSV Eindhoven"], titulos: ["Premier League"], alias: ["Gakpo"] },
  { id: 1083, nombre: "Denzel Dumfries", nacionalidad: "Países Bajos", posiciones: ["LD", "MD"], clubes: ["Inter de Milán", "PSV Eindhoven"], titulos: ["Serie A"], alias: ["Dumfries"] },

  // Ampliación de plantilla
  { id: 1084, nombre: "Thibaut Courtois", nacionalidad: "Bélgica", posiciones: ["POR"], clubes: ["Real Madrid", "Chelsea", "Atlético de Madrid"], titulos: ["Champions League", "LaLiga", "Premier League"], alias: ["Courtois"] },
  { id: 1085, nombre: "Kevin De Bruyne", nacionalidad: "Bélgica", posiciones: ["MCO", "MC"], clubes: ["Napoli", "Manchester City", "Chelsea"], titulos: ["Champions League", "Premier League"], alias: ["De Bruyne", "KDB"] },
  { id: 1086, nombre: "Romelu Lukaku", nacionalidad: "Bélgica", posiciones: ["DC"], clubes: ["Napoli", "Inter de Milán", "Chelsea", "Manchester United"], titulos: ["Serie A"], alias: ["Lukaku"] },
  { id: 1087, nombre: "Gianluigi Donnarumma", nacionalidad: "Italia", posiciones: ["POR"], clubes: ["Paris Saint-Germain", "AC Milan"], titulos: ["Champions League"], alias: ["Donnarumma"] },
  { id: 1088, nombre: "Nicolò Barella", nacionalidad: "Italia", posiciones: ["MC"], clubes: ["Inter de Milán"], titulos: ["Serie A"], alias: ["Barella"] },
  { id: 1089, nombre: "Federico Chiesa", nacionalidad: "Italia", posiciones: ["ED", "EI"], clubes: ["Liverpool", "Juventus", "Fiorentina"], titulos: ["Premier League"], alias: ["Chiesa"] },
  { id: 1090, nombre: "Marco Verratti", nacionalidad: "Italia", posiciones: ["MC", "MCD"], clubes: ["Paris Saint-Germain"], titulos: [], alias: ["Verratti"] },
  { id: 1091, nombre: "Marc-André ter Stegen", nacionalidad: "Alemania", posiciones: ["POR"], clubes: ["FC Barcelona"], titulos: ["Champions League", "LaLiga"], alias: ["Ter Stegen"] },
  { id: 1092, nombre: "İlkay Gündoğan", nacionalidad: "Alemania", posiciones: ["MC", "MCO", "MCD"], clubes: ["Manchester City", "FC Barcelona", "Borussia Dortmund"], titulos: ["Champions League", "Premier League"], alias: ["Gundogan"] },
  { id: 1093, nombre: "Leroy Sané", nacionalidad: "Alemania", posiciones: ["ED", "EI", "MD", "MI"], clubes: ["Bayern Munich", "Manchester City"], titulos: ["Premier League", "Bundesliga"], alias: ["Sane", "Leroy Sane"] },
  { id: 1094, nombre: "Serge Gnabry", nacionalidad: "Alemania", posiciones: ["ED", "EI", "MD"], clubes: ["Bayern Munich", "Arsenal"], titulos: ["Champions League", "Bundesliga"], alias: ["Gnabry"] },
  { id: 1095, nombre: "Mats Hummels", nacionalidad: "Alemania", posiciones: ["DFC"], clubes: ["Bayern Munich", "Borussia Dortmund", "AS Roma"], titulos: ["Bundesliga"], alias: ["Hummels"] },
  { id: 1096, nombre: "David Raya", nacionalidad: "España", posiciones: ["POR"], clubes: ["Arsenal"], titulos: [], alias: ["David Raya"] },
  { id: 1097, nombre: "Gerard Piqué", nacionalidad: "España", posiciones: ["DFC"], clubes: ["FC Barcelona", "Manchester United"], titulos: ["Champions League", "LaLiga", "Premier League"], alias: ["Pique"] },
  { id: 1098, nombre: "Jordi Alba", nacionalidad: "España", posiciones: ["LI", "MI"], clubes: ["FC Barcelona", "Inter Miami"], titulos: ["Champions League", "LaLiga"], alias: ["Jordi Alba"] },
  { id: 1099, nombre: "Sergio Busquets", nacionalidad: "España", posiciones: ["MCD"], clubes: ["FC Barcelona", "Inter Miami"], titulos: ["Champions League", "LaLiga"], alias: ["Busquets"] },
  { id: 1100, nombre: "Andrés Iniesta", nacionalidad: "España", posiciones: ["MC", "MCO", "MI"], clubes: ["FC Barcelona"], titulos: ["Champions League", "LaLiga"], alias: ["Iniesta"] },
  { id: 1101, nombre: "Xavi Hernández", nacionalidad: "España", posiciones: ["MC"], clubes: ["FC Barcelona"], titulos: ["Champions League", "LaLiga"], alias: ["Xavi"] },
  { id: 1102, nombre: "Gavi", nacionalidad: "España", posiciones: ["MC", "MI"], clubes: ["FC Barcelona"], titulos: ["LaLiga"], alias: ["Gavi"] },
  { id: 1103, nombre: "Dani Olmo", nacionalidad: "España", posiciones: ["MCO", "EI", "ED"], clubes: ["FC Barcelona", "RB Leipzig"], titulos: ["LaLiga"], alias: ["Dani Olmo"] },
  { id: 1104, nombre: "Ferran Torres", nacionalidad: "España", posiciones: ["DC", "ED", "EI"], clubes: ["FC Barcelona", "Manchester City", "Valencia"], titulos: ["LaLiga", "Premier League"], alias: ["Ferran Torres"] },
  { id: 1105, nombre: "Hugo Lloris", nacionalidad: "Francia", posiciones: ["POR"], clubes: ["Tottenham Hotspur"], titulos: [], alias: ["Lloris"] },
  { id: 1106, nombre: "Raphaël Varane", nacionalidad: "Francia", posiciones: ["DFC"], clubes: ["Real Madrid", "Manchester United"], titulos: ["Champions League", "LaLiga"], alias: ["Varane"] },
  { id: 1107, nombre: "Ibrahima Konaté", nacionalidad: "Francia", posiciones: ["DFC"], clubes: ["Liverpool", "RB Leipzig"], titulos: ["Premier League"], alias: ["Konate"] },
  { id: 1108, nombre: "Dayot Upamecano", nacionalidad: "Francia", posiciones: ["DFC"], clubes: ["Bayern Munich", "RB Leipzig"], titulos: ["Bundesliga"], alias: ["Upamecano"] },
  { id: 1109, nombre: "Ferland Mendy", nacionalidad: "Francia", posiciones: ["LI"], clubes: ["Real Madrid", "Olympique de Lyon"], titulos: ["Champions League", "LaLiga"], alias: ["Ferland Mendy"] },
  { id: 1110, nombre: "Paul Pogba", nacionalidad: "Francia", posiciones: ["MC", "MCO"], clubes: ["Juventus", "Manchester United"], titulos: ["Serie A", "Europa League"], alias: ["Pogba"] },
  { id: 1111, nombre: "Kingsley Coman", nacionalidad: "Francia", posiciones: ["EI", "ED", "MI", "MD"], clubes: ["Bayern Munich", "Juventus", "Paris Saint-Germain"], titulos: ["Champions League", "Bundesliga", "Serie A"], alias: ["Coman"] },
  { id: 1112, nombre: "Olivier Giroud", nacionalidad: "Francia", posiciones: ["DC"], clubes: ["Arsenal", "Chelsea", "AC Milan"], titulos: ["Champions League", "Serie A", "Europa League"], alias: ["Giroud"] },
  { id: 1113, nombre: "Marcus Thuram", nacionalidad: "Francia", posiciones: ["DC", "EI"], clubes: ["Inter de Milán"], titulos: ["Serie A"], alias: ["Marcus Thuram"] },
  { id: 1114, nombre: "Thiago Silva", nacionalidad: "Brasil", posiciones: ["DFC"], clubes: ["Paris Saint-Germain", "Chelsea", "AC Milan", "Fluminense"], titulos: ["Champions League", "Serie A"], alias: ["Thiago Silva"] },
  { id: 1115, nombre: "Gabriel Magalhães", nacionalidad: "Brasil", posiciones: ["DFC"], clubes: ["Arsenal", "Lille"], titulos: [], alias: ["Gabriel Magalhaes"] },
  { id: 1116, nombre: "Bremer", nacionalidad: "Brasil", posiciones: ["DFC"], clubes: ["Juventus"], titulos: [], alias: ["Bremer"] },
  { id: 1117, nombre: "Alex Sandro", nacionalidad: "Brasil", posiciones: ["LI", "DFC"], clubes: ["Juventus", "FC Porto", "Flamengo"], titulos: ["Serie A"], alias: ["Alex Sandro"] },
  { id: 1118, nombre: "Fabinho", nacionalidad: "Brasil", posiciones: ["MCD", "LD"], clubes: ["Liverpool", "AS Monaco", "Real Madrid"], titulos: ["Champions League", "Premier League"], alias: ["Fabinho"] },
  { id: 1119, nombre: "Bruno Guimarães", nacionalidad: "Brasil", posiciones: ["MC", "MCD"], clubes: ["Newcastle United", "Olympique de Lyon"], titulos: [], alias: ["Bruno Guimaraes"] },
  { id: 1120, nombre: "Lucas Paquetá", nacionalidad: "Brasil", posiciones: ["MCO", "MC", "MI"], clubes: ["West Ham United", "AC Milan", "Flamengo"], titulos: [], alias: ["Paqueta"] },
  { id: 1121, nombre: "Roberto Firmino", nacionalidad: "Brasil", posiciones: ["DC", "MCO"], clubes: ["Liverpool"], titulos: ["Champions League", "Premier League"], alias: ["Firmino"] },
  { id: 1122, nombre: "Lisandro Martínez", nacionalidad: "Argentina", posiciones: ["DFC", "LI"], clubes: ["Manchester United", "Ajax"], titulos: [], alias: ["Lisandro Martinez"] },
  { id: 1123, nombre: "Marcos Acuña", nacionalidad: "Argentina", posiciones: ["LI", "MI"], clubes: ["Sporting CP", "River Plate", "Sevilla"], titulos: ["Europa League"], alias: ["Acuna"] },
  { id: 1124, nombre: "Leandro Paredes", nacionalidad: "Argentina", posiciones: ["MCD", "MC"], clubes: ["Paris Saint-Germain", "Juventus", "AS Roma", "Boca Juniors"], titulos: [], alias: ["Paredes"] },
  { id: 1125, nombre: "Giovani Lo Celso", nacionalidad: "Argentina", posiciones: ["MC", "MCO"], clubes: ["Paris Saint-Germain", "Real Betis", "Tottenham Hotspur"], titulos: [], alias: ["Lo Celso"] },
  { id: 1126, nombre: "Alejandro Garnacho", nacionalidad: "Argentina", posiciones: ["EI", "ED", "MI"], clubes: ["Manchester United"], titulos: [], alias: ["Garnacho"] },
  { id: 1127, nombre: "Gerónimo Rulli", nacionalidad: "Argentina", posiciones: ["POR"], clubes: ["Ajax", "Real Sociedad", "Villarreal", "Olympique de Marsella"], titulos: ["Europa League"], alias: ["Rulli"] },
  { id: 1128, nombre: "José María Giménez", nacionalidad: "Uruguay", posiciones: ["DFC"], clubes: ["Atlético de Madrid"], titulos: ["LaLiga", "Europa League"], alias: ["Gimenez", "Josema Gimenez"] },
  { id: 1129, nombre: "Diego Godín", nacionalidad: "Uruguay", posiciones: ["DFC"], clubes: ["Atlético de Madrid", "Inter de Milán"], titulos: ["LaLiga", "Europa League"], alias: ["Godin"] },
  { id: 1130, nombre: "Manuel Ugarte", nacionalidad: "Uruguay", posiciones: ["MCD", "MC"], clubes: ["Manchester United", "Paris Saint-Germain", "Sporting CP"], titulos: [], alias: ["Ugarte"] },
  { id: 1131, nombre: "Rodrigo Bentancur", nacionalidad: "Uruguay", posiciones: ["MC", "MCD"], clubes: ["Juventus", "Tottenham Hotspur", "Boca Juniors"], titulos: ["Serie A", "Europa League"], alias: ["Bentancur"] },
  { id: 1132, nombre: "Giorgian de Arrascaeta", nacionalidad: "Uruguay", posiciones: ["MCO", "MI"], clubes: ["Flamengo"], titulos: ["Copa Libertadores"], alias: ["De Arrascaeta"] },
  { id: 1133, nombre: "Sergio Rochet", nacionalidad: "Uruguay", posiciones: ["POR"], clubes: [], titulos: [], alias: ["Rochet"] },
  { id: 1134, nombre: "Bart Verbruggen", nacionalidad: "Países Bajos", posiciones: ["POR"], clubes: [], titulos: [], alias: ["Verbruggen"] },
  { id: 1135, nombre: "Jeremie Frimpong", nacionalidad: "Países Bajos", posiciones: ["LD", "MD", "ED"], clubes: ["Liverpool", "Bayer Leverkusen"], titulos: ["Bundesliga"], alias: ["Frimpong"] },
  { id: 1136, nombre: "Memphis Depay", nacionalidad: "Países Bajos", posiciones: ["DC", "EI", "MCO"], clubes: ["FC Barcelona", "Atlético de Madrid", "Manchester United", "Corinthians"], titulos: ["LaLiga"], alias: ["Memphis", "Depay"] },
  { id: 1137, nombre: "Arjen Robben", nacionalidad: "Países Bajos", posiciones: ["ED", "MD"], clubes: ["Bayern Munich", "Real Madrid", "Chelsea", "PSV Eindhoven"], titulos: ["Champions League", "LaLiga", "Bundesliga", "Premier League"], alias: ["Robben"] },
  { id: 1138, nombre: "Wesley Sneijder", nacionalidad: "Países Bajos", posiciones: ["MCO", "MC"], clubes: ["Inter de Milán", "Real Madrid", "Ajax"], titulos: ["Champions League", "LaLiga", "Serie A"], alias: ["Sneijder"] },
  { id: 1139, nombre: "Rui Patrício", nacionalidad: "Portugal", posiciones: ["POR"], clubes: ["Sporting CP", "AS Roma", "Atalanta"], titulos: [], alias: ["Rui Patricio"] },
  { id: 1140, nombre: "Diogo Jota", nacionalidad: "Portugal", posiciones: ["EI", "DC", "ED"], clubes: ["Liverpool", "FC Porto"], titulos: ["Premier League"], alias: ["Diogo Jota"] },
  { id: 1141, nombre: "João Félix", nacionalidad: "Portugal", posiciones: ["MCO", "DC", "EI"], clubes: ["Atlético de Madrid", "FC Barcelona", "Chelsea", "Benfica", "AC Milan"], titulos: ["LaLiga"], alias: ["Joao Felix"] },
  { id: 1142, nombre: "Wayne Rooney", nacionalidad: "Inglaterra", posiciones: ["DC", "MCO"], clubes: ["Manchester United"], titulos: ["Champions League", "Premier League", "Europa League"], alias: ["Rooney"] },
  { id: 1143, nombre: "Marcus Rashford", nacionalidad: "Inglaterra", posiciones: ["EI", "DC", "MI"], clubes: ["Manchester United", "Aston Villa"], titulos: ["Europa League"], alias: ["Rashford"] },
  { id: 1144, nombre: "Raheem Sterling", nacionalidad: "Inglaterra", posiciones: ["EI", "ED", "MI", "MD"], clubes: ["Manchester City", "Liverpool", "Chelsea", "Arsenal"], titulos: ["Premier League"], alias: ["Sterling"] },
  { id: 1145, nombre: "Harry Maguire", nacionalidad: "Inglaterra", posiciones: ["DFC"], clubes: ["Manchester United"], titulos: [], alias: ["Maguire"] },
  { id: 1146, nombre: "Luke Shaw", nacionalidad: "Inglaterra", posiciones: ["LI"], clubes: ["Manchester United"], titulos: ["Europa League"], alias: ["Luke Shaw"] },
  { id: 1147, nombre: "Jhon Córdoba", nacionalidad: "Colombia", posiciones: ["DC"], clubes: [], titulos: [], alias: ["Jhon Cordoba"] },
  { id: 1148, nombre: "Carlos Bacca", nacionalidad: "Colombia", posiciones: ["DC"], clubes: ["AC Milan", "Sevilla", "Villarreal", "Junior de Barranquilla"], titulos: ["Europa League"], alias: ["Bacca"] },
  { id: 1149, nombre: "Mateus Uribe", nacionalidad: "Colombia", posiciones: ["MC", "MCD"], clubes: ["FC Porto", "Atlético Nacional"], titulos: ["Copa Libertadores"], alias: ["Mateus Uribe"] },
  { id: 1150, nombre: "Wilmar Barrios", nacionalidad: "Colombia", posiciones: ["MCD"], clubes: ["Boca Juniors"], titulos: [], alias: ["Wilmar Barrios"] },

  // Selección World Cup & Clubes Europeos (ampliación 2026)
  { id: 1151, nombre: "Mohammed Kudus", nacionalidad: "Ghana", posiciones: ["MCO", "ED", "MD", "MC"], clubes: ["West Ham United", "Ajax"], titulos: [], alias: ["Kudus"] },
  { id: 1152, nombre: "Thomas Partey", nacionalidad: "Ghana", posiciones: ["MCD", "MC", "LD"], clubes: ["Arsenal", "Atlético de Madrid"], titulos: ["Europa League"], alias: ["Partey"] },
  { id: 1153, nombre: "Iñaki Williams", nacionalidad: "Ghana", posiciones: ["ED", "DC", "MD"], clubes: ["Athletic Club"], titulos: [], alias: ["Inaki Williams"] },
  { id: 1154, nombre: "Antoine Semenyo", nacionalidad: "Ghana", posiciones: ["ED", "EI", "DC"], clubes: [], titulos: [], alias: ["Semenyo"] },
  { id: 1155, nombre: "Martin Ødegaard", nacionalidad: "Noruega", posiciones: ["MCO", "MC"], clubes: ["Arsenal", "Real Madrid", "Real Sociedad"], titulos: [], alias: ["Odegaard"] },
  { id: 1156, nombre: "Alexander Sørloth", nacionalidad: "Noruega", posiciones: ["DC"], clubes: ["Atlético de Madrid", "Villarreal", "RB Leipzig", "Real Sociedad"], titulos: [], alias: ["Sorloth"] },
  { id: 1157, nombre: "Julian Ryerson", nacionalidad: "Noruega", posiciones: ["LD", "LI", "MD"], clubes: ["Borussia Dortmund"], titulos: [], alias: ["Ryerson"] },
  { id: 1158, nombre: "Andrew Robertson", nacionalidad: "Escocia", posiciones: ["LI", "MI"], clubes: ["Liverpool"], titulos: ["Champions League", "Premier League"], alias: ["Robertson", "Andy Robertson"] },
  { id: 1159, nombre: "Scott McTominay", nacionalidad: "Escocia", posiciones: ["MC", "MCO", "MCD"], clubes: ["Napoli", "Manchester United"], titulos: ["Serie A"], alias: ["McTominay"] },
  { id: 1160, nombre: "John McGinn", nacionalidad: "Escocia", posiciones: ["MC", "MCO", "MI"], clubes: ["Aston Villa"], titulos: [], alias: ["McGinn"] },
  { id: 1161, nombre: "Kieran Tierney", nacionalidad: "Escocia", posiciones: ["LI", "DFC"], clubes: ["Arsenal", "Real Sociedad"], titulos: [], alias: ["Tierney"] },
  { id: 1162, nombre: "Sadio Mané", nacionalidad: "Senegal", posiciones: ["EI", "DC", "MI"], clubes: ["Liverpool", "Bayern Munich", "Al-Nassr"], titulos: ["Champions League", "Premier League", "Bundesliga"], alias: ["Mane", "Sadio Mane"] },
  { id: 1163, nombre: "Kalidou Koulibaly", nacionalidad: "Senegal", posiciones: ["DFC"], clubes: ["Napoli", "Chelsea", "Al-Hilal"], titulos: [], alias: ["Koulibaly"] },
  { id: 1164, nombre: "Édouard Mendy", nacionalidad: "Senegal", posiciones: ["POR"], clubes: ["Chelsea"], titulos: ["Champions League"], alias: ["Edouard Mendy"] },
  { id: 1165, nombre: "Nicolas Jackson", nacionalidad: "Senegal", posiciones: ["DC", "EI"], clubes: ["Chelsea", "Villarreal"], titulos: [], alias: ["Nicolas Jackson"] },
  { id: 1166, nombre: "Achraf Hakimi", nacionalidad: "Marruecos", posiciones: ["LD", "MD"], clubes: ["Paris Saint-Germain", "Real Madrid", "Inter de Milán", "Borussia Dortmund"], titulos: ["Champions League", "LaLiga", "Serie A"], alias: ["Hakimi"] },
  { id: 1167, nombre: "Yassine Bounou", nacionalidad: "Marruecos", posiciones: ["POR"], clubes: ["Sevilla", "Al-Hilal"], titulos: ["Europa League"], alias: ["Bono", "Bounou"] },
  { id: 1168, nombre: "Brahim Díaz", nacionalidad: "Marruecos", posiciones: ["MCO", "ED", "EI"], clubes: ["Real Madrid", "AC Milan", "Manchester City"], titulos: ["Champions League", "LaLiga", "Serie A"], alias: ["Brahim Diaz"] },
  { id: 1169, nombre: "Noussair Mazraoui", nacionalidad: "Marruecos", posiciones: ["LD", "LI"], clubes: ["Manchester United", "Bayern Munich", "Ajax"], titulos: ["Bundesliga"], alias: ["Mazraoui"] },
  { id: 1170, nombre: "Takefusa Kubo", nacionalidad: "Japón", posiciones: ["ED", "MD", "MCO"], clubes: ["Real Sociedad", "Real Madrid", "Villarreal"], titulos: [], alias: ["Kubo"] },
  { id: 1171, nombre: "Kaoru Mitoma", nacionalidad: "Japón", posiciones: ["EI", "MI"], clubes: [], titulos: [], alias: ["Mitoma"] },
  { id: 1172, nombre: "Wataru Endo", nacionalidad: "Japón", posiciones: ["MCD", "MC"], clubes: ["Liverpool"], titulos: ["Premier League"], alias: ["Endo"] },
  { id: 1173, nombre: "Son Heung-min", nacionalidad: "Corea del Sur", posiciones: ["EI", "DC", "MI"], clubes: ["Tottenham Hotspur", "Bayer Leverkusen"], titulos: ["Europa League"], alias: ["Son", "Heung-Min Son"] },
  { id: 1174, nombre: "Kim Min-jae", nacionalidad: "Corea del Sur", posiciones: ["DFC"], clubes: ["Bayern Munich", "Napoli"], titulos: ["Bundesliga", "Serie A"], alias: ["Kim Min Jae"] },
  { id: 1175, nombre: "Lee Kang-in", nacionalidad: "Corea del Sur", posiciones: ["MCO", "ED", "MC"], clubes: ["Paris Saint-Germain", "Valencia"], titulos: ["Champions League"], alias: ["Kang-in Lee"] },
  { id: 1176, nombre: "Mohamed Salah", nacionalidad: "Egipto", posiciones: ["ED", "MD", "DC"], clubes: ["Liverpool", "AS Roma", "Chelsea", "Fiorentina"], titulos: ["Champions League", "Premier League"], alias: ["Salah"] },
  { id: 1177, nombre: "Omar Marmoush", nacionalidad: "Egipto", posiciones: ["DC", "EI", "MCO"], clubes: ["Manchester City"], titulos: [], alias: ["Marmoush"] },
  { id: 1178, nombre: "Victor Osimhen", nacionalidad: "Nigeria", posiciones: ["DC"], clubes: ["Napoli", "Lille"], titulos: ["Serie A"], alias: ["Osimhen"] },
  { id: 1179, nombre: "Ademola Lookman", nacionalidad: "Nigeria", posiciones: ["EI", "DC", "MCO"], clubes: ["Atalanta", "RB Leipzig"], titulos: ["Europa League"], alias: ["Lookman"] },
  { id: 1180, nombre: "Granit Xhaka", nacionalidad: "Suiza", posiciones: ["MCD", "MC"], clubes: ["Bayer Leverkusen", "Arsenal"], titulos: ["Bundesliga"], alias: ["Xhaka"] },
  { id: 1181, nombre: "Manuel Akanji", nacionalidad: "Suiza", posiciones: ["DFC", "LD"], clubes: ["Manchester City", "Borussia Dortmund"], titulos: ["Champions League", "Premier League"], alias: ["Akanji"] },
  { id: 1182, nombre: "Yann Sommer", nacionalidad: "Suiza", posiciones: ["POR"], clubes: ["Inter de Milán", "Bayern Munich"], titulos: ["Bundesliga", "Serie A"], alias: ["Sommer"] },
  { id: 1183, nombre: "Christian Eriksen", nacionalidad: "Dinamarca", posiciones: ["MC", "MCO"], clubes: ["Manchester United", "Inter de Milán", "Tottenham Hotspur", "Ajax"], titulos: ["Serie A"], alias: ["Eriksen"] },
  { id: 1184, nombre: "Andreas Christensen", nacionalidad: "Dinamarca", posiciones: ["DFC", "MCD"], clubes: ["FC Barcelona", "Chelsea"], titulos: ["Champions League", "LaLiga"], alias: ["Christensen"] },
  { id: 1185, nombre: "Moisés Caicedo", nacionalidad: "Ecuador", posiciones: ["MCD", "MC"], clubes: ["Chelsea"], titulos: [], alias: ["Moises Caicedo", "Caicedo"] },
  { id: 1186, nombre: "Piero Hincapié", nacionalidad: "Ecuador", posiciones: ["DFC", "LI"], clubes: ["Bayer Leverkusen"], titulos: ["Bundesliga"], alias: ["Piero Hincapie", "Hincapie"] },
  { id: 1187, nombre: "Willian Pacho", nacionalidad: "Ecuador", posiciones: ["DFC"], clubes: ["Paris Saint-Germain"], titulos: ["Champions League"], alias: ["Pacho"] },
  { id: 1188, nombre: "Jan Oblak", nacionalidad: "Eslovenia", posiciones: ["POR"], clubes: ["Atlético de Madrid", "Benfica"], titulos: ["LaLiga", "Europa League"], alias: ["Oblak"] },
  { id: 1189, nombre: "Wojciech Szczęsny", nacionalidad: "Polonia", posiciones: ["POR"], clubes: ["FC Barcelona", "Juventus", "Arsenal", "AS Roma"], titulos: ["LaLiga", "Serie A"], alias: ["Szczesny"] },
  { id: 1190, nombre: "Edin Džeko", nacionalidad: "Bosnia", posiciones: ["DC"], clubes: ["Manchester City", "Inter de Milán", "AS Roma"], titulos: ["Premier League"], alias: ["Dzeko"] },
  { id: 1191, nombre: "Ciro Immobile", nacionalidad: "Italia", posiciones: ["DC"], clubes: ["Lazio", "Borussia Dortmund", "Sevilla"], titulos: [], alias: ["Immobile"] },
  { id: 1192, nombre: "Sergej Milinković-Savić", nacionalidad: "Serbia", posiciones: ["MC", "MCO"], clubes: ["Lazio", "Al-Hilal"], titulos: [], alias: ["Milinkovic-Savic"] },
  { id: 1193, nombre: "Dušan Vlahović", nacionalidad: "Serbia", posiciones: ["DC"], clubes: ["Juventus", "Fiorentina"], titulos: [], alias: ["Vlahovic"] },
  { id: 1194, nombre: "Nabil Fekir", nacionalidad: "Francia", posiciones: ["MCO", "ED"], clubes: ["Real Betis", "Olympique de Lyon"], titulos: [], alias: ["Fekir"] },
  { id: 1195, nombre: "Isco", nacionalidad: "España", posiciones: ["MCO", "MC", "EI"], clubes: ["Real Madrid", "Real Betis", "Sevilla"], titulos: ["Champions League", "LaLiga"], alias: ["Isco Alarcon"] },
  { id: 1196, nombre: "Alexandre Lacazette", nacionalidad: "Francia", posiciones: ["DC"], clubes: ["Arsenal", "Olympique de Lyon"], titulos: [], alias: ["Lacazette"] },
  { id: 1197, nombre: "Eden Hazard", nacionalidad: "Bélgica", posiciones: ["EI", "MI", "MCO"], clubes: ["Real Madrid", "Chelsea", "Lille"], titulos: ["Champions League", "LaLiga", "Premier League", "Europa League"], alias: ["Hazard"] },
  { id: 1198, nombre: "Pepe Reina", nacionalidad: "España", posiciones: ["POR"], clubes: ["Liverpool", "Napoli", "Bayern Munich", "AC Milan", "Lazio", "Villarreal"], titulos: ["Champions League", "Bundesliga"], alias: ["Pepe Reina", "Reina"] }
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
  { nombre: "Cristiano Ronaldo", goles: 965, titulos: 36, ucl_goles: 140 },
  { nombre: "Lionel Messi", goles: 895, titulos: 48, ucl_goles: 129 },
  { nombre: "Robert Lewandowski", goles: 725, titulos: 31, ucl_goles: 105 },
  { nombre: "Luis Suárez", goles: 605, titulos: 26, ucl_goles: 27 },
  { nombre: "Karim Benzema", goles: 515, titulos: 35, ucl_goles: 90 },
  { nombre: "Neymar Jr", goles: 455, titulos: 29, ucl_goles: 43 },
  { nombre: "Zlatan Ibrahimović", goles: 561, titulos: 32, ucl_goles: 48 },
  { nombre: "Sergio Agüero", goles: 426, titulos: 21, ucl_goles: 41 },
  { nombre: "Radamel Falcao", goles: 350, titulos: 12, ucl_goles: 14 },
  { nombre: "Kylian Mbappé", goles: 425, titulos: 23, ucl_goles: 62 },
  { nombre: "Erling Haaland", goles: 345, titulos: 12, ucl_goles: 56 },
  { nombre: "Mohamed Salah", goles: 410, titulos: 13, ucl_goles: 53 },
  { nombre: "Thomas Müller", goles: 305, titulos: 35, ucl_goles: 57 },
  { nombre: "Antoine Griezmann", goles: 355, titulos: 7, ucl_goles: 42 },
  { nombre: "Harry Kane", goles: 495, titulos: 5, ucl_goles: 44 },
  { nombre: "Vinícius Júnior", goles: 165, titulos: 16, ucl_goles: 32 },
  { nombre: "Toni Kroos", goles: 85, titulos: 34, ucl_goles: 27 },
  { nombre: "Luka Modrić", goles: 120, titulos: 35, ucl_goles: 16 },
  { nombre: "Ángel Di María", goles: 230, titulos: 36, ucl_goles: 24 },
  { nombre: "James Rodríguez", goles: 175, titulos: 25, ucl_goles: 5 },
  { nombre: "Luis Díaz", goles: 145, titulos: 11, ucl_goles: 16 },
  { nombre: "Lamine Yamal", goles: 55, titulos: 5, ucl_goles: 11 }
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
// POOL DE RONDAS: BUSCAMINAS FUTBOLERO (12 OK + 4 MINAS)
// ==========================================
const POOL_BUSCAMINAS = [
  {
    titulo: "Jugaron en el Liverpool",
    correctos: [
      "Luis Díaz", "Mohamed Salah", "Virgil van Dijk", "Alisson Becker",
      "Trent Alexander-Arnold", "Luis Suárez", "Philippe Coutinho", "Xabi Alonso",
      "Javier Mascherano", "Roberto Firmino", "Fabinho", "Darwin Núñez"
    ],
    minas: ["Kevin De Bruyne", "Sergio Agüero", "Eden Hazard", "Bruno Fernandes"]
  },
  {
    titulo: "Jugaron en el Sporting de Lisboa",
    correctos: [
      "Cristiano Ronaldo", "Bruno Fernandes", "Nani", "Rafael Leão",
      "Rui Patrício", "Nuno Mendes", "Manuel Ugarte", "Marcos Acuña",
      "Raphinha", "Pedro Porro", "Viktor Gyökeres", "João Palhinha"
    ],
    minas: ["Enzo Fernández", "Éder Militão", "Ángel Di María", "Pepe"]
  },
  {
    titulo: "Ganaron la UEFA Champions League",
    correctos: [
      "Lionel Messi", "Cristiano Ronaldo", "Luka Modrić", "Toni Kroos",
      "Karim Benzema", "Neymar Jr", "Vinícius Júnior", "Robert Lewandowski",
      "Erling Haaland", "Jude Bellingham", "Rodri", "N'Golo Kanté"
    ],
    minas: ["Kylian Mbappé", "Gianluigi Buffon", "Zlatan Ibrahimović", "Antoine Griezmann"]
  },
  {
    titulo: "Jugaron en el Real Madrid",
    correctos: [
      "Cristiano Ronaldo", "Kylian Mbappé", "Jude Bellingham", "Vinícius Júnior",
      "James Rodríguez", "Ángel Di María", "Toni Kroos", "Luka Modrić",
      "Sergio Ramos", "Marcelo", "Casemiro", "Iker Casillas"
    ],
    minas: ["Lionel Messi", "Neymar Jr", "Luis Suárez", "Antoine Griezmann"]
  },
  {
    titulo: "Jugaron en el FC Barcelona",
    correctos: [
      "Lionel Messi", "Neymar Jr", "Luis Suárez", "Ronaldinho",
      "Andrés Iniesta", "Xavi Hernández", "Sergio Busquets", "Gerard Piqué",
      "Pedri", "Lamine Yamal", "Robert Lewandowski", "Frenkie de Jong"
    ],
    minas: ["Karim Benzema", "Toni Kroos", "Luka Modrić", "Sergio Ramos"]
  },
  {
    titulo: "Jugaron en el Paris Saint-Germain",
    correctos: [
      "Lionel Messi", "Neymar Jr", "Kylian Mbappé", "Ángel Di María",
      "Ronaldinho", "Zlatan Ibrahimović", "Edinson Cavani", "Marquinhos",
      "Ousmane Dembélé", "Vitinha", "Nuno Mendes", "Thiago Silva"
    ],
    minas: ["Karim Benzema", "Robert Lewandowski", "Erling Haaland", "Luka Modrić"]
  },
  {
    titulo: "Jugaron en el Bayern Munich",
    correctos: [
      "Luis Díaz", "Harry Kane", "Robert Lewandowski", "Manuel Neuer",
      "Thomas Müller", "Joshua Kimmich", "Jamal Musiala", "Toni Kroos",
      "James Rodríguez", "Arjen Robben", "Arturo Vidal", "Xabi Alonso"
    ],
    minas: ["Erling Haaland", "Jude Bellingham", "Marco Reus", "Mats Hummels"]
  }
];

function apiObtenerPartidaBuscaminas() {
  const dia = obtenerIndiceDia();
  const pool = [...POOL_BUSCAMINAS];
  let seed = dia + 777;
  for (let i = pool.length - 1; i > 0; i--) {
    seed = (seed * 9301 + 49297) % 233280;
    const j = Math.floor((seed / 233280) * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const rondas = pool.slice(0, 5).map((r, rIdx) => {
    const cartas = [
      ...r.correctos.map((nombre, i) => ({ id: `ok-${rIdx}-${i}`, nombre, esMina: false })),
      ...r.minas.map((nombre, i) => ({ id: `bomb-${rIdx}-${i}`, nombre, esMina: true }))
    ];
    let s = dia * 31 + rIdx * 97 + 19;
    for (let i = cartas.length - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      const j = Math.floor((s / 233280) * (i + 1));
      [cartas[i], cartas[j]] = [cartas[j], cartas[i]];
    }
    return { titulo: r.titulo, cartas };
  });

  return { meta: 45, rondas };
}

// ==========================================
// POOL DE RETOS: TOP 10
// ==========================================
const POOL_TOP10 = [
  {
    titulo: "Top 10 máximos goleadores históricos de la UEFA Champions League",
    etiquetaDato: "Goles UCL",
    lista: [
      { nombre: "Cristiano Ronaldo", dato: "140 goles" },
      { nombre: "Lionel Messi", dato: "129 goles" },
      { nombre: "Robert Lewandowski", dato: "105 goles" },
      { nombre: "Karim Benzema", dato: "90 goles" },
      { nombre: "Raúl González", dato: "71 goles" },
      { nombre: "Kylian Mbappé", dato: "62 goles" },
      { nombre: "Thomas Müller", dato: "57 goles" },
      { nombre: "Ruud van Nistelrooy", dato: "56 goles" },
      { nombre: "Erling Haaland", dato: "56 goles" },
      { nombre: "Mohamed Salah", dato: "53 goles" }
    ]
  },
  {
    titulo: "Top 10 fichajes más caros de la historia del fútbol",
    etiquetaDato: "Traspaso",
    lista: [
      { nombre: "Neymar Jr", dato: "222 M€" },
      { nombre: "Kylian Mbappé", dato: "180 M€" },
      { nombre: "Philippe Coutinho", dato: "135 M€" },
      { nombre: "Ousmane Dembélé", dato: "135 M€" },
      { nombre: "João Félix", dato: "127 M€" },
      { nombre: "Enzo Fernández", dato: "121 M€" },
      { nombre: "Antoine Griezmann", dato: "120 M€" },
      { nombre: "Jack Grealish", dato: "117 M€" },
      { nombre: "Cristiano Ronaldo", dato: "117 M€" },
      { nombre: "Declan Rice", dato: "116 M€" }
    ]
  },
  {
    titulo: "Top 10 máximas medias de EA Sports FC 26",
    etiquetaDato: "Media FC 26",
    lista: [
      { nombre: "Kylian Mbappé", dato: "91 GRL" },
      { nombre: "Rodri", dato: "91 GRL" },
      { nombre: "Erling Haaland", dato: "91 GRL" },
      { nombre: "Jude Bellingham", dato: "90 GRL" },
      { nombre: "Vinícius Júnior", dato: "90 GRL" },
      { nombre: "Lamine Yamal", dato: "90 GRL" },
      { nombre: "Mohamed Salah", dato: "90 GRL" },
      { nombre: "Harry Kane", dato: "90 GRL" },
      { nombre: "Virgil van Dijk", dato: "90 GRL" },
      { nombre: "Ousmane Dembélé", dato: "90 GRL" }
    ]
  },
  {
    titulo: "Top 10 máximos goleadores históricos de la Selección Colombia",
    etiquetaDato: "Goles Selección",
    lista: [
      { nombre: "Radamel Falcao", dato: "36 goles" },
      { nombre: "James Rodríguez", dato: "29 goles" },
      { nombre: "Arnoldo Iguarán", dato: "25 goles" },
      { nombre: "Faustino Asprilla", dato: "20 goles" },
      { nombre: "Luis Díaz", dato: "19 goles" },
      { nombre: "Freddy Rincón", dato: "17 goles" },
      { nombre: "Carlos Bacca", dato: "16 goles" },
      { nombre: "Teófilo Gutiérrez", dato: "15 goles" },
      { nombre: "Víctor Aristizábal", dato: "15 goles" },
      { nombre: "Adolfo Valencia", dato: "14 goles" }
    ]
  },
  {
    titulo: "Top 10 jugadores con más Balones de Oro / Podios históricos",
    etiquetaDato: "Balones de Oro",
    lista: [
      { nombre: "Lionel Messi", dato: "8 🏆" },
      { nombre: "Cristiano Ronaldo", dato: "5 🏆" },
      { nombre: "Michel Platini", dato: "3 🏆" },
      { nombre: "Johan Cruyff", dato: "3 🏆" },
      { nombre: "Marco van Basten", dato: "3 🏆" },
      { nombre: "Franz Beckenbauer", dato: "2 🏆" },
      { nombre: "Ronaldo Nazário", dato: "2 🏆" },
      { nombre: "Alfredo Di Stéfano", dato: "2 🏆" },
      { nombre: "Karl-Heinz Rummenigge", dato: "2 🏆" },
      { nombre: "Kevin Keegan", dato: "2 🏆" }
    ]
  }
];

function apiObtenerRetoTop10() {
  const dia = obtenerIndiceDia();
  return POOL_TOP10[dia % POOL_TOP10.length];
}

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
  const vistos = new Set();

  const todos = [...JUGADORES_DB];
  POOL_TOP10.forEach((reto, rIdx) => {
    reto.lista.forEach((item, iIdx) => {
      const existe = todos.some(j => normalizarTexto(j.nombre) === normalizarTexto(item.nombre));
      if (!existe) {
        todos.push({
          id: 90000 + rIdx * 20 + iIdx,
          nombre: item.nombre,
          nacionalidad: "",
          posiciones: [],
          alias: [item.nombre]
        });
      }
    });
  });

  for (const j of todos) {
    const key = normalizarTexto(j.nombre);
    if (vistos.has(key)) continue;
    const nombreN = key;
    const aliasN = (j.alias || []).map(normalizarTexto);
    const item = { id: j.id, nombre: j.nombre.trim(), pais: j.nacionalidad, posiciones: j.posiciones || [] };
    if (nombreN.startsWith(query) || aliasN.some(a => a.startsWith(query))) {
      empiezan.push(item);
      vistos.add(key);
    } else if (nombreN.includes(query) || aliasN.some(a => a.includes(query))) {
      contienen.push(item);
      vistos.add(key);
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
    nombre: jugador.nombre.trim(),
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
        ? { nombre: elegido.nombre.trim(), foto: obtenerUrlFoto(elegido.nombre) }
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
    nombre: jugador.nombre.trim(),
    foto: obtenerUrlFoto(jugador.nombre),
    clubes: reto.clubes
  };
}

function apiObtenerDuelosFactos() {
  const dia = obtenerIndiceDia();
  const pool = [...FACTOS_JUGADORES];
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
      izq: { nombre: j1.nombre.trim(), valor: j1[clave], foto: obtenerUrlFoto(j1.nombre) },
      der: { nombre: j2.nombre.trim(), valor: j2[clave], foto: obtenerUrlFoto(j2.nombre) }
    });
  }
  return duelos;
}

const FORMACIONES_EXTRA = [
  {
    nombre: "4-1-4-1",
    slots: [
      { id: 0, pos: "POR", x: 50, y: 88 },
      { id: 1, pos: "LD",  x: 84, y: 71 },
      { id: 2, pos: "DFC", x: 63, y: 74 },
      { id: 3, pos: "DFC", x: 37, y: 74 },
      { id: 4, pos: "LI",  x: 16, y: 71 },
      { id: 5, pos: "MCD", x: 50, y: 56 },
      { id: 6, pos: "MD",  x: 84, y: 39 },
      { id: 7, pos: "MC",  x: 63, y: 42 },
      { id: 8, pos: "MC",  x: 37, y: 42 },
      { id: 9, pos: "MI",  x: 16, y: 39 },
      { id: 10,pos: "DC",  x: 50, y: 15 }
    ]
  },
  {
    nombre: "3-5-2",
    slots: [
      { id: 0, pos: "POR", x: 50, y: 88 },
      { id: 1, pos: "DFC", x: 74, y: 72 },
      { id: 2, pos: "DFC", x: 50, y: 74 },
      { id: 3, pos: "DFC", x: 26, y: 72 },
      { id: 4, pos: "MD",  x: 86, y: 46 },
      { id: 5, pos: "MC",  x: 66, y: 49 },
      { id: 6, pos: "MCD", x: 50, y: 57 },
      { id: 7, pos: "MC",  x: 34, y: 49 },
      { id: 8, pos: "MI",  x: 14, y: 46 },
      { id: 9, pos: "DC",  x: 65, y: 18 },
      { id: 10,pos: "DC",  x: 35, y: 18 }
    ]
  }
];

const TODAS_LAS_FORMACIONES = [...FORMACIONES_F11, ...FORMACIONES_EXTRA];
let ultimaFormacionUsada = "";

function elegirFormacionAleatoriaSinRepetir() {
  const disponibles = TODAS_LAS_FORMACIONES.filter(f => f.nombre !== ultimaFormacionUsada);
  const pool = disponibles.length > 0 ? disponibles : TODAS_LAS_FORMACIONES;
  const elegida = pool[Math.floor(Math.random() * pool.length)];
  ultimaFormacionUsada = elegida.nombre;
  return { formacion: elegida.nombre, slots: elegida.slots };
}

const PAISES_WORLDCUP_EXTRA = [
  "Ghana", "Noruega", "Escocia", "Senegal", "Marruecos",
  "Japón", "Corea del Sur", "Egipto", "Nigeria", "Suiza", "Dinamarca", "Ecuador"
];

const CLUBES_F11_POR_DIFICULTAD = {
  champions: [
    "Real Madrid", "FC Barcelona", "Manchester City", "Bayern Munich",
    "Liverpool", "Paris Saint-Germain", "Arsenal", "Chelsea",
    "Manchester United", "Juventus", "Inter de Milán", "AC Milan", "Atlético de Madrid"
  ],
  europa: [
    "Borussia Dortmund", "Bayer Leverkusen", "AS Roma", "Napoli",
    "Tottenham Hotspur", "FC Porto", "Benfica", "Ajax",
    "Sevilla", "Villarreal", "AS Monaco", "RB Leipzig", "Aston Villa"
  ],
  conference: [
    "Sporting CP", "Fiorentina", "Atalanta", "Lazio",
    "Real Betis", "Real Sociedad", "PSV Eindhoven", "Feyenoord",
    "Olympique de Lyon", "Lille", "West Ham United", "Athletic Club", "Valencia"
  ]
};

// Base lista para el futuro modo FutHub11 América
const CLUBES_AMERICA_F11 = {
  libertadores: [
    "Flamengo", "Palmeiras", "River Plate", "Boca Juniors",
    "São Paulo", "Fluminense", "Atlético Nacional", "Grêmio", "Racing Club"
  ],
  clasicos_america: [
    "Santos", "Corinthians", "Independiente", "Junior de Barranquilla",
    "Millonarios", "Inter Miami"
  ]
};

function apiObtenerFormacionF11() {
  return elegirFormacionAleatoriaSinRepetir();
}

function apiSiguientePaisF11(posicionesLibres, usadosIds, evitarPais, dificultad = "normal") {
  const poolBase = dificultad === "worldcup"
    ? [...PAISES_F11, ...PAISES_WORLDCUP_EXTRA]
    : [...PAISES_F11];

  if (!posicionesLibres || posicionesLibres.length === 0) {
    return { pais: "Brasil", bandera: BANDERAS["Brasil"] };
  }
  const usadosSet = new Set(usadosIds);
  let paisesValidos = poolBase.filter(p =>
    JUGADORES_DB.some(j =>
      j.nacionalidad === p &&
      !usadosSet.has(j.id) &&
      (j.posiciones || []).some(pos => posicionesLibres.includes(pos))
    )
  );
  if (paisesValidos.length === 0) paisesValidos = [...poolBase];

  if (dificultad === "worldcup") {
    const wcDisponibles = paisesValidos.filter(p => PAISES_WORLDCUP_EXTRA.includes(p));
    if (wcDisponibles.length > 0 && Math.random() < 0.65) {
      paisesValidos = wcDisponibles;
    }
  }

  const sinRepetir = paisesValidos.filter(p => p.toLowerCase() !== (evitarPais || "").toLowerCase());
  const pool = sinRepetir.length > 0 ? sinRepetir : paisesValidos;
  const elegido = pool[Math.floor(Math.random() * pool.length)];
  return { pais: elegido, bandera: BANDERAS[elegido] };
}

function apiEvaluarJugadorF11(jugadorId, paisTurno) {
  const slotsRef = (typeof formacionF11Actual !== "undefined" && formacionF11Actual?.slots)
    ? formacionF11Actual.slots
    : TODAS_LAS_FORMACIONES[0].slots;

  const jugador = JUGADORES_DB.find(j => j.id === jugadorId);
  if (!jugador) return { valido: false, motivo: "Jugador no encontrado", slots_validos: [] };

  if (jugador.nacionalidad.toLowerCase() !== paisTurno.trim().toLowerCase()) {
    return {
      valido: false,
      motivo: `${jugador.nombre} es de ${jugador.nacionalidad}, no de ${paisTurno}.`,
      slots_validos: []
    };
  }

  const slotsValidos = slotsRef
    .filter(s => (jugador.posiciones || []).includes(s.pos))
    .map(s => s.id);

  return {
    valido: slotsValidos.length > 0,
    motivo: slotsValidos.length > 0 ? "" : `${jugador.nombre} (${(jugador.posiciones || []).join("/")}) no encaja en ningún puesto libre.`,
    nombre: jugador.nombre.trim(),
    pais: jugador.nacionalidad,
    posiciones: jugador.posiciones || [],
    foto: obtenerUrlFoto(jugador.nombre),
    slots_validos: slotsValidos
  };
}

function apiObtenerSolucionesF11(usadosIds) {
  const slotsRef = (typeof formacionF11Actual !== "undefined" && formacionF11Actual?.slots)
    ? formacionF11Actual.slots
    : TODAS_LAS_FORMACIONES[0].slots;

  const usadosSet = new Set(usadosIds);
  const soluciones = {};

  slotsRef.forEach(s => {
    let candidatos = JUGADORES_DB.filter(j => !usadosSet.has(j.id) && (j.posiciones || []).includes(s.pos));
    if (candidatos.length === 0) {
      candidatos = JUGADORES_DB.filter(j => (j.posiciones || []).includes(s.pos));
    }
    if (candidatos.length > 0) {
      const elegido = candidatos[0];
      usadosSet.add(elegido.id);
      soluciones[String(s.id)] = {
        nombre: elegido.nombre.trim(),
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

// ==========================================
// MOTOR FUTHUB11 CLUBS (CHAMPIONS / EUROPA / CONFERENCE)
// ==========================================
function apiObtenerFormacionF11Clubs() {
  return elegirFormacionAleatoriaSinRepetir();
}

function apiSiguienteClubF11(posicionesLibres, usadosIds, evitarClub, dificultad = "champions") {
  const poolBase = CLUBES_F11_POR_DIFICULTAD[dificultad] || CLUBES_F11_POR_DIFICULTAD.champions;
  const usadosSet = new Set(usadosIds);

  let clubesValidos = poolBase.filter(club =>
    JUGADORES_DB.some(j =>
      (j.clubes || []).includes(club) &&
      !usadosSet.has(j.id) &&
      (j.posiciones || []).some(pos => posicionesLibres.includes(pos))
    )
  );
  if (clubesValidos.length === 0) clubesValidos = [...poolBase];

  const sinRepetir = clubesValidos.filter(c => c.toLowerCase() !== (evitarClub || "").toLowerCase());
  const pool = sinRepetir.length > 0 ? sinRepetir : clubesValidos;
  const elegido = pool[Math.floor(Math.random() * pool.length)];

  return { club: elegido, escudo: obtenerUrlEscudo(elegido) };
}

function apiEvaluarJugadorF11Clubs(jugadorId, clubTurno) {
  const slotsRef = (typeof formacionF11CActual !== "undefined" && formacionF11CActual?.slots)
    ? formacionF11CActual.slots
    : TODAS_LAS_FORMACIONES[0].slots;

  const jugador = JUGADORES_DB.find(j => j.id === jugadorId);
  if (!jugador) return { valido: false, motivo: "Jugador no encontrado", slots_validos: [] };

  const jugoEnClub = (jugador.clubes || []).some(c => c.toLowerCase() === clubTurno.trim().toLowerCase());
  if (!jugoEnClub) {
    return {
      valido: false,
      motivo: `${jugador.nombre} no jugó en ${clubTurno}.`,
      slots_validos: []
    };
  }

  const slotsValidos = slotsRef
    .filter(s => (jugador.posiciones || []).includes(s.pos))
    .map(s => s.id);

  return {
    valido: slotsValidos.length > 0,
    motivo: slotsValidos.length > 0 ? "" : `${jugador.nombre} (${(jugador.posiciones || []).join("/")}) no encaja en ningún puesto libre.`,
    nombre: jugador.nombre.trim(),
    club: clubTurno,
    posiciones: jugador.posiciones || [],
    foto: obtenerUrlFoto(jugador.nombre),
    slots_validos: slotsValidos
  };
}

function apiObtenerSolucionesF11Clubs(usadosIds, dificultad = "champions") {
  const slotsRef = (typeof formacionF11CActual !== "undefined" && formacionF11CActual?.slots)
    ? formacionF11CActual.slots
    : TODAS_LAS_FORMACIONES[0].slots;

  const poolClubes = CLUBES_F11_POR_DIFICULTAD[dificultad] || CLUBES_F11_POR_DIFICULTAD.champions;
  const usadosSet = new Set(usadosIds);
  const soluciones = {};

  slotsRef.forEach(s => {
    let candidatos = JUGADORES_DB.filter(j =>
      !usadosSet.has(j.id) &&
      (j.posiciones || []).includes(s.pos) &&
      (j.clubes || []).some(c => poolClubes.includes(c))
    );
    if (candidatos.length === 0) {
      candidatos = JUGADORES_DB.filter(j => (j.posiciones || []).includes(s.pos));
    }
    if (candidatos.length > 0) {
      const elegido = candidatos[0];
      usadosSet.add(elegido.id);
      const clubMatch = (elegido.clubes || []).find(c => poolClubes.includes(c)) || (elegido.clubes || [])[0] || "Real Madrid";
      soluciones[String(s.id)] = {
        nombre: elegido.nombre.trim(),
        club: clubMatch,
        escudo: obtenerUrlEscudo(clubMatch),
        foto: obtenerUrlFoto(elegido.nombre)
      };
    } else {
      soluciones[String(s.id)] = { nombre: "Sin datos", club: "", escudo: "", foto: "" };
    }
  });
  return soluciones;
}


/* =====================================================================
   GameVerse — script.js
   1) DATOS  2) UTILIDADES  3) INTERFAZ  4) EVENTOS
   ===================================================================== */
 
/* ============================ 1) DATOS ============================== */
// Pokémon: arte oficial alojado en el repositorio PokeAPI/sprites (necesita Internet).
const arteOficial = (n) => `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${n}.png`;
// Resto: imágenes que tú descargas y guardas en la carpeta img/ (img/scorpion.png, etc.)
const imagenLocal = (id) => `img/${id}.png`;
 
const PERSONAJES = [
  /* ---------- MORTAL KOMBAT ---------- */
  { id:"scorpion", nombre:"Scorpion", franquicia:"Mortal Kombat", imagen:imagenLocal("scorpion"), tipo:"Espectro ninja",
    descripcion:"Espectro ninja que busca venganza, famoso por su cadena y su frase «Get over here».",
    origen:"Earthrealm (resucitado en el Netherrealm)", habilidades:["Teletransporte","Fuego infernal","Lanzamiento de cadena"],
    armas:["Kunai con cadena","Espada"], rivales:["Sub-Zero"], primeraAparicion:"Mortal Kombat (1992)",
    historia:"Hanzo Hasashi, miembro del clan Shirai Ryu, fue asesinado y regresó del Netherrealm como espectro en busca de venganza.",
    datosAdicionales:{ "Nombre real":"Hanzo Hasashi", "Clan":"Shirai Ryu" } },
  { id:"sub-zero", nombre:"Sub-Zero", franquicia:"Mortal Kombat", imagen:imagenLocal("sub-zero"), tipo:"Ninja criomante",
    descripcion:"Guerrero del clan Lin Kuei con control total sobre el hielo.",
    origen:"Earthrealm (China)", habilidades:["Crear y controlar hielo","Congelar rivales","Clon de hielo"],
    armas:["Armas y estacas de hielo"], aliados:["Raiden","Liu Kang"], primeraAparicion:"Mortal Kombat (1992)",
    historia:"El título de Sub-Zero lo han llevado dos hermanos del clan Lin Kuei: Bi-Han y, después, Kuai Liang.",
    datosAdicionales:{ "Clan":"Lin Kuei", "Hermanos":"Bi-Han y Kuai Liang" } },
  { id:"liu-kang", nombre:"Liu Kang", franquicia:"Mortal Kombat", imagen:imagenLocal("liu-kang"), tipo:"Monje Shaolin",
    descripcion:"Campeón del torneo Mortal Kombat y defensor de Earthrealm.",
    origen:"Earthrealm (China)", habilidades:["Bolas de fuego","Patada de bicicleta","Artes marciales"],
    aliados:["Raiden","Kung Lao","Johnny Cage"], rivales:["Shang Tsung"], primeraAparicion:"Mortal Kombat (1992)",
    historia:"Monje Shaolin que gana el torneo de Shang Tsung y se convierte en protector de Earthrealm.",
    datosAdicionales:{ "Estilo de combate":"Kung Fu" } },
  { id:"kitana", nombre:"Kitana", franquicia:"Mortal Kombat", imagen:imagenLocal("kitana"), tipo:"Princesa guerrera",
    descripcion:"Princesa de Edenia que lucha con sus abanicos de acero.",
    origen:"Edenia", habilidades:["Maestría con abanicos","Agilidad acrobática"],
    armas:["Abanicos de acero"], aliados:["Liu Kang"], rivales:["Mileena","Shao Kahn"], primeraAparicion:"Mortal Kombat II (1993)",
    historia:"Princesa edenia criada en Outworld por Shao Kahn, a quien termina enfrentando.",
    datosAdicionales:{ "Reino":"Edenia" } },
  { id:"mileena", nombre:"Mileena", franquicia:"Mortal Kombat", imagen:imagenLocal("mileena"), tipo:"Asesina híbrida",
    descripcion:"Clon de Kitana con rasgos tarkatanos y una furia violenta.",
    origen:"Outworld", habilidades:["Rodar como bola","Teletransporte","Combate ágil"],
    armas:["Sai"], aliados:["Shao Kahn"], rivales:["Kitana"], primeraAparicion:"Mortal Kombat II (1993)",
    historia:"Creada por Shang Tsung como clon de Kitana, mezclada con sangre tarkatana.",
    datosAdicionales:{ "Creador":"Shang Tsung" } },
  { id:"raiden", nombre:"Raiden", franquicia:"Mortal Kombat", imagen:imagenLocal("raiden"), tipo:"Dios del trueno",
    descripcion:"Dios del trueno y protector de Earthrealm.",
    origen:"Reino de los Dioses Antiguos / Earthrealm", habilidades:["Rayos y electricidad","Teletransporte","Vuelo"],
    aliados:["Liu Kang","Kung Lao","Johnny Cage"], rivales:["Shao Kahn","Shang Tsung"], primeraAparicion:"Mortal Kombat (1992)",
    historia:"Deidad que guía a los guerreros de Earthrealm en los torneos contra Outworld.",
    datosAdicionales:{ "Rol":"Protector de Earthrealm" } },
  { id:"johnny-cage", nombre:"Johnny Cage", franquicia:"Mortal Kombat", imagen:imagenLocal("johnny-cage"), tipo:"Actor y artista marcial",
    descripcion:"Estrella de cine de acción que demuestra que sus peleas son reales.",
    origen:"Earthrealm (Estados Unidos)", habilidades:["Patada de sombra","Puñetazo dividido","Artes marciales"],
    aliados:["Raiden","Liu Kang"], rivales:["Shang Tsung"], primeraAparicion:"Mortal Kombat (1992)",
    historia:"Actor de Hollywood que entra al torneo para probar que no es un farsante.",
    datosAdicionales:{ "Profesión":"Actor" } },
  { id:"kung-lao", nombre:"Kung Lao", franquicia:"Mortal Kombat", imagen:imagenLocal("kung-lao"), tipo:"Monje Shaolin",
    descripcion:"Monje que usa su sombrero de bordes afilados como arma.",
    origen:"Earthrealm (China)", habilidades:["Torbellino","Teletransporte","Lanzamiento de sombrero"],
    armas:["Sombrero de bordes cortantes"], aliados:["Liu Kang","Raiden"], rivales:["Shang Tsung"], primeraAparicion:"Mortal Kombat II (1993)",
    historia:"Descendiente del gran Kung Lao, campeón de torneos pasados, y amigo de Liu Kang.",
    datosAdicionales:{ "Orden":"Shaolin" } },
  { id:"smoke", nombre:"Smoke", franquicia:"Mortal Kombat", imagen:imagenLocal("smoke"), tipo:"Ninja Lin Kuei",
    descripcion:"Ninja del clan Lin Kuei vinculado al humo.",
    origen:"Earthrealm", habilidades:["Convertirse en humo","Sigilo"],
    primeraAparicion:"Mortal Kombat II (1993)",
    historia:"Guerrero del clan Lin Kuei; en algunas versiones de la saga es convertido en cíborg." ,
    datosAdicionales:{ "Clan":"Lin Kuei" } },
  { id:"reptile", nombre:"Reptile", franquicia:"Mortal Kombat", imagen:imagenLocal("reptile"), tipo:"Guerrero reptiliano",
    descripcion:"Guerrero zaterrano de aspecto reptil, sirviente de Shang Tsung y Shao Kahn.",
    origen:"Zaterra", habilidades:["Invisibilidad","Escupir ácido","Velocidad"],
    aliados:["Shang Tsung","Shao Kahn"], primeraAparicion:"Mortal Kombat (1992)",
    historia:"Último de su raza reptiliana de Zaterra; aparece como personaje secreto en el primer juego.",
    datosAdicionales:{ "Especie":"Zaterrano" } },
 
  /* ---------- SUPER MARIO ---------- */
  { id:"mario", nombre:"Mario", franquicia:"Super Mario", imagen:imagenLocal("mario"), tipo:"Héroe fontanero",
    descripcion:"El héroe del Reino Champiñón y mascota de Nintendo.",
    origen:"Reino Champiñón", habilidades:["Saltos","Bolas de fuego (Flor de Fuego)","Transformaciones con power-ups"],
    aliados:["Luigi","Peach","Yoshi","Toad"], rivales:["Bowser"], primeraAparicion:"Donkey Kong (1981)",
    historia:"Fontanero que rescata una y otra vez a la princesa Peach de Bowser.",
    datosAdicionales:{ "Especie":"Humano","Hermano":"Luigi" } },
  { id:"luigi", nombre:"Luigi", franquicia:"Super Mario", imagen:imagenLocal("luigi"), tipo:"Héroe fontanero",
    descripcion:"Hermano menor de Mario; salta más alto pero es más miedoso.",
    origen:"Reino Champiñón", habilidades:["Salto alto","Bolas de fuego"],
    aliados:["Mario","Peach"], rivales:["Bowser"], primeraAparicion:"Mario Bros. (1983)",
    historia:"Acompaña a su hermano en sus aventuras y protagoniza la saga Luigi's Mansion.",
    datosAdicionales:{ "Especie":"Humano" } },
  { id:"peach", nombre:"Princesa Peach", franquicia:"Super Mario", imagen:imagenLocal("peach"), tipo:"Princesa",
    descripcion:"Gobernante del Reino Champiñón, secuestrada con frecuencia por Bowser.",
    origen:"Reino Champiñón", habilidades:["Flotar con su falda","Magia"],
    aliados:["Mario","Luigi","Toad"], rivales:["Bowser"], primeraAparicion:"Super Mario Bros. (1985)",
    historia:"Princesa del Reino Champiñón que también juega papeles activos en varios juegos.",
    datosAdicionales:{ "Papel":"Gobernante" } },
  { id:"bowser", nombre:"Bowser", franquicia:"Super Mario", imagen:imagenLocal("bowser"), tipo:"Villano / Rey Koopa",
    descripcion:"Rey de los Koopa y archienemigo de Mario.",
    origen:"Reino Koopa", habilidades:["Aliento de fuego","Gran fuerza","Caparazón con pinchos"],
    rivales:["Mario","Luigi"], primeraAparicion:"Super Mario Bros. (1985)",
    historia:"Líder de los Koopa que intenta conquistar el Reino Champiñón y secuestrar a Peach.",
    datosAdicionales:{ "Especie":"Koopa" } },
  { id:"yoshi", nombre:"Yoshi", franquicia:"Super Mario", imagen:imagenLocal("yoshi"), tipo:"Aliado dinosaurio",
    descripcion:"Dinosaurio amistoso que ayuda a Mario.",
    origen:"Isla Yoshi", habilidades:["Lengua larga","Aleteo en el salto","Poner huevos"],
    aliados:["Mario","Luigi"], primeraAparicion:"Super Mario World (1990)",
    historia:"Montura y compañero de Mario en numerosas aventuras.",
    datosAdicionales:{ "Especie":"Yoshi" } },
  { id:"toad", nombre:"Toad", franquicia:"Super Mario", imagen:imagenLocal("toad"), tipo:"Ayudante",
    descripcion:"Habitante leal del Reino Champiñón y sirviente de Peach.",
    origen:"Reino Champiñón", habilidades:["Gran fuerza para su tamaño (varios juegos)"],
    aliados:["Peach","Mario"], primeraAparicion:"Super Mario Bros. (1985)",
    historia:"Uno de los súbditos más fieles de la princesa Peach.",
    datosAdicionales:{ "Especie":"Toad" } },
  { id:"daisy", nombre:"Princesa Daisy", franquicia:"Super Mario", imagen:imagenLocal("daisy"), tipo:"Princesa",
    descripcion:"Princesa de Sarasaland, enérgica y deportista.",
    origen:"Sarasaland", habilidades:["Deportes","Carreras"],
    aliados:["Mario","Luigi","Peach"], primeraAparicion:"Super Mario Land (1989)",
    historia:"Protagoniza el primer Super Mario Land como princesa rescatada y aparece en juegos deportivos y de karts.",
    datosAdicionales:{ "Reino":"Sarasaland" } },
  { id:"wario", nombre:"Wario", franquicia:"Super Mario", imagen:imagenLocal("wario"), tipo:"Antihéroe",
    descripcion:"Rival codicioso de Mario y protagonista de su propia saga.",
    origen:"Ciudad de Wario (Reino Champiñón)", habilidades:["Embestida de hombro","Gran fuerza"],
    rivales:["Mario"], primeraAparicion:"Super Mario Land 2: 6 Golden Coins (1992)",
    historia:"Busca tesoros y dinero; sus aventuras forman la serie Wario Land.",
    datosAdicionales:{ "Rasgo":"Codicia" } },
  { id:"waluigi", nombre:"Waluigi", franquicia:"Super Mario", imagen:imagenLocal("waluigi"), tipo:"Rival / Antihéroe",
    descripcion:"Compañero y rival de Wario, enemigo de Luigi.",
    origen:"Reino Champiñón", habilidades:["Deportes","Trucos sucios"],
    aliados:["Wario"], rivales:["Luigi"], primeraAparicion:"Mario Tennis (2000)",
    historia:"Aparece sobre todo en juegos deportivos y de fiesta.",
    datosAdicionales:{ "Aliado habitual":"Wario" } },
  { id:"rosalina", nombre:"Rosalina", franquicia:"Super Mario", imagen:imagenLocal("rosalina"), tipo:"Guardiana cósmica",
    descripcion:"Guardiana de los Destellos que viaja por el espacio.",
    origen:"Observatorio Cometa", habilidades:["Poderes cósmicos","Varita estelar"],
    aliados:["Mario","Destellos"], primeraAparicion:"Super Mario Galaxy (2007)",
    historia:"Cuida de los Destellos (Lumas) desde su observatorio en el espacio.",
    datosAdicionales:{ "Compañeros":"Destellos (Lumas)" } },
 
  /* ---------- POKÉMON ---------- */
  { id:"pikachu", nombre:"Pikachu", franquicia:"Pokémon", imagen:arteOficial(25), tipo:"Eléctrico",
    descripcion:"El Pokémon ratón eléctrico, mascota de la franquicia.",
    origen:"Región Kanto", habilidades:["Estática"], primeraAparicion:"Pokémon Rojo/Verde (1996)",
    historia:"Compañero de Ash en el anime; almacena electricidad en las mejillas.",
    datosAdicionales:{ "Nº Pokédex":"#025","Evoluciones":"Pichu → Pikachu → Raichu" } },
  { id:"charizard", nombre:"Charizard", franquicia:"Pokémon", imagen:arteOficial(6), tipo:"Fuego / Volador",
    descripcion:"Pokémon dragón-alado de fuego, última etapa de Charmander.",
    origen:"Región Kanto", habilidades:["Mar Llamas"], primeraAparicion:"Pokémon Rojo/Verde (1996)",
    historia:"Vuela alto y lanza llamas muy potentes.",
    datosAdicionales:{ "Nº Pokédex":"#006","Evoluciones":"Charmander → Charmeleon → Charizard" } },
  { id:"bulbasaur", nombre:"Bulbasaur", franquicia:"Pokémon", imagen:arteOficial(1), tipo:"Planta / Veneno",
    descripcion:"Pokémon semilla con un bulbo en el lomo.",
    origen:"Región Kanto", habilidades:["Espesura"], primeraAparicion:"Pokémon Rojo/Verde (1996)",
    historia:"Uno de los tres Pokémon iniciales de Kanto.",
    datosAdicionales:{ "Nº Pokédex":"#001","Evoluciones":"Bulbasaur → Ivysaur → Venusaur" } },
  { id:"squirtle", nombre:"Squirtle", franquicia:"Pokémon", imagen:arteOficial(7), tipo:"Agua",
    descripcion:"Pokémon tortuga pequeño con caparazón resistente.",
    origen:"Región Kanto", habilidades:["Torrente"], primeraAparicion:"Pokémon Rojo/Verde (1996)",
    historia:"Uno de los tres iniciales de Kanto; se esconde en su caparazón.",
    datosAdicionales:{ "Nº Pokédex":"#007","Evoluciones":"Squirtle → Wartortle → Blastoise" } },
  { id:"eevee", nombre:"Eevee", franquicia:"Pokémon", imagen:arteOficial(133), tipo:"Normal",
    descripcion:"Pokémon con múltiples evoluciones posibles.",
    origen:"Región Kanto", habilidades:["Fuga","Adaptable"], primeraAparicion:"Pokémon Rojo/Verde (1996)",
    historia:"Su estructura genética inestable le permite evolucionar de distintas formas.",
    datosAdicionales:{ "Nº Pokédex":"#133","Evoluciones":"Vaporeon, Jolteon, Flareon, Espeon, Umbreon, Leafeon, Glaceon, Sylveon" } },
  { id:"mewtwo", nombre:"Mewtwo", franquicia:"Pokémon", imagen:arteOficial(150), tipo:"Psíquico",
    descripcion:"Pokémon legendario creado mediante ingeniería genética.",
    origen:"Región Kanto", habilidades:["Presión"], primeraAparicion:"Pokémon Rojo/Verde (1996)",
    historia:"Creado a partir de material genético de Mew.",
    datosAdicionales:{ "Nº Pokédex":"#150","Evoluciones":"No evoluciona" } },
  { id:"mew", nombre:"Mew", franquicia:"Pokémon", imagen:arteOficial(151), tipo:"Psíquico",
    descripcion:"Pokémon singular, considerado ancestro de muchos otros.",
    origen:"Región Kanto", habilidades:["Sincronía"], primeraAparicion:"Pokémon Rojo/Verde (1996)",
    historia:"Se dice que contiene el ADN de todos los Pokémon.",
    datosAdicionales:{ "Nº Pokédex":"#151","Evoluciones":"No evoluciona" } },
  { id:"gengar", nombre:"Gengar", franquicia:"Pokémon", imagen:arteOficial(94), tipo:"Fantasma / Veneno",
    descripcion:"Pokémon sombra travieso que se oculta en la oscuridad.",
    origen:"Región Kanto", habilidades:["Cuerpo Maldito"], primeraAparicion:"Pokémon Rojo/Verde (1996)",
    historia:"Acecha a sus presas escondiéndose en las sombras.",
    datosAdicionales:{ "Nº Pokédex":"#094","Evoluciones":"Gastly → Haunter → Gengar" } },
  { id:"lucario", nombre:"Lucario", franquicia:"Pokémon", imagen:arteOficial(448), tipo:"Lucha / Acero",
    descripcion:"Pokémon aura capaz de leer las emociones.",
    origen:"Región Sinnoh", habilidades:["Intrépido","Justiciero"], primeraAparicion:"Pokémon Diamante/Perla (2006)",
    historia:"Percibe y controla el aura de los seres vivos.",
    datosAdicionales:{ "Nº Pokédex":"#448","Evoluciones":"Riolu → Lucario" } },
  { id:"snorlax", nombre:"Snorlax", franquicia:"Pokémon", imagen:arteOficial(143), tipo:"Normal",
    descripcion:"Pokémon enorme que pasa durmiendo la mayor parte del día.",
    origen:"Región Kanto", habilidades:["Inmunidad","Sebo"], primeraAparicion:"Pokémon Rojo/Verde (1996)",
    historia:"Famoso por bloquear caminos mientras duerme.",
    datosAdicionales:{ "Nº Pokédex":"#143","Evoluciones":"Munchlax → Snorlax" } },
 
  /* ---------- SONIC ---------- */
  { id:"sonic", nombre:"Sonic", franquicia:"Sonic the Hedgehog", imagen:imagenLocal("sonic"), tipo:"Héroe",
    descripcion:"Erizo azul de velocidad supersónica.",
    origen:"Mobius / Planeta Tierra (según la versión)", habilidades:["Supervelocidad","Spin Dash","Homing Attack"],
    aliados:["Tails","Knuckles","Amy Rose"], rivales:["Dr. Eggman","Metal Sonic"], primeraAparicion:"Sonic the Hedgehog (1991)",
    historia:"Frena los planes de Dr. Eggman viajando a toda velocidad.",
    datosAdicionales:{ "Especie":"Erizo" } },
  { id:"tails", nombre:"Tails", franquicia:"Sonic the Hedgehog", imagen:imagenLocal("tails"), tipo:"Aliado ingeniero",
    descripcion:"Zorro de dos colas, mecánico e inventor, mejor amigo de Sonic.",
    origen:"Isla del Oeste", habilidades:["Vuelo con sus colas","Ingeniería"], aliados:["Sonic"],
    primeraAparicion:"Sonic the Hedgehog 2 (1992)",
    historia:"Idolatra a Sonic y construye aviones como el Tornado.",
    datosAdicionales:{ "Especie":"Zorro" } },
  { id:"knuckles", nombre:"Knuckles", franquicia:"Sonic the Hedgehog", imagen:imagenLocal("knuckles"), tipo:"Guardián",
    descripcion:"Equidna fuerte, guardián de la Master Emerald.",
    origen:"Isla del Ángel", habilidades:["Gran fuerza","Planear","Escalar paredes"], aliados:["Sonic"],
    primeraAparicion:"Sonic the Hedgehog 3 (1994)",
    historia:"Protege la Master Emerald, al principio engañado por Eggman.",
    datosAdicionales:{ "Especie":"Equidna" } },
  { id:"amy-rose", nombre:"Amy Rose", franquicia:"Sonic the Hedgehog", imagen:imagenLocal("amy-rose"), tipo:"Aliada",
    descripcion:"Erizo rosa, fan de Sonic, con un gran martillo.",
    origen:"Mobius", habilidades:["Piko Piko Hammer"], aliados:["Sonic"],
    primeraAparicion:"Sonic CD (1993)",
    historia:"Persigue a Sonic y lo ayuda en sus aventuras.",
    datosAdicionales:{ "Especie":"Erizo" } },
  { id:"shadow", nombre:"Shadow", franquicia:"Sonic the Hedgehog", imagen:imagenLocal("shadow"), tipo:"Antihéroe",
    descripcion:"Erizo oscuro con gran velocidad y poderes del Caos.",
    origen:"Ark espacial", habilidades:["Chaos Control","Chaos Spear","Patines a reacción"],
    rivales:["Sonic"], primeraAparicion:"Sonic Adventure 2 (2001)",
    historia:"Creado por el profesor Gerald Robotnik como la Forma de Vida Definitiva.",
    datosAdicionales:{ "Especie":"Erizo" } },
  { id:"rouge", nombre:"Rouge", franquicia:"Sonic the Hedgehog", imagen:imagenLocal("rouge"), tipo:"Espía",
    descripcion:"Murciélago ladrona de joyas que trabaja como agente.",
    origen:"Mobius", habilidades:["Vuelo","Patada taladro"],
    primeraAparicion:"Sonic Adventure 2 (2001)",
    historia:"Colabora con la organización GUN y busca la Master Emerald.",
    datosAdicionales:{ "Especie":"Murciélago" } },
  { id:"silver", nombre:"Silver", franquicia:"Sonic the Hedgehog", imagen:imagenLocal("silver"), tipo:"Viajero del futuro",
    descripcion:"Erizo plateado con poderes psicoquinéticos.",
    origen:"Futuro de Mobius", habilidades:["Psicoquinesis","Levitación"], aliados:["Sonic"],
    primeraAparicion:"Sonic the Hedgehog (2006)",
    historia:"Viaja al pasado para cambiar un futuro devastado.",
    datosAdicionales:{ "Especie":"Erizo" } },
  { id:"blaze", nombre:"Blaze", franquicia:"Sonic the Hedgehog", imagen:imagenLocal("blaze"), tipo:"Princesa guardiana",
    descripcion:"Gata guardiana de las Sol Emeralds, con control del fuego.",
    origen:"Dimensión Sol", habilidades:["Piroquinesis"], aliados:["Sonic"],
    primeraAparicion:"Sonic Rush (2005)",
    historia:"Princesa de su mundo, protege las Sol Emeralds.",
    datosAdicionales:{ "Especie":"Gata" } },
  { id:"dr-eggman", nombre:"Dr. Eggman", franquicia:"Sonic the Hedgehog", imagen:imagenLocal("dr-eggman"), tipo:"Villano",
    descripcion:"Científico genio, archienemigo de Sonic.",
    origen:"Mobius", habilidades:["Ingeniería","Creación de robots"], rivales:["Sonic","Tails"],
    primeraAparicion:"Sonic the Hedgehog (1991)",
    historia:"Busca dominar el mundo con sus máquinas.",
    datosAdicionales:{ "Nombre real":"Ivo Robotnik","Especie":"Humano" } },
  { id:"metal-sonic", nombre:"Metal Sonic", franquicia:"Sonic the Hedgehog", imagen:imagenLocal("metal-sonic"), tipo:"Robot",
    descripcion:"Robot copia de Sonic creado por Eggman.",
    origen:"Laboratorio de Eggman", habilidades:["Velocidad comparable a Sonic","Vuelo"], rivales:["Sonic"],
    primeraAparicion:"Sonic CD (1993)",
    historia:"Diseñado para derrotar a Sonic y superarlo.",
    datosAdicionales:{ "Especie":"Robot" } }
];
 
/* ======================== 2) ESTADO Y UTILIDADES ==================== */
const CLAVE_FAVORITOS = "gameverse-favoritos";
const estado = { busqueda: "", franquicia: "todas", orden: "az", soloFavoritos: false, favoritos: cargarFavoritos(), ultimoFoco: null };
 
// localStorage guarda texto en el navegador; guardamos la lista de ids como JSON.
function cargarFavoritos() {
  try { return JSON.parse(localStorage.getItem(CLAVE_FAVORITOS)) || []; } catch (e) { return []; }
}
function guardarFavoritos() {
  try { localStorage.setItem(CLAVE_FAVORITOS, JSON.stringify(estado.favoritos)); } catch (e) { /* sin almacenamiento */ }
}
const esFavorito = (id) => estado.favoritos.includes(id);
 
// Quita acentos y mayúsculas para buscar de forma flexible.
function normalizar(texto) {
  return String(texto).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function textoBuscable(p) {
  return normalizar([p.nombre, p.franquicia, p.tipo, p.origen, ...(p.habilidades || [])].join(" "));
}
 
function obtenerFiltrados() {
  const q = normalizar(estado.busqueda.trim());
  const lista = PERSONAJES.filter((p) =>
    (estado.franquicia === "todas" || p.franquicia === estado.franquicia) &&
    (!estado.soloFavoritos || esFavorito(p.id)) &&
    (q === "" || textoBuscable(p).includes(q))
  );
  lista.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  if (estado.orden === "za") lista.reverse();
  return lista;
}
 
/* ============================ 3) INTERFAZ =========================== */
function crearElemento(etiqueta, clase, texto) {
  const el = document.createElement(etiqueta);
  if (clase) el.className = clase;
  if (texto !== undefined) el.textContent = texto; // textContent: seguro, no interpreta HTML
  return el;
}
 
// Crea la imagen; si falla la carga, la reemplaza por un aviso visible (sin imagen inventada).
function crearImagen(p, clase) {
  const img = document.createElement("img");
  img.className = clase;
  img.alt = `Imagen de ${p.nombre}, personaje de ${p.franquicia}`;
  img.loading = "lazy";
  img.addEventListener("error", () => {
    const aviso = crearElemento("div", clase + " sin-imagen", "Imagen no disponible");
    aviso.setAttribute("role", "img");
    aviso.setAttribute("aria-label", `Imagen no disponible de ${p.nombre}`);
    img.replaceWith(aviso);
  });
  img.src = p.imagen;
  return img;
}
 
function crearBotonFavorito(p) {
  const b = crearElemento("button", "fav");
  b.type = "button";
  b.dataset.favId = p.id;
  b.addEventListener("click", () => alternarFavorito(p.id));
  pintarBotonFavorito(b, p);
  return b;
}
function pintarBotonFavorito(b, p) {
  const f = esFavorito(p.id);
  b.textContent = f ? "★" : "☆";
  b.setAttribute("aria-pressed", String(f));
  b.setAttribute("aria-label", (f ? "Quitar de favoritos a " : "Añadir a favoritos a ") + p.nombre);
}
 
function crearTarjeta(p) {
  const tarjeta = crearElemento("article", "tarjeta");
  tarjeta.dataset.id = p.id;
  tarjeta.dataset.favorito = String(esFavorito(p.id));
 
  const abrir = crearElemento("button", "tarjeta__abrir");
  abrir.type = "button";
  abrir.setAttribute("aria-label", `Ver ficha de ${p.nombre}`);
 
  const cuerpo = crearElemento("div", "tarjeta__cuerpo");
  cuerpo.append(
    crearElemento("h3", "", p.nombre),
    crearElemento("span", "chip", p.franquicia),
    crearElemento("span", "chip tipo", p.tipo),
    crearElemento("p", "tarjeta__desc", p.descripcion),
    crearElemento("span", "ver", "Ver ficha completa →")
  );
  abrir.append(crearImagen(p, "tarjeta__img"), cuerpo);
  abrir.addEventListener("click", () => abrirFicha(p.id)); // evento creado junto con la tarjeta
 
  tarjeta.append(abrir, crearBotonFavorito(p));
  return tarjeta;
}
 
function renderCatalogo() {
  const contenedor = document.getElementById("contenedor");
  const lista = obtenerFiltrados();
  contenedor.replaceChildren(...lista.map(crearTarjeta));
  document.getElementById("mensajeVacio").hidden = lista.length > 0;
  document.getElementById("contador").textContent =
    `${lista.length} ${lista.length === 1 ? "personaje encontrado" : "personajes encontrados"} de ${PERSONAJES.length}`;
}
 
function llenarFranquicias() {
  const select = document.getElementById("filtroFranquicia");
  [...new Set(PERSONAJES.map((p) => p.franquicia))].forEach((f) => {
    const op = document.createElement("option");
    op.value = f; op.textContent = f;
    select.append(op);
  });
}
 
/* ---- Ficha detallada ---- */
function filasFicha(p) {
  const lista = (v) => (Array.isArray(v) ? v.join(", ") : v);
  const base = [
    ["Franquicia", p.franquicia], ["Tipo / categoría", p.tipo], ["Origen", p.origen],
    ["Primera aparición", p.primeraAparicion], ["Habilidades", lista(p.habilidades)],
    ["Armas", lista(p.armas)], ["Aliados", lista(p.aliados)], ["Rivales", lista(p.rivales)],
    ["Historia", p.historia]
  ];
  Object.entries(p.datosAdicionales || {}).forEach(([k, v]) => base.push([k, v]));
  // Solo se muestran los campos que existen (no se rellenan con datos inventados).
  return base.filter(([, v]) => v && String(v).trim() !== "");
}
 
function abrirFicha(id) {
  const p = PERSONAJES.find((x) => x.id === id);
  if (!p) { mostrarError("No se encontraron los datos del personaje."); return; }
  estado.ultimoFoco = document.activeElement;
  document.getElementById("fichaImagen").replaceChildren(crearImagen(p, "ficha__img"));
  document.getElementById("fichaTitulo").textContent = p.nombre;
  document.getElementById("fichaChips").replaceChildren(
    crearElemento("span", "chip", p.franquicia), crearElemento("span", "chip tipo", p.tipo));
  document.getElementById("fichaDesc").textContent = p.descripcion;
  const dl = document.getElementById("fichaDatos");
  dl.replaceChildren();
  filasFicha(p).forEach(([k, v]) => dl.append(crearElemento("dt", "", k), crearElemento("dd", "", v)));
  const bFav = document.getElementById("fichaFav");
  bFav.dataset.id = p.id;
  pintarFichaFav(p);
  document.getElementById("ficha").hidden = false;
  document.getElementById("btnCerrar").focus();
}
function pintarFichaFav(p) {
  const bFav = document.getElementById("fichaFav");
  const f = esFavorito(p.id);
  bFav.textContent = f ? "★ En favoritos" : "☆ Añadir a favoritos";
  bFav.setAttribute("aria-pressed", String(f));
}
function cerrarFicha() {
  document.getElementById("ficha").hidden = true;
  if (estado.ultimoFoco && document.contains(estado.ultimoFoco)) estado.ultimoFoco.focus();
}
 
function mostrarError(msg) {
  const e = document.getElementById("estadisticas");
  e.textContent = "⚠ " + msg;
}
 
/* ---- Favoritos ---- */
function alternarFavorito(id) {
  const i = estado.favoritos.indexOf(id);
  if (i >= 0) estado.favoritos.splice(i, 1); else estado.favoritos.push(id);
  guardarFavoritos();
  if (estado.soloFavoritos) { renderCatalogo(); }
  else {
    // Actualiza botones y tarjetas sin volver a dibujar todo (conserva el foco).
    document.querySelectorAll(".fav").forEach((b) => {
      const p = PERSONAJES.find((x) => x.id === b.dataset.favId);
      if (p) pintarBotonFavorito(b, p);
    });
    document.querySelectorAll(".tarjeta").forEach((t) => { t.dataset.favorito = String(esFavorito(t.dataset.id)); });
  }
  const abierta = document.getElementById("fichaFav").dataset.id;
  const pa = PERSONAJES.find((x) => x.id === abierta);
  if (pa && !document.getElementById("ficha").hidden) pintarFichaFav(pa);
}
 
/* ======= Los 4 métodos de selección del DOM (con funciones reales) ======= */
 
// getElementsByClassName: encuentra TODAS las tarjetas y resalta las favoritas.
function resaltarFavoritas() {
  const tarjetas = document.getElementsByClassName("tarjeta"); // HTMLCollection "viva"
  let total = 0;
  Array.from(tarjetas).forEach((t) => {
    const marcar = t.dataset.favorito === "true";
    t.classList.toggle("resaltada", marcar && !t.classList.contains("resaltada"));
    if (marcar) total++;
  });
  document.getElementById("estadisticas").textContent =
    total === 0 ? "No hay favoritos visibles para resaltar." : `Se alternó el resaltado en ${total} tarjeta(s) favorita(s).`;
}
 
// getElementsByTagName: cuenta imágenes, títulos y párrafos de la página.
function mostrarEstadisticas() {
  const imgs = document.getElementsByTagName("img").length;
  const titulos = document.getElementsByTagName("h3").length;
  const parrafos = document.getElementsByTagName("p").length;
  document.getElementById("estadisticas").textContent =
    `En la página hay ${imgs} imágenes, ${titulos} títulos de tarjeta y ${parrafos} párrafos.`;
}
 
// getElementsByName: lee el radio "densidad" seleccionado y cambia el tamaño de las tarjetas.
function aplicarDensidad() {
  const opciones = document.getElementsByName("densidad");
  let elegida = "comodo";
  for (const op of opciones) if (op.checked) elegida = op.value;
  document.getElementById("contenedor").classList.toggle("compacto", elegida === "compacto");
}
 
/* ============================ 4) EVENTOS ============================ */
function restablecer() {
  estado.busqueda = ""; estado.franquicia = "todas"; estado.orden = "az"; estado.soloFavoritos = false;
  document.getElementById("buscador").value = "";
  document.getElementById("filtroFranquicia").value = "todas";
  document.getElementById("orden").value = "az";
  sincronizarBotonesFavoritos();
  document.getElementById("estadisticas").textContent = "";
  renderCatalogo();
}
function sincronizarBotonesFavoritos() {
  document.getElementById("btnFavoritos").setAttribute("aria-pressed", String(estado.soloFavoritos));
}
function alternarSoloFavoritos() {
  estado.soloFavoritos = !estado.soloFavoritos;
  sincronizarBotonesFavoritos();
  renderCatalogo();
}
 
function iniciarEventos() {
  document.getElementById("buscador").addEventListener("input", (e) => { estado.busqueda = e.target.value; renderCatalogo(); });
  document.getElementById("filtroFranquicia").addEventListener("change", (e) => { estado.franquicia = e.target.value; renderCatalogo(); });
  document.getElementById("orden").addEventListener("change", (e) => { estado.orden = e.target.value; renderCatalogo(); });
  document.getElementById("btnReset").addEventListener("click", restablecer);
  document.getElementById("btnFavoritos").addEventListener("click", alternarSoloFavoritos);
  document.getElementById("navFavoritos").addEventListener("click", () => {
    alternarSoloFavoritos();
    document.getElementById("catalogo").scrollIntoView();
  });
  document.getElementById("btnResaltar").addEventListener("click", resaltarFavoritas);
  document.getElementById("btnEstadisticas").addEventListener("click", mostrarEstadisticas);
  document.getElementById("btnCerrar").addEventListener("click", cerrarFicha);
  document.getElementById("fichaFav").addEventListener("click", (e) => alternarFavorito(e.currentTarget.dataset.id));
  document.getElementById("ficha").addEventListener("click", (e) => { if (e.target.id === "ficha") cerrarFicha(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !document.getElementById("ficha").hidden) cerrarFicha(); });
  for (const radio of document.getElementsByName("densidad")) radio.addEventListener("change", aplicarDensidad);
}
 
document.addEventListener("DOMContentLoaded", () => {
  llenarFranquicias();
  iniciarEventos();
  aplicarDensidad();
  renderCatalogo();
});

/* ==========================================================================
   Aprendo Letras y Números — js/index.js
   Índice:
      1. Configuración y datos
      2. Utilidades generales
      3. Almacenamiento (localStorage con aviso si no se puede guardar)
      4. Estado de la aplicación
      5. Estrellas (compartidas entre «Escribir» y «Jugar»)
      6. Temas de colores
      7. Voz (español latinoamericano, femenina)
      8. Pestañas de navegación
      9. Navegador de fichas (componente común de Letras, Números y Sílabas)
     10. Sección de letras
     11. Sección de números
     12. Sección de sílabas
     13. Sección para escribir (repasar con el dedo)
     14. Juego
     15. Compartir
     16. Inicio
   ========================================================================== */

"use strict";

/* ==========================================================================
   1. Configuración y datos
   ========================================================================== */

// Abecedario español (27 letras). «nombre» es cómo se llama la letra.
// «voz» (opcional) es una guía fonética para las voces que pronuncian mal el nombre.
const LETRAS = [
  { letra: "A", nombre: "a",         palabra: "Abeja",     emoji: "🐝" },
  { letra: "B", nombre: "be",        palabra: "Ballena",   emoji: "🐋", voz: "bé" },
  { letra: "C", nombre: "ce",        palabra: "Casa",      emoji: "🏠" },
  { letra: "D", nombre: "de",        palabra: "Dado",      emoji: "🎲" },
  { letra: "E", nombre: "e",         palabra: "Elefante",  emoji: "🐘" },
  { letra: "F", nombre: "efe",       palabra: "Fresa",     emoji: "🍓" },
  { letra: "G", nombre: "ge",        palabra: "Gato",      emoji: "🐱" },
  { letra: "H", nombre: "hache",     palabra: "Helado",    emoji: "🍦" },
  { letra: "I", nombre: "i",         palabra: "Isla",      emoji: "🏝️" },
  { letra: "J", nombre: "jota",      palabra: "Jirafa",    emoji: "🦒" },
  { letra: "K", nombre: "ka",        palabra: "Kiwi",      emoji: "🥝" },
  { letra: "L", nombre: "ele",       palabra: "León",      emoji: "🦁" },
  { letra: "M", nombre: "eme",       palabra: "Manzana",   emoji: "🍎" },
  { letra: "N", nombre: "ene",       palabra: "Nube",      emoji: "☁️", voz: "éne" },
  { letra: "Ñ", nombre: "eñe",       palabra: "Ñandú",     emoji: "🐦" },
  { letra: "O", nombre: "o",         palabra: "Oso",       emoji: "🐻" },
  { letra: "P", nombre: "pe",        palabra: "Pato",      emoji: "🦆" },
  { letra: "Q", nombre: "cu",        palabra: "Queso",     emoji: "🧀", voz: "cú" },
  { letra: "R", nombre: "erre",      palabra: "Ratón",     emoji: "🐭" },
  { letra: "S", nombre: "ese",       palabra: "Sol",       emoji: "☀️" },
  { letra: "T", nombre: "te",        palabra: "Tortuga",   emoji: "🐢" },
  { letra: "U", nombre: "u",         palabra: "Uvas",      emoji: "🍇" },
  { letra: "V", nombre: "uve",       palabra: "Vaca",      emoji: "🐮" },
  { letra: "W", nombre: "uve doble", palabra: "Wafle",     emoji: "🧇", voz: "doble u" },
  { letra: "X", nombre: "equis",     palabra: "Xilófono",  emoji: "🎶" },
  { letra: "Y", nombre: "ye",        palabra: "Yoyó",      emoji: "🪀" },
  { letra: "Z", nombre: "zeta",      palabra: "Zanahoria", emoji: "🥕" }
];

// Familias de sílabas: cada una con sus sílabas y una palabra de ejemplo.
// Formato de cada sílaba: [sílaba, palabra, dibujo].
const SILABAS = [
  { familia: "M",  silabas: [["ma", "Mano", "🖐️"], ["me", "Mesa", "🪑"], ["mi", "Miel", "🍯"], ["mo", "Mono", "🐒"], ["mu", "Mundo", "🌍"]] },
  { familia: "P",  silabas: [["pa", "Pato", "🦆"], ["pe", "Pera", "🍐"], ["pi", "Piña", "🍍"], ["po", "Pollo", "🐔"], ["pu", "Pulpo", "🐙"]] },
  { familia: "S",  silabas: [["sa", "Sapo", "🐸"], ["se", "Semilla", "🌱"], ["si", "Silla", "🪑"], ["so", "Sol", "☀️"], ["su", "Sushi", "🍣"]] },
  { familia: "L",  silabas: [["la", "Lápiz", "✏️"], ["le", "León", "🦁"], ["li", "Limón", "🍋"], ["lo", "Loro", "🦜"], ["lu", "Luna", "🌙"]] },
  { familia: "T",  silabas: [["ta", "Taza", "☕"], ["te", "Teléfono", "📞"], ["ti", "Tigre", "🐯"], ["to", "Tomate", "🍅"], ["tu", "Tulipán", "🌷"]] },
  { familia: "N",  silabas: [["na", "Naranja", "🍊"], ["ne", "Nevado", "🏔️"], ["ni", "Nieve", "❄️"], ["no", "Nopal", "🌵"], ["nu", "Nube", "☁️"]] },
  { familia: "Ñ",  silabas: [["ña", "Ñandú", "🐦"], ["ñe", "Ñeque", "💪"], ["ñi", "Ñire", "🌳"], ["ño", "Ñoqui", "🍝"], ["ñu", "Ñu", "🦬"]] },
  { familia: "D",  silabas: [["da", "Dado", "🎲"], ["de", "Dedo", "☝️"], ["di", "Dinosaurio", "🦕"], ["do", "Dona", "🍩"], ["du", "Ducha", "🚿"]] },
  { familia: "B",  silabas: [["ba", "Ballena", "🐋"], ["be", "Bebé", "👶"], ["bi", "Bicicleta", "🚲"], ["bo", "Bota", "👢"], ["bu", "Búho", "🦉"]] },
  { familia: "R",  silabas: [["ra", "Ratón", "🐭"], ["re", "Regalo", "🎁"], ["ri", "Río", "🏞️"], ["ro", "Rosa", "🌹"], ["ru", "Rueda", "🛞"]] },
  { familia: "F",  silabas: [["fa", "Familia", "👪"], ["fe", "Feria", "🎡"], ["fi", "Fiesta", "🎉"], ["fo", "Foca", "🦭"], ["fu", "Fuego", "🔥"]] },
  { familia: "C",  silabas: [["ca", "Casa", "🏠"], ["ce", "Cebra", "🦓"], ["ci", "Cine", "🎬"], ["co", "Conejo", "🐰"], ["cu", "Cuchara", "🥄"]] },
  { familia: "Q",  silabas: [["que", "Queso", "🧀"], ["qui", "Quitasol", "⛱️"]] },
  { familia: "G",  silabas: [["ga", "Gato", "🐱"], ["gue", "Guepardo", "🐆"], ["gui", "Guitarra", "🎸"], ["go", "Gorila", "🦍"], ["gu", "Gusano", "🐛"]] },
  { familia: "J",  silabas: [["ja", "Jabón", "🧼"], ["je", "Jeringa", "💉"], ["ji", "Jirafa", "🦒"], ["jo", "Joya", "💎"], ["ju", "Jugo", "🧃"]] },
  { familia: "V",  silabas: [["va", "Vaca", "🐮"], ["ve", "Vela", "🕯️"], ["vi", "Violín", "🎻"], ["vo", "Volcán", "🌋"], ["vu", "Vuelo", "✈️"]] },
  { familia: "H",  silabas: [["ha", "Hada", "🧚"], ["he", "Helado", "🍦"], ["hi", "Hielo", "🧊"], ["ho", "Hormiga", "🐜"], ["hu", "Huevo", "🥚"]] },
  { familia: "Y",  silabas: [["ya", "Yate", "🛥️"], ["ye", "Yema", "🍳"], ["yi", "Yincana", "🏃"], ["yo", "Yoyó", "🪀"], ["yu", "Yuca", "🍠"]] },
  { familia: "Z",  silabas: [["za", "Zapato", "👟"], ["ze", "Zeta", "🔤"], ["zi", "Zigzag", "〰️"], ["zo", "Zorro", "🦊"], ["zu", "Zueco", "👞"]] },
  { familia: "Ll", silabas: [["lla", "Llave", "🔑"], ["lle", "Llevar", "👜"], ["lli", "Lliclla", "🧣"], ["llo", "Llorar", "😢"], ["llu", "Lluvia", "🌧️"]] },
  { familia: "Ch", silabas: [["cha", "Chaqueta", "🧥"], ["che", "Chef", "🧑‍🍳"], ["chi", "Chile", "🌶️"], ["cho", "Chocolate", "🍫"], ["chu", "Chupetín", "🍭"]] }
].map(({ familia, silabas }) => ({
  familia,
  silabas: silabas.map(([silaba, palabra, emoji]) => ({ silaba, palabra, emoji, familia }))
}));

// Todas las sílabas juntas, en una sola lista.
const TODAS_SILABAS = SILABAS.flatMap((f) => f.silabas);

// Pronunciación de las sílabas en español latinoamericano.
// Las voces suelen leer una sílaba suelta como si fuera una sigla o una letra
// («cu» → «ciu», «ce» → «letra ce»). Para evitarlo se le da a la voz:
//  - la sílaba con tilde, así la lee como palabra («ma» → «má», «cu» → «cú»);
//  - la forma latina en los casos especiales: seseo (ce → sé, za → sá),
//    yeísmo (lla → yá) y la h que no suena (ha → á).
const PRONUNCIACION_SILABAS = {
  ce: "sé", ci: "sí",
  za: "sá", ze: "sé", zi: "sí", zo: "só", zu: "sú",
  lla: "yá", lle: "yé", lli: "yí", llo: "yó", llu: "yú",
  ha: "á", he: "é", hi: "í", ho: "ó", hu: "ú"
};
const VOCAL_CON_TILDE = { a: "á", e: "é", i: "í", o: "ó", u: "ú" };

// Texto que se le da a la voz para pronunciar bien una sílaba.
function pronunciarSilaba(silaba) {
  return PRONUNCIACION_SILABAS[silaba] || silaba.slice(0, -1) + VOCAL_CON_TILDE[silaba.slice(-1)];
}

// Dibujos que se usan para contar (se repiten en ciclo según el número).
const DIBUJOS = ["🍎", "🐶", "⭐", "🐟", "🌸", "🚗", "🍌", "🐞", "🎈", "🧸"];

// Nombres de los números del 0 al 29 (los que no siguen una regla fija).
const UNIDADES = [
  "cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve",
  "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve",
  "veinte", "veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve"
];

// Nombres de las decenas a partir del 30.
const DECENAS = { 3: "treinta", 4: "cuarenta", 5: "cincuenta", 6: "sesenta", 7: "setenta", 8: "ochenta", 9: "noventa" };

// Hasta qué número se puede contar.
const LIMITE = { minimo: 1, maximo: 100, porDefecto: 10 };

// Frases para animar al niño.
const FRASES = {
  acierto: ["¡Muy bien!", "¡Excelente!", "¡Lo lograste!", "¡Genial!", "¡Bravo!"],
  error: ["¡Casi! Inténtalo otra vez.", "¡Uy! Prueba con otra.", "¡Tú puedes! Intenta de nuevo."],
  trazoCorto: ["¡Casi! Repasa toda la línea.", "¡Sigue! Te falta un poquito."],
  trazoFuera: ["¡Intenta no salirte de la línea!", "¡Despacio! Sigue el camino."]
};

// Claves usadas en localStorage.
const CLAVES = {
  tema: "aprendo.tema",
  sonido: "aprendo.sonido",
  estrellas: "aprendo.estrellas",
  limite: "aprendo.limite",
  escritura: "aprendo.escritura",
  voz: "aprendo.voz"
};

// Temas válidos y el color de la barra del navegador para cada uno.
const TEMAS = { claro: "#ffffff", oscuro: "#23263a", pastel: "#fffdfd", contraste: "#000000" };

// Opciones de la voz: español latinoamericano femenino, despacio y con tono alegre.
const VOZ = {
  idioma: "es-MX",
  // Variantes latinoamericanas en orden de preferencia.
  latinos: [
    "es-mx", "es-419", "es-us", "es-co", "es-ar", "es-cl", "es-pe", "es-ve",
    "es-ec", "es-gt", "es-cr", "es-pa", "es-do", "es-pr", "es-uy", "es-py",
    "es-bo", "es-sv", "es-hn", "es-ni", "es-cu"
  ],
  // El navegador no dice si una voz es de mujer u hombre; se reconoce por el nombre.
  femeninas: /(paulina|m[oó]nica|sabina|paloma|dalia|elena|helena|elvira|laura|luc[ií]a|marisol|camila|valeria|valentina|francisca|catalina|salom[eé]|andrea|yolanda|tania|karla|karina|belkys|mar[ií]a|marta|margarita|ramona|sof[ií]a|lorena|paola|isabela|ang[eé]lica|soledad|ximena|renata|google|female|mujer|femenin)/i,
  masculinas: /(jorge|juan|diego|carlos|enrique|pablo|ra[uú]l|[aá]lvaro|gonzalo|tom[aá]s|andr[eé]s|gerardo|emilio|lorenzo|federico|mateo|rodrigo|sebasti[aá]n|alonso|alex|jos[eé]|luis|manuel|roberto|v[ií]ctor|mario|marcelo|\bmale\b|hombre|masculin)/i,
  velocidad: 0.85,
  velocidadSilabas: 0.7, // más despacio para que cada sílaba se distinga
  tono: 1.15,
  esperaMaxima: 4000 // por si el navegador no avisa que terminó de hablar
};

// Ajustes para revisar lo que el niño escribe (valores generosos para 3-5 años).
const ESCRITURA = {
  coberturaMinima: 0.5, // parte de la letra guía que debe repasarse
  fueraMaximo: 0.4,     // parte del trazo que puede quedar fuera de la guía
  pasoMuestreo: 4       // cada cuántos píxeles se revisa el dibujo
};

/* ==========================================================================
   2. Utilidades generales
   ========================================================================== */

// Atajos para buscar elementos.
const $ = (id) => document.getElementById(id);
const $$ = (selector, raiz = document) => [...raiz.querySelectorAll(selector)];

// Devuelve un elemento al azar de una lista.
const alAzar = (lista) => lista[Math.floor(Math.random() * lista.length)];

// Crea la lista de números enteros desde «desde» hasta «hasta» (incluidos).
const rango = (desde, hasta) => Array.from({ length: hasta - desde + 1 }, (_, i) => desde + i);

// Limita un número entre un mínimo y un máximo.
const acotar = (valor, minimo, maximo) => Math.min(maximo, Math.max(minimo, valor));

// Mezcla una lista (algoritmo de Fisher-Yates) y devuelve una copia.
function mezclar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// Quita tildes y espacios extra para comparar palabras («dieciséis» = «dieciseis»).
const sinTildes = (texto) => texto.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ");

// Convierte un número del 0 al 100 en palabras: 47 → «cuarenta y siete».
function numeroEnLetras(n) {
  if (n === 100) return "cien";
  if (n < 30) return UNIDADES[n];
  const decena = DECENAS[Math.floor(n / 10)];
  const unidad = n % 10;
  return unidad === 0 ? decena : `${decena} y ${UNIDADES[unidad]}`;
}

// Datos de un número: valor, nombre y dibujo para contarlo.
const datoNumero = (valor) => ({ valor, nombre: numeroEnLetras(valor), emoji: DIBUJOS[(valor - 1) % DIBUJOS.length] });

// Busca los datos de una letra por su carácter («B» → { nombre: "be", … }).
const datoLetra = (letra) => LETRAS.find((l) => l.letra === letra);

// Texto que se le da a la voz para decir el nombre de una letra («cú» para la Q).
const pronunciar = (dato) => dato.voz || dato.nombre;

// Crea un elemento HTML con clase, texto y atributos opcionales.
function crear(etiqueta, { clase, texto, atributos = {} } = {}) {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto !== undefined) elemento.textContent = texto;
  Object.entries(atributos).forEach(([nombre, valor]) => elemento.setAttribute(nombre, valor));
  return elemento;
}

// Crea una ficha (botón grande de color) para las rejillas y el juego.
function crearFicha(texto, etiqueta, alPulsar) {
  const ficha = crear("button", { clase: "ficha", texto, atributos: { type: "button", "aria-label": etiqueta } });
  ficha.addEventListener("click", alPulsar);
  return ficha;
}

// Conecta un grupo de botones alternables (modos, límites…) a una acción.
function conectarGrupo(selector, alElegir) {
  $$(selector).forEach((boton) => boton.addEventListener("click", () => alElegir(boton)));
}

// Marca como presionado el botón del grupo que cumple la condición.
function marcarGrupo(selector, estaActivo) {
  $$(selector).forEach((boton) => boton.setAttribute("aria-pressed", String(estaActivo(boton))));
}

// Vuelve a lanzar una animación CSS quitando y poniendo la clase.
function reiniciarAnimacion(elemento, clase = "animar-rebote") {
  elemento.classList.remove(clase);
  void elemento.offsetWidth; // fuerza al navegador a recalcular
  elemento.classList.add(clase);
}

// Lee el valor de una variable CSS del tema actual (por ejemplo, «--color-trazo»).
const variableCss = (nombre) => getComputedStyle(document.documentElement).getPropertyValue(nombre).trim();

// Dibuja un emoji «cantidad» veces, agrupado de 10 en 10 para contar más fácil.
function dibujarObjetos(contenedor, emoji, cantidad) {
  contenedor.replaceChildren();
  contenedor.classList.toggle("contador--muchos", cantidad > 10);
  let grupo = null;
  for (let i = 0; i < cantidad; i++) {
    if (i % 10 === 0) grupo = contenedor.appendChild(crear("span", { clase: "contador__grupo" }));
    grupo.appendChild(crear("span", { clase: "contador__objeto", texto: emoji }));
  }
}

// Devuelve todos los objetos dibujados dentro de un contador, en orden.
const objetosDe = (contenedor) => $$(".contador__objeto", contenedor);

// Abre o cierra un <dialog> (con respaldo para navegadores antiguos).
function abrirDialogo(dialogo) {
  if (typeof dialogo.showModal === "function") {
    if (!dialogo.open) dialogo.showModal();
  } else {
    dialogo.setAttribute("open", "");
  }
}

function cerrarDialogo(dialogo) {
  if (typeof dialogo.close === "function") dialogo.close();
  else dialogo.removeAttribute("open");
}

// Muestra un aviso flotante durante unos segundos.
let temporizadorAviso = null;
function mostrarAviso(texto) {
  const aviso = $("aviso");
  aviso.textContent = texto;
  aviso.hidden = false;
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => { aviso.hidden = true; }, 2500);
}

// Muestra un mensaje de ánimo en un párrafo y lo dice en voz alta.
function anunciar(elemento, frase, adorno = "") {
  elemento.textContent = adorno ? `${frase} ${adorno}` : frase;
  hablar(frase);
}

/* ==========================================================================
   3. Almacenamiento
   ========================================================================== */

// Encapsula localStorage: si no se puede guardar, pregunta al usuario qué hacer.
const almacen = {
  disponible: false, // localStorage funciona
  sinGuardar: false, // el usuario eligió continuar sin guardar

  // Comprueba si localStorage permite escribir y borrar.
  probar() {
    try {
      const prueba = "__aprendo_prueba__";
      window.localStorage.setItem(prueba, prueba);
      window.localStorage.removeItem(prueba);
      this.disponible = true;
    } catch (error) {
      this.disponible = false;
    }
    return this.disponible;
  },

  // Lee un valor guardado; si no existe o no se puede, devuelve el valor por defecto.
  leer(clave, porDefecto) {
    if (!this.disponible) return porDefecto;
    try {
      const valor = window.localStorage.getItem(clave);
      return valor === null ? porDefecto : valor;
    } catch (error) {
      return porDefecto;
    }
  },

  // Guarda un valor; si falla, abre el diálogo para preguntar qué hacer.
  guardar(clave, valor) {
    if (this.sinGuardar) return;
    try {
      window.localStorage.setItem(clave, String(valor));
      this.disponible = true;
    } catch (error) {
      this.disponible = false;
      this.preguntar();
    }
  },

  // Abre el diálogo «No se pueden guardar los datos».
  preguntar() {
    if (!this.sinGuardar) abrirDialogo($("dialogo-almacenamiento"));
  }
};

// Guarda de nuevo todo el estado actual (se usa al reintentar).
function guardarTodo() {
  almacen.guardar(CLAVES.tema, estado.tema);
  almacen.guardar(CLAVES.sonido, estado.sonido ? "si" : "no");
  almacen.guardar(CLAVES.voz, estado.voz);
  almacen.guardar(CLAVES.estrellas, estado.estrellas);
  almacen.guardar(CLAVES.limite, estado.limite);
  almacen.guardar(CLAVES.escritura, estado.escritura.modo);
}

// Conecta los botones del diálogo de almacenamiento.
function iniciarDialogoAlmacenamiento() {
  const dialogo = $("dialogo-almacenamiento");

  $("boton-reintentar-guardado").addEventListener("click", () => {
    if (almacen.probar()) {
      cerrarDialogo(dialogo);
      guardarTodo();
      mostrarAviso("✅ ¡Ahora sí se guardan los datos!");
    } else {
      mostrarAviso("Todavía no se puede guardar. Revisa la configuración del navegador.");
    }
  });

  const continuarSinGuardar = () => { almacen.sinGuardar = true; };
  $("boton-continuar-sin-guardar").addEventListener("click", () => {
    continuarSinGuardar();
    cerrarDialogo(dialogo);
  });
  // Cerrar con la tecla Escape también significa «continuar sin guardar».
  dialogo.addEventListener("cancel", continuarSinGuardar);
}

/* ==========================================================================
   4. Estado de la aplicación
   ========================================================================== */
const estado = {
  tema: "claro",
  sonido: true,
  voz: "auto",               // voz elegida por el usuario («auto» = automática)
  estrellas: 0,
  limite: LIMITE.porDefecto, // hasta qué número se cuenta
  contando: false,
  juego: {
    modo: "letras",   // «letras», «silabas» o «numeros»
    respuesta: null,  // valor correcto de la pregunta actual
    frase: "",        // frase que se lee en voz alta
    resuelta: false,
    interpretar: null // convierte lo escrito por el niño en una respuesta
  },
  escritura: {
    modo: "letras",     // «letras», «numeros», «silabas» o «ambos»
    tipo: "mayuscula",  // «mayuscula» o «minuscula»
    indice: 0,          // posición en la lista de cosas para escribir
    trazos: [],         // líneas dibujadas por el niño (listas de puntos)
    resuelta: false
  }
};

/* ==========================================================================
   5. Estrellas
   ========================================================================== */

// Muestra la cantidad de estrellas en todos los marcadores de la página.
function pintarEstrellas(animar = true) {
  $$("[data-estrellas]").forEach((contador) => {
    contador.textContent = estado.estrellas;
    if (animar) reiniciarAnimacion(contador.parentElement);
  });
}

// Suma una estrella, la muestra y la guarda.
function sumarEstrella() {
  estado.estrellas++;
  pintarEstrellas();
  almacen.guardar(CLAVES.estrellas, estado.estrellas);
}

// Carga las estrellas guardadas y conecta el botón para reiniciarlas.
function iniciarEstrellas() {
  const guardadas = parseInt(almacen.leer(CLAVES.estrellas, "0"), 10);
  estado.estrellas = Number.isFinite(guardadas) && guardadas > 0 ? guardadas : 0;
  pintarEstrellas(false);

  $("boton-reiniciar-estrellas").addEventListener("click", () => {
    if (!window.confirm("¿Quieres borrar todas las estrellas?")) return;
    estado.estrellas = 0;
    pintarEstrellas();
    almacen.guardar(CLAVES.estrellas, 0);
  });
}

/* ==========================================================================
   6. Temas de colores
   ========================================================================== */

// Aplica un tema al documento, actualiza la barra del navegador y el lienzo.
function aplicarTema(tema) {
  if (!(tema in TEMAS)) tema = "claro";
  estado.tema = tema;
  document.documentElement.dataset.tema = tema;
  $("selector-tema").value = tema;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", TEMAS[tema]);
  dibujarLienzo(); // los colores de la guía y del trazo dependen del tema
}

// Carga el tema guardado (o el oscuro si el sistema lo prefiere) y escucha cambios.
function iniciarTemas() {
  const prefiereOscuro = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  aplicarTema(almacen.leer(CLAVES.tema, prefiereOscuro ? "oscuro" : "claro"));

  $("selector-tema").addEventListener("change", (evento) => {
    aplicarTema(evento.target.value);
    almacen.guardar(CLAVES.tema, estado.tema);
  });
}

/* ==========================================================================
   7. Voz
   ========================================================================== */
const voz = {
  soportada: "speechSynthesis" in window,
  elegida: null
};

// Normaliza el código de idioma de una voz («es_MX» → «es-mx»).
const idiomaDe = (v) => (v.lang || "").replace("_", "-").toLowerCase();

// Voces en español disponibles en el dispositivo.
const vocesEnEspanol = () => window.speechSynthesis.getVoices().filter((v) => idiomaDe(v).startsWith("es"));

// ¿La voz parece de mujer (0), desconocida (1) o de hombre (2)? Se deduce por el nombre.
function generoDe(v) {
  if (VOZ.femeninas.test(v.name)) return 0;
  if (VOZ.masculinas.test(v.name)) return 2;
  return 1;
}

// Puntaje de una voz: cuanto menor, mejor. Orden de preferencia:
// latina femenina → latina sin identificar → latina masculina →
// española femenina → otras voces en español.
function puntajeVoz(v) {
  const region = VOZ.latinos.indexOf(idiomaDe(v));
  const genero = generoDe(v);
  if (region >= 0) return genero * 100 + region;
  return (genero === 0 ? 300 : 400) + genero;
}

// Elige la voz: la que eligió el usuario o, en modo automático, la mejor según el puntaje.
function elegirVoz() {
  if (!voz.soportada) return;
  const voces = vocesEnEspanol();
  const preferida = voces.find((v) => v.voiceURI === estado.voz || v.name === estado.voz);
  voz.elegida = preferida || [...voces].sort((a, b) => puntajeVoz(a) - puntajeVoz(b))[0] || null;
  pintarSelectorVoz(voces);
}

// Llena el selector de voces con las voces en español, ordenadas de mejor a peor.
function pintarSelectorVoz(voces) {
  const selector = $("selector-voz");
  const auto = voz.elegida && estado.voz === "auto" ? ` (${voz.elegida.name})` : "";
  const opciones = [crear("option", { texto: `🗣️ Automática${auto}`, atributos: { value: "auto" } })];
  [...voces]
    .sort((a, b) => puntajeVoz(a) - puntajeVoz(b))
    .forEach((v) => {
      const icono = ["👩", "🗣️", "👨"][generoDe(v)];
      opciones.push(crear("option", { texto: `${icono} ${v.name} (${v.lang})`, atributos: { value: v.voiceURI || v.name } }));
    });
  selector.replaceChildren(...opciones);
  selector.value = opciones.some((o) => o.value === estado.voz) ? estado.voz : "auto";
  selector.hidden = voces.length === 0;
}

// Lee un texto en voz alta. «alTerminar» (opcional) se ejecuta al acabar de hablar.
// «velocidad» (opcional) permite hablar más despacio, por ejemplo con las sílabas.
function hablar(texto, alTerminar, velocidad = VOZ.velocidad) {
  if (!estado.sonido || !voz.soportada || !texto) {
    alTerminar?.();
    return;
  }
  window.speechSynthesis.cancel(); // corta lo que se estaba diciendo

  const mensaje = new SpeechSynthesisUtterance(texto);
  mensaje.lang = voz.elegida ? voz.elegida.lang : VOZ.idioma;
  if (voz.elegida) mensaje.voice = voz.elegida;
  mensaje.rate = velocidad;
  mensaje.pitch = VOZ.tono;

  if (alTerminar) {
    // Llama a «alTerminar» una sola vez, aunque el navegador no avise del final.
    let terminado = false;
    const terminar = () => {
      if (terminado) return;
      terminado = true;
      clearTimeout(respaldo);
      alTerminar();
    };
    const respaldo = setTimeout(terminar, VOZ.esperaMaxima);
    mensaje.addEventListener("end", terminar);
    mensaje.addEventListener("error", terminar);
  }

  window.speechSynthesis.speak(mensaje);
}

// Detiene cualquier cosa que se esté diciendo.
const callar = () => { if (voz.soportada) window.speechSynthesis.cancel(); };

// Actualiza el botón de sonido según el estado actual.
function pintarBotonSonido() {
  const boton = $("boton-sonido");
  boton.textContent = estado.sonido ? "🔊" : "🔇";
  boton.setAttribute("aria-pressed", String(estado.sonido));
  boton.setAttribute("aria-label", estado.sonido ? "Desactivar sonido" : "Activar sonido");
}

// Prepara la voz y el botón para activar o desactivar el sonido.
function iniciarSonido() {
  estado.sonido = almacen.leer(CLAVES.sonido, "si") !== "no";
  estado.voz = almacen.leer(CLAVES.voz, "auto");

  if (voz.soportada) {
    elegirVoz();
    // Algunas voces se cargan más tarde (por ejemplo, en Chrome).
    window.speechSynthesis.addEventListener("voiceschanged", elegirVoz);

    // Al elegir otra voz, se guarda y se prueba diciendo un saludo.
    $("selector-voz").addEventListener("change", (evento) => {
      estado.voz = evento.target.value;
      elegirVoz();
      almacen.guardar(CLAVES.voz, estado.voz);
      hablar("¡Hola! Vamos a aprender.");
    });
  } else {
    $("selector-voz").hidden = true;
    $("boton-sonido").disabled = true;
    $("boton-sonido").title = "Tu navegador no puede leer en voz alta";
    estado.sonido = false;
  }
  pintarBotonSonido();

  $("boton-sonido").addEventListener("click", () => {
    estado.sonido = !estado.sonido;
    if (!estado.sonido) callar();
    pintarBotonSonido();
    almacen.guardar(CLAVES.sonido, estado.sonido ? "si" : "no");
  });
}

/* ==========================================================================
   8. Pestañas de navegación
   ========================================================================== */

// Acciones extra al entrar a una sección.
const AL_ENTRAR = {
  escribir: () => ajustarLienzo(),
  juego: () => { if (estado.juego.respuesta === null) nuevaPregunta(); }
};

// Muestra la sección elegida y oculta las demás.
function mostrarSeccion(nombre) {
  $$(".pestana").forEach((pestana) => {
    const activa = pestana.dataset.seccion === nombre;
    pestana.setAttribute("aria-selected", String(activa));
    pestana.tabIndex = activa ? 0 : -1;
    $(pestana.getAttribute("aria-controls")).hidden = !activa;
  });

  detenerConteo();
  callar();
  AL_ENTRAR[nombre]?.();
}

// ¿Está visible la sección indicada?
const seccionVisible = (nombre) => !$(`seccion-${nombre}`).hidden;

// Conecta los clics y las flechas del teclado en las pestañas.
function iniciarPestanas() {
  const pestanas = $$(".pestana");

  pestanas.forEach((pestana, indice) => {
    pestana.addEventListener("click", () => mostrarSeccion(pestana.dataset.seccion));

    // Flechas izquierda/derecha para moverse entre pestañas (accesibilidad).
    pestana.addEventListener("keydown", (evento) => {
      const paso = { ArrowRight: 1, ArrowLeft: -1 }[evento.key];
      if (!paso) return;
      evento.preventDefault();
      const destino = pestanas[(indice + paso + pestanas.length) % pestanas.length];
      destino.focus();
      mostrarSeccion(destino.dataset.seccion);
    });
  });

  mostrarSeccion("letras");
}

/* ==========================================================================
   9. Navegador de fichas (componente común)
   Une una tarjeta grande, las flechas anterior/siguiente y una rejilla de
   fichas. Lo usan las secciones de Letras y de Números.
   ========================================================================== */
function crearNavegador({ rejilla, anterior, siguiente, tarjeta, total, textoFicha, etiquetaFicha, pintar, decir, antesDeCambiar }) {
  let indice = 0;

  // Va a la posición indicada (da la vuelta al llegar al final o al principio).
  function ir(nuevo, conVoz = true) {
    antesDeCambiar?.();
    const cantidad = total();
    indice = ((nuevo % cantidad) + cantidad) % cantidad;
    pintar(indice);
    $$(".ficha", rejilla).forEach((ficha, i) => ficha.classList.toggle("ficha--activa", i === indice));
    reiniciarAnimacion(tarjeta);
    if (conVoz) decir(indice);
  }

  // Dibuja (o vuelve a dibujar) todas las fichas de la rejilla.
  function pintarRejilla() {
    rejilla.replaceChildren(
      ...rango(0, total() - 1).map((i) =>
        crearFicha(textoFicha(i), etiquetaFicha(i), () => {
          ir(i);
          tarjeta.scrollIntoView({ behavior: "smooth", block: "center" });
        })
      )
    );
  }

  anterior.addEventListener("click", () => ir(indice - 1));
  siguiente.addEventListener("click", () => ir(indice + 1));
  tarjeta.addEventListener("click", () => { antesDeCambiar?.(); decir(indice); });
  pintarRejilla();

  return { ir, pintarRejilla, get indice() { return indice; } };
}

/* ==========================================================================
   10. Sección de letras
   ========================================================================== */
let navegadorLetras = null;

// Pinta en la tarjeta grande la letra, su dibujo y la palabra con la inicial resaltada.
function pintarLetra(indice) {
  const dato = LETRAS[indice];
  $("letra-mayuscula").textContent = dato.letra;
  $("letra-minuscula").textContent = dato.letra.toLowerCase();
  $("letra-emoji").textContent = dato.emoji;
  $("letra-palabra").replaceChildren(
    crear("span", { clase: "detalle__inicial", texto: dato.palabra.charAt(0) }),
    dato.palabra.slice(1)
  );
}

// Pronuncia la letra una sola vez, con su palabra de ejemplo: «be, de ballena».
function decirLetra(indice) {
  const dato = LETRAS[indice];
  hablar(`${pronunciar(dato)}, de ${dato.palabra.toLowerCase()}.`);
}

function iniciarLetras() {
  navegadorLetras = crearNavegador({
    rejilla: $("rejilla-letras"),
    anterior: $("letra-anterior"),
    siguiente: $("letra-siguiente"),
    tarjeta: $("letra-repetir"),
    total: () => LETRAS.length,
    textoFicha: (i) => LETRAS[i].letra,
    etiquetaFicha: (i) => `Letra ${LETRAS[i].nombre}`,
    pintar: pintarLetra,
    decir: decirLetra
  });
  navegadorLetras.ir(0, false);
}

/* ==========================================================================
   11. Sección de números
   ========================================================================== */
let navegadorNumeros = null;

// Convierte cualquier valor escrito en un límite válido entre 1 y 100.
function limiteValido(valor) {
  const numero = parseInt(valor, 10);
  return Number.isFinite(numero) ? acotar(numero, LIMITE.minimo, LIMITE.maximo) : LIMITE.porDefecto;
}

// Pinta en la tarjeta grande el número (posición + 1) con sus dibujos.
function pintarNumero(indice) {
  const dato = datoNumero(indice + 1);
  $("numero-grande").textContent = dato.valor;
  $("numero-nombre").textContent = dato.nombre;
  dibujarObjetos($("numero-contador"), dato.emoji, dato.valor);
}

// Cambia hasta qué número se cuenta y actualiza todas las secciones que lo usan.
function cambiarLimite(valor) {
  estado.limite = limiteValido(valor);
  $("limite-numeros").value = estado.limite;
  marcarGrupo(".limite__rapido", (b) => Number(b.dataset.limite) === estado.limite);

  navegadorNumeros.pintarRejilla();
  $("rejilla-numeros").setAttribute("aria-label", `Números del 1 al ${estado.limite}`);
  navegadorNumeros.ir(Math.min(navegadorNumeros.indice, estado.limite - 1), false);

  almacen.guardar(CLAVES.limite, estado.limite);
  actualizarEscritura(); // la lista de números para escribir también cambia
  if (estado.juego.modo === "numeros" && seccionVisible("juego")) nuevaPregunta();
}

// Cuenta los dibujos uno por uno, iluminándolos y diciendo cada número.
// Espera a que la voz termine cada número, así los largos no se cortan.
let temporizadorConteo = null;
let idConteo = 0; // identifica el conteo actual para poder cancelarlo

function contar() {
  detenerConteo();
  const miConteo = ++idConteo;
  const total = navegadorNumeros.indice + 1;
  const contador = $("numero-contador");
  const objetos = objetosDe(contador);
  const pausa = objetos.length > 20 ? 150 : 400; // más rápido con muchos dibujos
  let paso = 0;

  estado.contando = true;
  contador.classList.add("contador--contando");

  const siguientePaso = () => {
    if (miConteo !== idConteo) return; // el conteo fue cancelado
    if (paso < objetos.length) {
      const objeto = objetos[paso++];
      objeto.classList.add("contador__objeto--contado");
      objeto.scrollIntoView({ behavior: "smooth", block: "nearest" });
      const continuar = () => { temporizadorConteo = setTimeout(siguientePaso, pausa); };
      if (estado.sonido && voz.soportada) hablar(numeroEnLetras(paso), continuar);
      else temporizadorConteo = setTimeout(siguientePaso, 700);
    } else {
      hablar(`¡Hay ${numeroEnLetras(total)}!`);
      estado.contando = false;
      temporizadorConteo = setTimeout(() => contador.classList.remove("contador--contando"), 800);
    }
  };

  siguientePaso();
}

// Detiene un conteo en curso y deja los dibujos como al inicio.
function detenerConteo() {
  idConteo++;
  clearTimeout(temporizadorConteo);
  if (estado.contando) callar();
  estado.contando = false;
  const contador = $("numero-contador");
  contador.classList.remove("contador--contando");
  objetosDe(contador).forEach((o) => o.classList.remove("contador__objeto--contado"));
}

function iniciarNumeros() {
  estado.limite = limiteValido(almacen.leer(CLAVES.limite, String(LIMITE.porDefecto)));

  navegadorNumeros = crearNavegador({
    rejilla: $("rejilla-numeros"),
    anterior: $("numero-anterior"),
    siguiente: $("numero-siguiente"),
    tarjeta: $("numero-repetir"),
    total: () => estado.limite,
    textoFicha: (i) => String(i + 1),
    etiquetaFicha: (i) => `Número ${numeroEnLetras(i + 1)}`,
    pintar: pintarNumero,
    decir: (i) => hablar(numeroEnLetras(i + 1)),
    antesDeCambiar: detenerConteo
  });

  // Campo «Contar hasta»: se aplica al salir del campo o al pulsar Enter.
  const campo = $("limite-numeros");
  campo.min = LIMITE.minimo;
  campo.max = LIMITE.maximo;
  campo.addEventListener("change", () => cambiarLimite(campo.value));
  conectarGrupo(".limite__rapido", (boton) => cambiarLimite(boton.dataset.limite));
  $("boton-contar").addEventListener("click", contar);

  cambiarLimite(estado.limite);
  navegadorNumeros.ir(0, false);
}

/* ==========================================================================
   12. Sección de sílabas
   Se elige una familia (M, P, S…) y se recorren sus sílabas: ma, me, mi…
   Cada sílaba muestra cómo se forma («m + a») y una palabra de ejemplo.
   ========================================================================== */
let navegadorSilabas = null;
let familiaActual = 0;

// Sílabas de la familia elegida.
const silabasActuales = () => SILABAS[familiaActual].silabas;

// Escribe una sílaba con la consonante y la vocal en colores distintos.
function silabaColoreada(silaba) {
  const fragmento = document.createDocumentFragment();
  fragmento.append(
    crear("span", { clase: "silaba__consonante", texto: silaba.slice(0, -1) }),
    crear("span", { clase: "silaba__vocal", texto: silaba.slice(-1) })
  );
  return fragmento;
}

// Pinta en la tarjeta grande la sílaba, cómo se forma y su palabra de ejemplo.
function pintarSilaba(indice) {
  const dato = silabasActuales()[indice];
  $("silaba-grande").replaceChildren(silabaColoreada(dato.silaba));
  $("silaba-suma").textContent = `${dato.silaba.slice(0, -1)} + ${dato.silaba.slice(-1)}`;
  $("silaba-emoji").textContent = dato.emoji;
  $("silaba-palabra").replaceChildren(
    crear("span", { clase: "detalle__inicial", texto: dato.palabra.slice(0, dato.silaba.length) }),
    dato.palabra.slice(dato.silaba.length)
  );
}

// Dice la sílaba una sola vez y su palabra de ejemplo: «má, como en mano».
function decirSilaba(indice) {
  const dato = silabasActuales()[indice];
  hablar(`${pronunciarSilaba(dato.silaba)}, como en ${dato.palabra.toLowerCase()}.`, null, VOZ.velocidadSilabas);
}

// Dice todas las sílabas de la familia: «ma, me, mi, mo, mu».
// Se separan con puntos para que la voz haga una pausa entre cada una.
const decirFamilia = () => hablar(`${silabasActuales().map((d) => pronunciarSilaba(d.silaba)).join(". ")}.`, null, VOZ.velocidadSilabas);

// Cambia de familia, marca su ficha y muestra su primera sílaba.
function elegirFamilia(indice, conVoz = true) {
  familiaActual = indice;
  $$("#rejilla-familias .ficha").forEach((ficha, i) => ficha.classList.toggle("ficha--activa", i === indice));
  navegadorSilabas.pintarRejilla();
  navegadorSilabas.ir(0, false);
  if (conVoz) decirFamilia();
}

function iniciarSilabas() {
  $("rejilla-familias").replaceChildren(
    ...SILABAS.map((f, i) => crearFicha(f.familia, `Sílabas con ${f.familia}`, () => elegirFamilia(i)))
  );

  navegadorSilabas = crearNavegador({
    rejilla: $("rejilla-silabas"),
    anterior: $("silaba-anterior"),
    siguiente: $("silaba-siguiente"),
    tarjeta: $("silaba-repetir"),
    total: () => silabasActuales().length,
    textoFicha: (i) => silabasActuales()[i].silaba,
    etiquetaFicha: (i) => `Sílaba ${silabasActuales()[i].silaba}`,
    pintar: pintarSilaba,
    decir: decirSilaba
  });

  $("boton-familia").addEventListener("click", decirFamilia);
  elegirFamilia(0, false);
}

/* ==========================================================================
   13. Sección para escribir
   El niño repasa con el dedo (o el ratón) una letra, una sílaba o un número
   dibujado en gris. Al tocar «¡Listo!» se compara su trazo con la guía.
   ========================================================================== */
const lienzo = { canvas: null, ctx: null, ancho: 0, alto: 0 };
let temporizadorEscritura = null;

// Modos de escritura válidos.
const MODOS_ESCRITURA = ["letras", "numeros", "silabas", "ambos"];

// Lista de lo que se puede escribir según el modo elegido
// (letras, números, sílabas, o letras y números).
function listaEscritura() {
  const { modo, tipo } = estado.escritura;
  const segunTipo = (texto) => (tipo === "minuscula" ? texto.toLowerCase() : texto.toUpperCase());

  const listas = {
    letras: () => LETRAS.map((l) => ({ texto: segunTipo(l.letra), frase: `Escribe la letra ${pronunciar(l)}` })),
    numeros: () => rango(1, estado.limite).map((n) => ({ texto: String(n), frase: `Escribe el número ${numeroEnLetras(n)}` })),
    silabas: () => TODAS_SILABAS.map((d) => ({ texto: segunTipo(d.silaba), frase: `Escribe la sílaba ${pronunciarSilaba(d.silaba)}` }))
  };
  return modo === "ambos" ? [...listas.letras(), ...listas.numeros()] : listas[modo]();
}

// Elemento que se está escribiendo ahora.
const actualEscritura = () => listaEscritura()[estado.escritura.indice];

// Tamaño de letra para que la guía ocupe casi todo el lienzo sin salirse.
function medidaGuia(ctx, texto) {
  let tamano = lienzo.alto * 0.78;
  ctx.font = `700 ${tamano}px Fredoka, "Comic Sans MS", sans-serif`;
  const ancho = ctx.measureText(texto).width;
  if (ancho > lienzo.ancho * 0.86) tamano *= (lienzo.ancho * 0.86) / ancho;
  return tamano;
}

// Grosor del trazo del niño, proporcional al tamaño de la guía.
const grosorTrazo = (tamano) => Math.max(10, tamano * 0.09);

// Dibuja la guía (la letra o el número en gris) en cualquier contexto 2D.
function dibujarGuia(ctx, texto, color, contorno) {
  const tamano = medidaGuia(ctx, texto);
  ctx.font = `700 ${tamano}px Fredoka, "Comic Sans MS", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = color;
  ctx.fillText(texto, lienzo.ancho / 2, lienzo.alto / 2 + tamano * 0.04);
  if (contorno) {
    ctx.setLineDash([6, 8]);
    ctx.lineWidth = 2;
    ctx.strokeStyle = contorno;
    ctx.strokeText(texto, lienzo.ancho / 2, lienzo.alto / 2 + tamano * 0.04);
    ctx.setLineDash([]);
  }
  return tamano;
}

// Dibuja los trazos del niño (listas de puntos) con el grosor indicado.
function dibujarTrazos(ctx, color, grosor) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = grosor;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  estado.escritura.trazos.forEach((trazo) => {
    if (trazo.length === 1) {
      // Un toque sin mover el dedo se dibuja como un punto.
      ctx.beginPath();
      ctx.arc(trazo[0].x, trazo[0].y, grosor / 2, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    ctx.beginPath();
    trazo.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.stroke();
  });
}

// Vuelve a pintar el lienzo visible: guía + trazos del niño.
function dibujarLienzo() {
  const { ctx } = lienzo;
  if (!ctx || !lienzo.ancho) return;
  const actual = actualEscritura();
  ctx.clearRect(0, 0, lienzo.ancho, lienzo.alto);
  const tamano = dibujarGuia(ctx, actual.texto, variableCss("--color-guia"), variableCss("--color-borde"));
  dibujarTrazos(ctx, variableCss("--color-trazo"), grosorTrazo(tamano));
}

// Ajusta el tamaño del lienzo al espacio disponible (nítido en pantallas de alta densidad).
function ajustarLienzo() {
  const { canvas } = lienzo;
  const ancho = canvas.parentElement.clientWidth;
  if (!ancho) return; // la sección está oculta
  if (ancho !== lienzo.ancho) estado.escritura.trazos = []; // los trazos ya no coincidirían
  const alto = Math.round(acotar(ancho * 0.62, 220, 420));
  const densidad = window.devicePixelRatio || 1;

  canvas.width = Math.round(ancho * densidad);
  canvas.height = Math.round(alto * densidad);
  canvas.style.height = `${alto}px`;
  lienzo.ctx.setTransform(densidad, 0, 0, densidad, 0, 0);
  lienzo.ancho = ancho;
  lienzo.alto = alto;
  dibujarLienzo();
}

// Crea un lienzo invisible del tamaño del visible (para revisar el dibujo).
function lienzoAuxiliar() {
  const canvas = document.createElement("canvas");
  canvas.width = lienzo.ancho;
  canvas.height = lienzo.alto;
  return canvas.getContext("2d", { willReadFrequently: true });
}

// Compara el trazo del niño con la guía y devuelve qué tan bien la repasó.
function medirEscritura() {
  const { texto } = actualEscritura();

  // Máscara de la guía: solo la letra rellena.
  const guia = lienzoAuxiliar();
  const tamano = dibujarGuia(guia, texto, "#000");

  // Máscara «cerca de la guía»: la letra con un borde extra de tolerancia.
  const cerca = lienzoAuxiliar();
  dibujarGuia(cerca, texto, "#000");
  cerca.lineWidth = grosorTrazo(tamano) * 1.6;
  cerca.strokeStyle = "#000";
  cerca.lineJoin = "round";
  cerca.strokeText(texto, lienzo.ancho / 2, lienzo.alto / 2 + tamano * 0.04);

  // Máscara del trazo del niño, un poco más gruesa para ser generosos.
  const trazo = lienzoAuxiliar();
  dibujarTrazos(trazo, "#000", grosorTrazo(tamano) * 1.4);

  const datos = (ctx) => ctx.getImageData(0, 0, lienzo.ancho, lienzo.alto).data;
  const [pGuia, pCerca, pTrazo] = [datos(guia), datos(cerca), datos(trazo)];

  // Recorre el dibujo cada pocos píxeles y cuenta coincidencias.
  let totalGuia = 0, cubiertos = 0, totalTrazo = 0, fuera = 0;
  const paso = ESCRITURA.pasoMuestreo;
  for (let y = 0; y < lienzo.alto; y += paso) {
    for (let x = 0; x < lienzo.ancho; x += paso) {
      const i = (y * lienzo.ancho + x) * 4 + 3; // canal de transparencia
      const enGuia = pGuia[i] > 128;
      const enTrazo = pTrazo[i] > 128;
      if (enGuia) totalGuia++;
      if (enGuia && enTrazo) cubiertos++;
      if (enTrazo) {
        totalTrazo++;
        if (pCerca[i] <= 128) fuera++;
      }
    }
  }

  return {
    vacio: totalTrazo === 0,
    cobertura: totalGuia ? cubiertos / totalGuia : 0,
    fuera: totalTrazo ? fuera / totalTrazo : 0
  };
}

// Revisa lo escrito: felicita y da una estrella, o anima a seguir intentando.
function revisarEscritura() {
  if (estado.escritura.resuelta) return;
  const mensaje = $("escribir-mensaje");
  const resultado = medirEscritura();

  if (resultado.vacio) {
    anunciar(mensaje, "Primero repasa la línea con el dedo.");
    return;
  }
  if (resultado.cobertura < ESCRITURA.coberturaMinima) {
    anunciar(mensaje, alAzar(FRASES.trazoCorto));
    return;
  }
  if (resultado.fuera > ESCRITURA.fueraMaximo) {
    anunciar(mensaje, alAzar(FRASES.trazoFuera));
    return;
  }

  estado.escritura.resuelta = true;
  anunciar(mensaje, alAzar(FRASES.acierto), "⭐");
  sumarEstrella();
  temporizadorEscritura = setTimeout(() => mostrarEscritura(estado.escritura.indice + 1), 2000);
}

// Borra lo que el niño dibujó.
function borrarEscritura() {
  estado.escritura.trazos = [];
  estado.escritura.resuelta = false;
  $("escribir-mensaje").textContent = "";
  dibujarLienzo();
}

// Muestra el elemento indicado de la lista para escribir (da la vuelta al final).
function mostrarEscritura(indice, conVoz = true) {
  clearTimeout(temporizadorEscritura);
  const lista = listaEscritura();
  estado.escritura.indice = ((indice % lista.length) + lista.length) % lista.length;
  const actual = lista[estado.escritura.indice];

  $("escribir-texto").textContent = actual.texto;
  lienzo.canvas.setAttribute("aria-label", `Espacio para escribir: ${actual.texto}`);
  borrarEscritura();
  if (conVoz) hablar(actual.frase);
}

// Aplica el modo y el tipo de letra elegidos y vuelve a mostrar la lista.
function actualizarEscritura(conVoz = false) {
  if (!lienzo.canvas) return; // la sección aún no se ha preparado
  const { modo, tipo } = estado.escritura;
  marcarGrupo(".escribir__modo", (b) => b.dataset.modo === modo);
  marcarGrupo(".escribir__tipo", (b) => b.dataset.tipo === tipo);
  $("escribir-tipo-letra").hidden = modo === "numeros"; // los números no tienen minúscula
  mostrarEscritura(estado.escritura.indice, conVoz);
}

// Posición del dedo o del ratón dentro del lienzo.
function puntoDe(evento) {
  const caja = lienzo.canvas.getBoundingClientRect();
  return { x: evento.clientX - caja.left, y: evento.clientY - caja.top };
}

// Conecta el dibujo con dedo, lápiz o ratón (eventos «pointer»).
function conectarDibujo() {
  const { canvas } = lienzo;
  let dibujando = false;

  canvas.addEventListener("pointerdown", (evento) => {
    if (estado.escritura.resuelta) return;
    dibujando = true;
    canvas.setPointerCapture(evento.pointerId);
    estado.escritura.trazos.push([puntoDe(evento)]);
    dibujarLienzo();
  });

  canvas.addEventListener("pointermove", (evento) => {
    if (!dibujando) return;
    estado.escritura.trazos.at(-1).push(puntoDe(evento));
    dibujarLienzo();
  });

  const terminar = () => { dibujando = false; };
  canvas.addEventListener("pointerup", terminar);
  canvas.addEventListener("pointercancel", terminar);
}

function iniciarEscritura() {
  lienzo.canvas = $("lienzo-escribir");
  lienzo.ctx = lienzo.canvas.getContext("2d");

  const modoGuardado = almacen.leer(CLAVES.escritura, "letras");
  estado.escritura.modo = MODOS_ESCRITURA.includes(modoGuardado) ? modoGuardado : "letras";

  conectarGrupo(".escribir__modo", (boton) => {
    estado.escritura.modo = boton.dataset.modo;
    estado.escritura.indice = 0;
    almacen.guardar(CLAVES.escritura, estado.escritura.modo);
    actualizarEscritura(true);
  });
  conectarGrupo(".escribir__tipo", (boton) => {
    estado.escritura.tipo = boton.dataset.tipo;
    actualizarEscritura(true);
  });

  $("escribir-anterior").addEventListener("click", () => mostrarEscritura(estado.escritura.indice - 1));
  $("escribir-siguiente").addEventListener("click", () => mostrarEscritura(estado.escritura.indice + 1));
  $("escribir-escuchar").addEventListener("click", () => hablar(actualEscritura().frase));
  $("escribir-borrar").addEventListener("click", borrarEscritura);
  $("escribir-revisar").addEventListener("click", revisarEscritura);
  conectarDibujo();

  // Redibuja si cambia el tamaño de la pantalla o cuando termina de cargar la fuente.
  if ("ResizeObserver" in window) new ResizeObserver(ajustarLienzo).observe(lienzo.canvas.parentElement);
  else window.addEventListener("resize", ajustarLienzo);
  document.fonts?.ready.then(dibujarLienzo);

  actualizarEscritura();
}

/* ==========================================================================
   14. Juego
   Cada tipo de pregunta devuelve lo necesario para mostrarla y revisarla.
   El niño puede tocar una respuesta o escribirla en el campo de texto.
   ========================================================================== */

// Elige tres opciones incorrectas distintas y las mezcla con la correcta.
function crearOpciones(correcta, todas) {
  const incorrectas = mezclar(todas.filter((v) => v !== correcta)).slice(0, 3);
  return mezclar([correcta, ...incorrectas]);
}

const PREGUNTAS = {
  // «¿Con qué letra empieza…?» con el dibujo y la palabra sin su primera letra.
  letras() {
    const dato = alAzar(LETRAS);
    const palabra = crear("span", { clase: "juego__palabra" });
    palabra.append(crear("span", { clase: "juego__hueco", texto: "?" }), dato.palabra.slice(1).toLowerCase());

    return {
      respuesta: dato.letra,
      frase: `¿Con qué letra empieza ${dato.palabra.toLowerCase()}?`,
      pista: [crear("span", { clase: "juego__emoji", texto: dato.emoji }), palabra],
      opciones: crearOpciones(dato.letra, LETRAS.map((l) => l.letra)),
      etiqueta: (letra) => `Letra ${datoLetra(letra).nombre}`,
      entrada: { modo: "text", ejemplo: "Ej.: A" },
      // Acepta la letra («b») o su nombre («be»).
      interpretar(texto) {
        const limpio = texto.trim();
        if (limpio.length === 1) return limpio.toUpperCase();
        const porNombre = LETRAS.find((l) => sinTildes(l.nombre) === sinTildes(limpio));
        return porNombre ? porNombre.letra : null;
      }
    };
  },

  // «¿Con qué sílaba empieza…?»: las opciones son sobre todo de la misma familia
  // (ma, me, mi…), así el niño se fija en la vocal.
  silabas() {
    const dato = alAzar(TODAS_SILABAS);
    const familia = TODAS_SILABAS.filter((d) => d.familia === dato.familia && d !== dato).map((d) => d.silaba);
    const otras = mezclar(TODAS_SILABAS.filter((d) => d.familia !== dato.familia).map((d) => d.silaba));
    const opciones = mezclar([dato.silaba, ...mezclar(familia).slice(0, 2), ...otras].slice(0, 4));

    const palabra = crear("span", { clase: "juego__palabra" });
    palabra.append(crear("span", { clase: "juego__hueco", texto: "?" }), dato.palabra.slice(dato.silaba.length).toLowerCase());

    return {
      respuesta: dato.silaba,
      frase: `¿Con qué sílaba empieza ${dato.palabra.toLowerCase()}?`,
      pista: [crear("span", { clase: "juego__emoji", texto: dato.emoji }), palabra],
      opciones,
      etiqueta: (silaba) => `Sílaba ${silaba}`,
      entrada: { modo: "text", ejemplo: "Ej.: ma" },
      // Acepta la sílaba con o sin tilde y en mayúsculas o minúsculas.
      interpretar: (texto) => sinTildes(texto) || null
    };
  },

  // «¿Cuántos hay?» con varios dibujos (del 1 al límite elegido).
  numeros() {
    const todos = rango(1, estado.limite);
    const dato = datoNumero(alAzar(todos));
    const objetos = crear("span", { clase: "contador" });
    dibujarObjetos(objetos, dato.emoji, dato.valor);

    return {
      respuesta: dato.valor,
      frase: "¿Cuántos hay? Cuenta los dibujos.",
      pista: [objetos],
      opciones: crearOpciones(dato.valor, todos),
      etiqueta: (valor) => `Número ${numeroEnLetras(valor)}`,
      entrada: { modo: "numeric", ejemplo: "Ej.: 5" },
      // Acepta la cifra («7») o el número en palabras («siete»).
      interpretar(texto) {
        const limpio = texto.trim();
        if (/^\d+$/.test(limpio)) return parseInt(limpio, 10);
        const encontrado = rango(0, LIMITE.maximo).find((n) => sinTildes(numeroEnLetras(n)) === sinTildes(limpio));
        return encontrado ?? null;
      }
    };
  }
};

// Ficha de respuesta que corresponde a un valor (o null si no está entre las opciones).
const fichaDe = (valor) => $$("#juego-opciones .ficha").find((f) => f.dataset.valor === String(valor)) || null;

// Prepara una nueva pregunta según el modo de juego elegido.
let temporizadorJuego = null;
function nuevaPregunta() {
  clearTimeout(temporizadorJuego);
  const pregunta = PREGUNTAS[estado.juego.modo]();

  Object.assign(estado.juego, {
    respuesta: pregunta.respuesta,
    frase: pregunta.frase,
    interpretar: pregunta.interpretar,
    resuelta: false
  });

  $("juego-pista").replaceChildren(...pregunta.pista);
  $("juego-texto").textContent = pregunta.frase;
  $("juego-mensaje").textContent = "";

  $("juego-opciones").replaceChildren(
    ...pregunta.opciones.map((valor) => {
      const ficha = crearFicha(String(valor), pregunta.etiqueta(valor), () => responder(valor));
      ficha.dataset.valor = String(valor);
      return ficha;
    })
  );

  const campo = $("juego-respuesta");
  campo.value = "";
  campo.inputMode = pregunta.entrada.modo;
  campo.placeholder = pregunta.entrada.ejemplo;

  hablar(pregunta.frase);
}

// Revisa la respuesta (tocada o escrita) y felicita o anima a intentarlo de nuevo.
function responder(valor) {
  if (estado.juego.resuelta) return;
  const mensaje = $("juego-mensaje");
  const ficha = fichaDe(valor);

  if (valor === estado.juego.respuesta) {
    estado.juego.resuelta = true;
    ficha?.classList.add("opcion--correcta");
    anunciar(mensaje, alAzar(FRASES.acierto), "⭐");
    sumarEstrella();
    temporizadorJuego = setTimeout(nuevaPregunta, 2200);
  } else {
    if (ficha) {
      ficha.classList.add("opcion--incorrecta");
      ficha.disabled = true;
    }
    anunciar(mensaje, alAzar(FRASES.error));
  }
}

// Revisa la respuesta escrita en el campo de texto.
function responderEscrito(evento) {
  evento.preventDefault();
  const campo = $("juego-respuesta");
  const valor = estado.juego.interpretar?.(campo.value);

  if (valor === null || valor === undefined || valor === "") {
    const que = { letras: "una letra", silabas: "una sílaba", numeros: "un número" }[estado.juego.modo];
    anunciar($("juego-mensaje"), `Escribe ${que} y toca «Comprobar».`);
    campo.focus();
    return;
  }
  responder(valor);
  campo.select();
}

// Cambia entre el juego de letras y el de números.
function cambiarModoJuego(modo) {
  estado.juego.modo = modo;
  marcarGrupo(".juego__modo", (b) => b.dataset.modo === modo);
  nuevaPregunta();
}

function iniciarJuego() {
  conectarGrupo(".juego__modo", (boton) => cambiarModoJuego(boton.dataset.modo));
  $("boton-repetir-pregunta").addEventListener("click", () => hablar(estado.juego.frase));
  $("boton-saltar").addEventListener("click", nuevaPregunta);
  $("juego-formulario").addEventListener("submit", responderEscrito);
}

/* ==========================================================================
   15. Compartir
   ========================================================================== */

// Datos que se comparten: título, texto y la dirección actual de la página.
const datosParaCompartir = () => ({
  title: document.title,
  text: "¡Mira este sitio para aprender letras y números jugando!",
  url: window.location.href
});

// Prepara los enlaces de redes sociales del diálogo de compartir.
function prepararEnlacesCompartir() {
  const { title, text, url } = datosParaCompartir();
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(text);

  const enlaces = {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    x: `https://twitter.com/intent/tweet?text=${t}&url=${u}`,
    telegram: `https://t.me/share/url?url=${u}&text=${t}`,
    correo: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${text}\n\n${url}`)}`
  };

  $$(".compartir__enlace[data-red]").forEach((enlace) => { enlace.href = enlaces[enlace.dataset.red]; });
}

// Copia el enlace al portapapeles (con respaldo para navegadores antiguos).
async function copiarEnlace() {
  const url = window.location.href;
  try {
    await navigator.clipboard.writeText(url);
  } catch (error) {
    const campo = crear("textarea", { clase: "visualmente-oculto", atributos: { readonly: "" } });
    campo.value = url;
    document.body.appendChild(campo);
    campo.select();
    document.execCommand("copy");
    campo.remove();
  }
  mostrarAviso("🔗 ¡Enlace copiado!");
}

// En celulares (y navegadores compatibles) usa el menú nativo de compartir;
// en computadores muestra el diálogo con redes sociales y «Copiar enlace».
async function compartir() {
  const datos = datosParaCompartir();
  if (navigator.share && (!navigator.canShare || navigator.canShare(datos))) {
    try {
      await navigator.share(datos);
      return;
    } catch (error) {
      if (error.name === "AbortError") return; // el usuario canceló
    }
  }
  prepararEnlacesCompartir();
  abrirDialogo($("dialogo-compartir"));
}

function iniciarCompartir() {
  $("boton-compartir").addEventListener("click", compartir);
  $("boton-copiar-enlace").addEventListener("click", copiarEnlace);
}

/* ==========================================================================
   16. Inicio
   ========================================================================== */

// Punto de entrada: comprueba el almacenamiento y prepara cada parte del sitio.
function iniciar() {
  almacen.probar();

  iniciarDialogoAlmacenamiento();
  iniciarSonido();
  iniciarEstrellas();
  iniciarLetras();
  iniciarNumeros();
  iniciarSilabas();
  iniciarEscritura();
  iniciarJuego();
  iniciarTemas(); // después de la escritura, porque el tema redibuja el lienzo
  iniciarCompartir();
  iniciarPestanas();

  // Si no se puede guardar, se pregunta al usuario qué hacer.
  if (!almacen.disponible) almacen.preguntar();
}

document.addEventListener("DOMContentLoaded", iniciar);

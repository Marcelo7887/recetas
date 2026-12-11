// Recetas combinadas: cada ingrediente con las preparaciones que le van bien.
// Para añadir un ingrediente, copia una línea y cambia los datos.
(function () {
  const yaEsta = new Set(RECETAS.map(r => r.nombre.toLowerCase()));
  function nueva(nombre, momento, min, claves, foto2, ingredientes, pasos) {
    if (yaEsta.has(nombre.toLowerCase())) return;
    yaEsta.add(nombre.toLowerCase());
    const id = nombre.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z]+/g, "-");
    R(id, nombre, momento, min, claves, nombre, ingredientes, pasos);
    RECETAS[RECETAS.length - 1].foto2 = foto2;
  }
  // t = [nombre, momento, minutos, claves, foto de reserva, resto de ingredientes, pasos]
  // {x} se cambia por el ingrediente principal
  function combinar(lista, tecnicas) {
    lista.forEach(([nombre, cantidad, claves, usa]) => usa.split(" ").forEach(k => {
      const t = tecnicas[k], x = nombre.toLowerCase();
      nueva(nombre + " " + t[0], t[1], t[2], claves + " " + t[3], t[4],
        cantidad + "; " + t[5], t[6].replaceAll("{x}", x));
    }));
  }

  const PESCADO = {
    horno: ["al horno",AMBOS,35,"horno patata","baked fish","3 patatas; 1 cebolla; vino blanco; aceite y sal","Hornea patata y cebolla en rodajas 20 minutos a 200 °C; Pon encima el pescado ({x}) con sal y vino; Hornea 12-15 minutos, hasta que la carne se separe fácil"],
    plancha: ["a la plancha","cenar",12,"plancha","grilled fish","ajo; perejil; limón; aceite y sal","Seca y sala el pescado; Hazlo en la plancha caliente por ambos lados hasta que esté hecho en el centro; Riega con ajo, perejil y limón"],
    verde: ["en salsa verde",AMBOS,30,"salsa verde ajo perejil","fish green sauce","3 ajos; perejil; 1 cucharada de harina; 1 vaso de caldo de pescado; aceite","Dora el ajo; Añade harina y caldo; Pon el pescado y cocina 8-10 minutos moviendo la cazuela; Termina con perejil"],
    tomate: ["con tomate",AMBOS,35,"tomate salsa pimiento","fish tomato sauce","500 g de tomate triturado; 1 cebolla; 1 pimiento; aceite y sal","Sofríe cebolla y pimiento; Añade el tomate y cocina 15 minutos; Pon el pescado y cocina 10 minutos"],
    ajillo: ["al ajillo",AMBOS,20,"ajo ajillo","fish garlic","6 ajos; guindilla; vino blanco; aceite y sal","Dora los ajos con la guindilla; Añade el pescado; Echa un chorro de vino y cocina hasta que esté hecho"],
    cebolla: ["con cebolla",AMBOS,35,"cebolla encebollado","fish onions","3 cebollas; vino blanco; laurel; aceite y sal","Pocha la cebolla 20 minutos; Añade vino y laurel; Pon el pescado encima y cocina tapado 8-10 minutos"],
    frito: ["frito","cenar",20,"frito harina","fried fish","harina; limón; aceite y sal","Seca, sala y enharina el pescado; Fríe en aceite bien caliente; Escurre y sirve con limón"],
    sal: ["a la sal",AMBOS,40,"sal horno","fish baked salt crust","1,5 kg de sal gorda; aceite","Cubre el fondo de la bandeja con sal; Pon el pescado entero y tápalo con sal humedecida; Hornea a 200 °C unos 25 minutos; Rompe la costra y limpia"]
  };
  const BLANCO = "horno plancha verde tomate ajillo cebolla";
  combinar([
    ["Lubina","4 lubinas o sus lomos","lubina pescado",BLANCO + " sal"],
    ["Dorada","4 doradas o sus lomos","dorada pescado",BLANCO + " sal"],
    ["Merluza","800 g de merluza","merluza pescado",BLANCO + " frito"],
    ["Bacalao","800 g de bacalao desalado","bacalao pescado","horno plancha verde tomate ajillo cebolla frito"],
    ["Salmón","4 lomos de salmón","salmon pescado","horno plancha ajillo cebolla"],
    ["Rape","800 g de rape","rape pescado","horno plancha verde tomate ajillo"],
    ["Corvina","4 filetes de corvina","corvina pescado",BLANCO],
    ["Pescadilla","4 pescadillas limpias","pescadilla pescado","horno verde tomate frito"],
    ["Rosada","800 g de rosada","rosada pescado","plancha verde tomate ajillo frito"],
    ["Gallo","8 filetes de gallo","gallo pescado","horno plancha frito"],
    ["Lenguado","4 lenguados","lenguado pescado","horno plancha frito"],
    ["Rodaballo","1 rodaballo grande","rodaballo pescado","horno plancha verde"],
    ["Besugo","2 besugos","besugo pescado","horno sal"],
    ["Pargo","1 pargo grande","pargo pescado","horno sal"],
    ["Trucha","4 truchas limpias","trucha pescado","horno plancha frito"],
    ["Atún","800 g de atún","atun pescado","plancha tomate ajillo cebolla"],
    ["Pez espada","4 filetes de pez espada","pez espada emperador pescado","horno plancha tomate ajillo cebolla"],
    ["Boquerones","700 g de boquerones limpios y congelados previamente","boqueron pescado","horno ajillo frito"],
    ["Sardinas","1 kg de sardinas limpias","sardina pescado","horno plancha tomate frito"],
    ["Caballa","4 caballas limpias","caballa pescado","horno plancha tomate cebolla"],
    ["Sepia","800 g de sepia limpia","sepia choco marisco","plancha verde ajillo cebolla"],
    ["Calamares","800 g de calamares limpios","calamar marisco","plancha ajillo cebolla tomate frito"],
    ["Gambas","600 g de gambas","gamba marisco","plancha ajillo"],
    ["Mejillones","1 kg de mejillones","mejillon marisco","verde tomate"],
    ["Almejas","800 g de almejas","almeja marisco","verde ajillo"]
  ], PESCADO);

  const FIN = "hasta que esté tierno y bien hecho";
  const CARNE = {
    ajillo: ["al ajillo",AMBOS,40,"ajo ajillo","garlic meat","8 ajos; 1 vaso de vino blanco; laurel; aceite y sal","Dora la carne ({x}); Añade ajos y laurel; Vierte el vino y cocina " + FIN],
    horno: ["al horno con patatas",AMBOS,70,"horno asado patata","roast meat potatoes","4 patatas; 1 cebolla; vino blanco; aceite, sal y romero","Pon patatas y cebolla en la bandeja; Coloca encima la carne ({x}) salpimentada; Hornea a 190 °C regando con vino " + FIN],
    tomate: ["con tomate",AMBOS,50,"tomate salsa","meat tomato sauce","600 g de tomate triturado; 1 pimiento; 2 ajos; aceite y sal","Dora la carne ({x}) y resérvala; Sofríe ajo y pimiento; Añade tomate y carne y cocina " + FIN],
    champi: ["con champiñones",AMBOS,45,"champiñon seta salsa","meat mushroom sauce","300 g de champiñones; 1 cebolla; vino; caldo; aceite","Dora la carne ({x}); Sofríe cebolla y champiñones; Añade vino y caldo y cocina " + FIN],
    cebolla: ["encebollado",AMBOS,45,"cebolla","meat onions","4 cebollas; vino blanco; laurel; aceite y sal","Pocha la cebolla despacio; Dora la carne ({x}) aparte; Junta con vino y laurel y cocina " + FIN],
    guiso: ["guisado con patatas","comer",80,"guiso patata zanahoria cuchara","meat potato stew","3 patatas; 2 zanahorias; 1 cebolla; vino; pimentón y laurel","Dora la carne ({x}); Sofríe las verduras; Cubre con agua y vino y cuece " + FIN + "; Añade las patatas los últimos 25 minutos"],
    curry: ["al curry",AMBOS,45,"curry nata","meat curry","1 cebolla; 1 cucharada de curry; 200 ml de nata o leche de coco; aceite","Sofríe la cebolla; Dora la carne ({x}) con el curry; Añade la nata y cocina " + FIN],
    almendras: ["en salsa de almendras",AMBOS,50,"almendra salsa","meat almond sauce","60 g de almendras; 1 rebanada de pan; 2 ajos; vino; caldo","Fríe y maja almendras, pan y ajo; Dora la carne ({x}); Añade vino, caldo y majado y cocina " + FIN],
    plancha: ["a la plancha","cenar",15,"plancha","grilled meat","ajo; perejil; aceite y sal","Calienta bien la plancha; Haz la carne ({x}) en piezas finas por ambos lados; Sirve con ajo y perejil"],
    verduras: ["con verduras",AMBOS,40,"verdura pimiento calabacin zanahoria","meat vegetables","1 pimiento; 1 calabacín; 1 cebolla; 1 zanahoria; salsa de soja o caldo","Dora la carne ({x}); Saltea las verduras; Junta con la soja y cocina " + FIN]
  };
  combinar([
    ["Pollo","1 kg de pollo","pollo carne","ajillo horno tomate champi cebolla guiso curry almendras plancha verduras"],
    ["Pavo","800 g de pavo","pavo carne","ajillo horno tomate champi cebolla guiso curry plancha verduras"],
    ["Ternera","800 g de ternera","ternera carne","tomate champi cebolla guiso curry plancha verduras"],
    ["Lomo de cerdo","800 g de lomo","lomo cerdo carne","ajillo horno tomate champi cebolla curry almendras plancha verduras"],
    ["Solomillo de cerdo","2 solomillos","solomillo cerdo carne","horno champi cebolla almendras plancha"],
    ["Magro de cerdo","800 g de magro","magro cerdo carne","ajillo tomate cebolla guiso curry verduras"],
    ["Costillas","1 kg de costillas","costilla cerdo carne","ajillo horno tomate guiso"],
    ["Carrillada","1 kg de carrilladas","carrillada carne","tomate champi cebolla guiso"],
    ["Cordero","1 kg de cordero","cordero carne","ajillo horno guiso curry"],
    ["Conejo","1 conejo troceado","conejo carne","ajillo horno tomate champi cebolla guiso almendras"],
    ["Albóndigas","800 g de albóndigas","albondiga carne","tomate champi guiso curry almendras"],
    ["Salchichas","12 salchichas frescas","salchicha carne","tomate cebolla guiso plancha"]
  ], CARNE);

  // Pasta y arroz con cada acompañante
  const CON = [
    ["pollo","300 g de pollo","pollo"],["atún","2 latas de atún","atun"],["gambas","250 g de gambas","gamba marisco"],
    ["carne picada","300 g de carne picada","carne picada"],["champiñones","300 g de champiñones","champiñon seta"],
    ["calabacín","2 calabacines","calabacin"],["salmón","250 g de salmón","salmon"],["chorizo","1 chorizo","chorizo"],
    ["espárragos","1 manojo de espárragos","esparrago"],["espinacas","200 g de espinacas","espinaca"],
    ["calamares","300 g de calamares","calamar marisco"],["mejillones","500 g de mejillones","mejillon marisco"],
    ["jamón","120 g de jamón","jamon"],["bacalao","250 g de bacalao desalado","bacalao"]
  ];
  CON.forEach(([n, q, c]) => {
    nueva("Pasta con " + n, AMBOS, 25, "pasta macarron espagueti " + c, "pasta dish", "350 g de pasta; " + q + "; 1 cebolla; tomate o nata; aceite y sal",
      "Cuece la pasta; Sofríe la cebolla; Añade " + n + " y cocina bien; Agrega tomate o nata y mezcla con la pasta");
    nueva("Arroz con " + n, "comer", 40, "arroz " + c, "rice dish", "320 g de arroz; " + q + "; 1 tomate; 2 ajos; 900 ml de caldo; aceite y sal",
      "Sofríe ajo y tomate; Añade " + n + " y rehoga; Echa el arroz y el caldo caliente; Cuece 18 minutos y deja reposar");
  });

  // Verduras
  [["calabacín","600 g de calabacín","calabacin"],["calabaza","700 g de calabaza","calabaza"],["zanahoria","600 g de zanahorias","zanahoria"],
   ["puerro","5 puerros","puerro"],["espárragos","2 manojos de espárragos","esparrago"],["espinacas","500 g de espinacas","espinaca"],
   ["brócoli","1 brócoli","brocoli"],["coliflor","1 coliflor","coliflor"],["champiñones","500 g de champiñones","champiñon seta"],
   ["guisantes","500 g de guisantes","guisante"],["alcachofas","8 alcachofas limpias","alcachofa"],["berenjena","2 berenjenas","berenjena"],
   ["pimientos","5 pimientos","pimiento"],["judías verdes","600 g de judías verdes","judia verde"]
  ].forEach(([n, q, c]) => {
    nueva("Crema de " + n, "cenar", 35, "crema pure verdura cuchara " + c, "vegetable cream soup", q + "; 1 patata; 1 cebolla; aceite y sal",
      "Rehoga la cebolla; Añade " + n + " y patata; Cubre con agua y cuece 25 minutos; Tritura");
    nueva("Revuelto de " + n, "cenar", 20, "revuelto huevo verdura " + c, "scrambled eggs", q.replace(/\d+/, m => m > 50 ? m / 2 : Math.ceil(m / 2)) + "; 5 huevos; 1 ajo; aceite y sal",
      "Cocina " + n + " en trozos pequeños con el ajo hasta que esté tierno; Añade los huevos batidos; Remueve hasta que cuajen");
    nueva("Tortilla de " + n, "cenar", 30, "tortilla huevo verdura " + c, "vegetable omelette", q.replace(/\d+/, m => m > 50 ? m / 2 : Math.ceil(m / 2)) + "; 6 huevos; 1 cebolla; aceite y sal",
      "Pocha la cebolla y " + n + " hasta que estén tiernos; Escurre y mezcla con el huevo; Cuaja por un lado; Da la vuelta y cuaja por el otro");
  });

  // Legumbres (de bote, para ir rápido)
  ["Garbanzos","Lentejas","Alubias"].forEach(l => [
    ["pollo","300 g de pollo","pollo"],["chorizo","1 chorizo","chorizo"],["verduras","zanahoria, pimiento y calabacín","verdura"],
    ["bacalao","250 g de bacalao desalado","bacalao"],["gambas","250 g de gambas","gamba marisco"],["costillas","500 g de costillas","costilla cerdo"],
    ["calamares","400 g de calamares","calamar marisco"],["espinacas","300 g de espinacas","espinaca"]
  ].forEach(([n, q, c]) => nueva(l + " guisados con " + n, "comer", 50, "potaje guiso cuchara legumbre " + l.toLowerCase().slice(0, -1) + " " + c, "legume stew",
    "800 g de " + l.toLowerCase() + " cocidos; " + q + "; 1 cebolla; 2 ajos; 1 tomate; pimentón, laurel y sal",
    "Sofríe cebolla, ajo y tomate; Añade " + n + " con el pimentón y cubre con agua; Cuece hasta que esté bien hecho; Añade las legumbres y cuece 10 minutos")));
  // Dos ingredientes: así se encuentra "pollo espárragos", "gambas calabacín"...
  // [nombre, cantidad, palabras para buscar, cómo prepararlo]
  const PRINCIPAL = [
    ["pollo","300 g de pollo","pollo","Dora el pollo en dados hasta que esté bien hecho"],
    ["pavo","300 g de pavo","pavo","Dora el pavo en dados hasta que esté bien hecho"],
    ["carne picada","300 g de carne picada","carne picada","Sofríe la carne picada hasta que no quede rosa"],
    ["jamón","120 g de jamón","jamon","Trocea el jamón y saltéalo un momento"],
    ["bacon","150 g de bacon","bacon panceta","Dora el bacon en tiras"],
    ["chorizo","150 g de chorizo","chorizo","Dora el chorizo en rodajas"],
    ["gambas","250 g de gambas peladas","gamba marisco","Saltea las gambas 2 minutos y resérvalas"],
    ["atún","2 latas de atún","atun","Escurre el atún y añádelo al final"],
    ["salmón","250 g de salmón","salmon pescado","Marca el salmón en dados y resérvalo"],
    ["bacalao","250 g de bacalao desalado","bacalao pescado","Desmiga el bacalao y rehógalo 3 minutos"],
    ["calamares","300 g de calamares","calamar marisco","Saltea los calamares troceados hasta que estén tiernos"]
  ];
  const VERDURA = [
    ["champiñones","250 g de champiñones","champiñon seta"],["calabacín","1 calabacín","calabacin"],
    ["espárragos","1 manojo de espárragos","esparrago"],["espinacas","200 g de espinacas","espinaca"],
    ["pimientos","2 pimientos","pimiento"],["brócoli","1 brócoli pequeño","brocoli"],
    ["berenjena","1 berenjena","berenjena"],["cebolla","2 cebollas","cebolla"],
    ["tomate","3 tomates","tomate"],["zanahoria","2 zanahorias","zanahoria"],
    ["guisantes","200 g de guisantes","guisante"],["alcachofas","4 alcachofas limpias","alcachofa"],
    ["puerro","2 puerros","puerro"],["calabaza","300 g de calabaza","calabaza"]
  ];
  const PAREJAS = [];
  PRINCIPAL.forEach(a => VERDURA.forEach(b => PAREJAS.push([a, b])));
  VERDURA.forEach((a, i) => VERDURA.slice(i + 1).forEach(b =>
    PAREJAS.push([[a[0], a[1], a[2], "Cocina " + a[0] + " en trozos hasta que esté en su punto"], b])));

  PAREJAS.forEach(([[a, qa, ca, prep], [b, qb, cb]]) => {
    const nombre = " " + a + " y " + b, claves = ca + " " + cb + " ", ing = qa + "; " + qb + "; ";
    const verdura = "Cocina " + b + " en trozos pequeños con un poco de aceite hasta que esté tierno";
    nueva("Pasta con" + nombre, AMBOS, 30, claves + "pasta macarron espagueti", "pasta dish",
      ing + "350 g de pasta; aceite y sal", ["Cuece la pasta", verdura, prep, "Mezcla todo con la pasta"].join("; "));
    nueva("Arroz con" + nombre, "comer", 40, claves + "arroz", "rice dish",
      ing + "320 g de arroz; 900 ml de caldo; aceite y sal", [verdura, prep, "Junta todo, añade el arroz y el caldo caliente", "Cuece 18 minutos y deja reposar 5"].join("; "));
    nueva("Revuelto de" + nombre, "cenar", 20, claves + "revuelto huevo", "scrambled eggs",
      ing + "5 huevos; aceite y sal", [verdura, prep, "Junta todo, añade los huevos batidos y remueve hasta que cuajen"].join("; "));
    nueva("Quiche de" + nombre, "cenar", 55, claves + "quiche tarta huevo nata horno", "quiche",
      ing + "1 masa quebrada; 3 huevos; 200 ml de nata; queso rallado", [verdura, prep, "Reparte sobre la masa y cubre con huevo, nata y queso", "Hornea a 180 °C unos 35 minutos"].join("; "));
  });

  RECETAS.forEach(r => r.nombre = r.nombre.replace(/^(Lentejas|Alubias) guisados/, "$1 guisadas")
    .replace(/^(Gambas|Sardinas) frito$/, "$1 fritas").replace(/^(Calamares|Boquerones) frito$/, "$1 fritos")
    .replace(/^(Costillas|Albóndigas|Salchichas) guisado/, "$1 guisadas").replace(/^(Costillas|Albóndigas|Salchichas) encebollado/, "$1 encebolladas")
    .replace(/^Carrillada (guisad|encebollad)o/, "Carrillada $1a"));
  // Quita nombres repetidos
  const vistos = new Set();
  for (let n = 0; n < RECETAS.length; n++) {
    const clave = RECETAS[n].nombre.toLowerCase();
    if (vistos.has(clave)) RECETAS.splice(n--, 1); else vistos.add(clave);
  }
})();

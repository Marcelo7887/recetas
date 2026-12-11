// Para añadir una receta: copia un bloque R(...) y cambia los datos.
// Orden: id, nombre, momento, minutos, palabras para buscar, foto (búsqueda), ingredientes, pasos
const RECETAS = [];
function R(id, nombre, momento, min, claves, foto, ingredientes, pasos) {
  RECETAS.push({ id, nombre, momento, min, claves, foto, ingredientes: ingredientes.split("; "), pasos: pasos.split("; ") });
}
const AMBOS = "comer cenar";

R("pollo-patatas","Pollo al horno con patatas",AMBOS,60,"pollo patata horno","roast chicken potatoes",
"4 muslos de pollo; 4 patatas; 1 cebolla; 2 ajos; aceite, sal, pimienta y tomillo; 1 vaso de vino blanco o agua",
"Precalienta el horno a 200 °C; Corta patatas y cebolla en rodajas y ponlas en la bandeja con aceite y sal; Coloca encima el pollo salpimentado con ajo y tomillo; Hornea 25 minutos; Da la vuelta al pollo, añade el vino y hornea 25 minutos más, hasta que no quede rosa junto al hueso");
R("pollo-esparragos","Pollo salteado con espárragos",AMBOS,20,"pollo esparrago","chicken asparagus",
"2 pechugas de pollo; 1 manojo de espárragos verdes; 2 ajos; aceite, sal y pimienta; zumo de medio limón",
"Corta el pollo en dados y los espárragos en trozos; Dora el pollo y resérvalo; Saltea ajos y espárragos 6 minutos; Junta todo con el limón y cocina 3 minutos");
R("pollo-ajillo","Pollo al ajillo",AMBOS,40,"pollo ajo","pollo al ajillo",
"1 kg de pollo troceado; 8 ajos; 1 vaso de vino blanco; 1 hoja de laurel; aceite y sal",
"Sala el pollo y dóralo bien; Añade los ajos y el laurel; Vierte el vino y cocina tapado 25 minutos a fuego medio");
R("arroz-pollo","Arroz con pollo","comer",45,"pollo arroz pimiento tomate","arroz con pollo",
"300 g de arroz; 500 g de pollo; 1 pimiento; 1 tomate rallado; 2 ajos; 900 ml de caldo; aceite, sal y colorante",
"Dora el pollo; Sofríe ajo, pimiento y tomate; Añade el arroz y remueve; Echa el caldo caliente y el colorante; Cuece 18 minutos y deja reposar 5");
R("potaje-garbanzos","Potaje de garbanzos con espinacas","comer",90,"potaje garbanzo espinaca bacalao legumbre cuchara","potaje de vigilia",
"400 g de garbanzos (en remojo la noche anterior); 300 g de espinacas; 200 g de bacalao desalado (opcional); 1 cebolla; 2 ajos; 1 tomate; pimentón, laurel, aceite y sal",
"Cuece los garbanzos con laurel en agua caliente 1 hora; Sofríe cebolla, ajo, tomate y pimentón; Añade el sofrito, las espinacas y el bacalao; Cuece 20 minutos y rectifica de sal");
R("potaje-judias","Potaje de alubias con chorizo","comer",100,"potaje alubia judia habichuela chorizo legumbre cuchara","fabada",
"400 g de alubias blancas (en remojo la noche anterior); 1 chorizo; 1 patata; 1 cebolla; 2 ajos; pimentón, laurel y sal",
"Pon todo menos la sal en una olla cubierto de agua fría; Cuece a fuego lento unos 90 minutos, hasta que estén tiernas; Sala al final y deja reposar");
R("lentejas","Lentejas con verduras","comer",50,"lenteja potaje zanahoria patata legumbre cuchara","lentil stew",
"350 g de lentejas; 2 zanahorias; 1 patata; 1 cebolla; 1 pimiento; 2 ajos; pimentón, laurel, aceite y sal",
"Trocea las verduras; Ponlo todo en la olla cubierto de agua; Cuece 40 minutos a fuego suave; Sala al final");
R("tortilla","Tortilla de patatas",AMBOS,40,"patata huevo cebolla tortilla","tortilla de patatas",
"4 patatas; 6 huevos; 1 cebolla; aceite y sal",
"Fríe a fuego suave la patata y la cebolla en láminas; Escurre y mezcla con el huevo batido; Cuaja en la sartén 3 minutos; Da la vuelta con un plato y cuaja 2 minutos más");
R("patatas-carne","Patatas guisadas con carne","comer",75,"patata carne ternera guiso cuchara","beef potato stew",
"500 g de ternera para guisar; 4 patatas; 1 cebolla; 1 zanahoria; 2 ajos; 1 vaso de vino; laurel, aceite y sal",
"Dora la carne; Sofríe las verduras; Añade vino, laurel y agua y cuece 40 minutos; Añade las patatas y cuece 20 minutos");
R("salmorejo","Salmorejo cordobés",AMBOS,15,"tomate pan huevo jamon salmorejo","salmorejo",
"1 kg de tomates maduros; 200 g de pan; 100 ml de aceite de oliva; 1 ajo; sal; huevo duro y jamón para servir",
"Tritura los tomates y cuélalos; Añade el pan y deja que se empape; Tritura con ajo y sal añadiendo el aceite poco a poco; Enfría y sirve con huevo y jamón");
R("macarrones","Macarrones con tomate y carne","comer",30,"pasta macarron carne tomate queso","macaroni bolognese",
"350 g de macarrones; 300 g de carne picada; 400 g de tomate triturado; 1 cebolla; queso rallado; aceite y sal",
"Cuece la pasta; Sofríe la cebolla y la carne; Añade el tomate y cocina 15 minutos; Mezcla y cubre con queso");
R("merluza","Merluza en salsa verde",AMBOS,30,"merluza pescado ajo perejil guisante","merluza en salsa verde",
"4 lomos de merluza; 3 ajos; perejil; 1 cucharada de harina; 1 vaso de caldo de pescado; guisantes; aceite y sal",
"Dora el ajo picado; Añade la harina y luego el caldo; Pon la merluza y los guisantes; Cocina 8 minutos moviendo la cazuela y añade perejil");
R("salmon","Salmón al horno con verduras","cenar",30,"salmon pescado calabacin cebolla","baked salmon vegetables",
"2 lomos de salmón; 1 calabacín; 1 cebolla; limón, aceite y sal",
"Hornea las verduras 15 minutos a 200 °C; Pon encima el salmón con limón; Hornea 12 minutos");
R("crema-calabacin","Crema de calabacín","cenar",30,"calabacin patata puerro crema verdura","zucchini soup",
"3 calabacines; 1 patata; 1 puerro; 2 quesitos; aceite y sal",
"Rehoga el puerro; Añade calabacín y patata y cubre con agua; Cuece 20 minutos; Tritura con los quesitos");
R("revuelto","Revuelto de espárragos y gambas","cenar",15,"esparrago huevo gamba revuelto","scrambled eggs asparagus",
"1 manojo de espárragos; 4 huevos; 150 g de gambas peladas; 1 ajo; aceite y sal",
"Saltea ajo y espárragos 7 minutos; Añade las gambas 2 minutos; Echa los huevos y remueve hasta que cuajen");
R("ensalada-pollo","Ensalada de pollo","cenar",20,"pollo lechuga tomate ensalada","chicken salad lettuce",
"1 pechuga de pollo; lechuga; 2 tomates; maíz; queso; aceite, vinagre y sal",
"Haz el pollo a la plancha hasta que esté blanco por dentro; Córtalo en tiras; Mézclalo con lo demás y aliña");

// --- Pollo y pavo ---
R("pollo-limon","Pollo al limón",AMBOS,35,"pollo limon","lemon chicken","600 g de pollo troceado; 2 limones; 2 ajos; 1 vaso de caldo; aceite y sal","Dora el pollo; Añade ajo, zumo de limón y caldo; Cocina 20 minutos hasta que la salsa espese");
R("pollo-curry","Pollo al curry",AMBOS,35,"pollo curry cebolla nata arroz","chicken curry","600 g de pechuga; 1 cebolla; 200 ml de nata; 1 cucharada de curry; aceite y sal","Sofríe la cebolla; Dora el pollo en dados; Añade curry y nata; Cocina 12 minutos");
R("pollo-champi","Pollo con champiñones",AMBOS,35,"pollo champiñon seta nata cebolla","chicken mushroom sauce","600 g de pollo; 300 g de champiñones; 1 cebolla; 200 ml de nata; aceite y sal","Dora el pollo y resérvalo; Sofríe cebolla y champiñones; Añade pollo y nata y cocina 15 minutos");
R("pollo-verduras","Pollo con verduras al wok",AMBOS,25,"pollo pimiento calabacin cebolla zanahoria verdura soja","chicken stir fry vegetables","2 pechugas; 1 pimiento; 1 calabacín; 1 cebolla; 1 zanahoria; salsa de soja; aceite","Corta todo en tiras; Dora el pollo; Saltea las verduras 6 minutos; Junta todo con la soja");
R("pollo-empanado","Pechuga empanada",AMBOS,25,"pollo huevo pan rallado filete","chicken milanesa","4 filetes de pechuga; 2 huevos; pan rallado; aceite y sal","Sala los filetes; Pásalos por huevo y pan rallado; Fríe 4 minutos por cada lado");
R("pavo-plancha","Pavo a la plancha con verduras","cenar",20,"pavo calabacin pimiento plancha","grilled turkey vegetables","4 filetes de pavo; 1 calabacín; 1 pimiento; aceite, sal y orégano","Haz las verduras a la plancha; Cocina el pavo 4 minutos por lado; Sirve con orégano");
// --- Carne ---
R("albondigas","Albóndigas en salsa","comer",60,"carne picada albondiga tomate cebolla huevo","albondigas","500 g de carne picada; 1 huevo; pan rallado; 1 cebolla; 200 g de tomate; 1 vaso de caldo; ajo, aceite y sal","Mezcla carne, huevo, ajo y pan rallado y forma bolas; Dóralas; Haz un sofrito de cebolla y tomate con el caldo; Cuece las albóndigas 25 minutos");
R("lomo-pimientos","Lomo con pimientos",AMBOS,30,"lomo cerdo pimiento","pork loin peppers","8 filetes de lomo; 3 pimientos verdes; 2 ajos; aceite y sal","Fríe los pimientos a fuego suave; Haz el lomo con el ajo; Sirve junto");
R("solomillo","Solomillo al whisky",AMBOS,35,"solomillo cerdo ajo whisky patata","solomillo al whisky","2 solomillos de cerdo; 8 ajos; 100 ml de whisky; zumo de 1 limón; 1 vaso de caldo; aceite y sal","Dora los medallones; Sofríe los ajos; Añade whisky y deja evaporar; Echa limón y caldo y cocina 10 minutos");
R("costillas","Costillas al horno","comer",80,"costilla cerdo horno miel patata","baked pork ribs","1,2 kg de costillas; 2 cucharadas de miel; 2 de soja; pimentón, ajo y sal","Unta las costillas con la mezcla; Hornea tapadas a 180 °C 60 minutos; Destapa y dora 15 minutos");
R("hamburguesa","Hamburguesas caseras",AMBOS,25,"hamburguesa carne picada pan queso tomate lechuga","homemade hamburger","600 g de carne picada; 4 panes; queso; lechuga; tomate; sal","Forma 4 hamburguesas; Hazlas hasta que no queden rosas por dentro; Monta con queso y verduras");
R("flamenquin","Flamenquín cordobés",AMBOS,35,"flamenquin lomo jamon cerdo huevo pan rallado","flamenquin cordobes","8 filetes finos de lomo; 8 lonchas de jamón serrano; 2 huevos; pan rallado; aceite","Enrolla el lomo con el jamón dentro; Pasa por huevo y pan rallado; Fríe a fuego medio hasta dorar y que esté hecho por dentro");
R("san-jacobo","San Jacobos",AMBOS,20,"san jacobo lomo jamon queso huevo","san jacobo comida","8 filetes finos de lomo; jamón cocido; queso; huevo; pan rallado; aceite","Rellena dos filetes con jamón y queso; Empana; Fríe por ambos lados");
R("carrillada","Carrillada en salsa","comer",150,"carrillada cerdo ternera vino guiso","carrillada","1 kg de carrilladas; 2 cebollas; 2 zanahorias; 1 vaso de vino tinto; caldo; ajo, laurel y sal","Dora la carne; Sofríe las verduras; Añade vino y caldo; Cuece a fuego lento 2 horas");
R("ropa-vieja","Ropa vieja","comer",30,"garbanzo carne sobras cocido tomate","ropa vieja garbanzos","400 g de garbanzos cocidos; carne de cocido; 1 cebolla; 200 g de tomate; pimentón y aceite","Sofríe cebolla y tomate; Añade carne deshilachada; Saltea con los garbanzos");
// --- Cuchara ---
R("cocido","Cocido de garbanzos","comer",150,"cocido potaje puchero garbanzo pollo carne patata zanahoria cuchara legumbre","cocido madrileño","350 g de garbanzos en remojo; 2 muslos de pollo; 300 g de ternera; tocino; 2 patatas; 2 zanahorias; repollo","Pon las carnes en agua y espuma; Añade los garbanzos y cuece 90 minutos; Añade verduras y cuece 30 más");
R("puchero","Puchero andaluz","comer",150,"puchero caldo garbanzo pollo verdura cuchara","puchero andaluz","200 g de garbanzos en remojo; 500 g de pollo; hueso de jamón; apio; puerro; zanahoria; patata; hierbabuena","Pon todo en la olla con agua; Espuma; Cuece 2 horas; Sirve el caldo con hierbabuena");
R("berza","Berza andaluza","comer",150,"berza potaje garbanzo alubia chorizo morcilla acelga cuchara","berza andaluza","150 g de garbanzos y 150 g de alubias en remojo; 300 g de cerdo; chorizo; morcilla; acelgas; pimentón","Cuece legumbres y carne 90 minutos; Añade acelgas y pimentón; Cuece 30 minutos y añade la morcilla");
R("lentejas-chorizo","Lentejas con chorizo","comer",50,"lenteja chorizo potaje patata cuchara legumbre","lentejas con chorizo","350 g de lentejas; 1 chorizo; 1 patata; 1 zanahoria; cebolla, ajo, laurel y pimentón","Pon todo en la olla cubierto de agua; Cuece 40 minutos; Sala al final");
R("patatas-choco","Patatas con choco","comer",50,"patata choco sepia guiso marisco cuchara","patatas con choco","600 g de choco; 4 patatas; 1 cebolla; 1 pimiento; 2 ajos; vino blanco; laurel","Sofríe las verduras; Añade el choco y el vino; Cubre de agua y cuece 20 minutos; Añade patatas y cuece 20 más");
R("patatas-riojana","Patatas a la riojana","comer",45,"patata chorizo guiso cuchara","patatas a la riojana","5 patatas; 1 chorizo; 1 cebolla; 1 pimiento; pimentón y laurel","Sofríe cebolla, pimiento y chorizo; Añade patatas chascadas y pimentón; Cubre de agua y cuece 25 minutos");
R("sopa-fideos","Sopa de fideos con pollo","cenar",25,"sopa fideo pollo caldo cuchara","chicken noodle soup","1,5 l de caldo de pollo; 120 g de fideos; pollo cocido; hierbabuena","Hierve el caldo; Cuece los fideos; Añade el pollo desmenuzado");
R("sopa-ajo","Sopa de ajo","cenar",25,"sopa ajo pan huevo pimenton cuchara","sopa de ajo","6 ajos; pan duro; 4 huevos; pimentón; 1 l de caldo; aceite","Dora los ajos y el pan; Añade pimentón y caldo; Cuece 10 minutos; Escalfa los huevos");
R("crema-calabaza","Crema de calabaza","cenar",35,"calabaza zanahoria patata crema verdura cuchara","pumpkin soup","700 g de calabaza; 1 zanahoria; 1 patata; 1 cebolla; aceite y sal","Rehoga la cebolla; Añade el resto y cubre con agua; Cuece 25 minutos y tritura");
R("menestra","Menestra de verduras",AMBOS,35,"menestra verdura guisante alcachofa zanahoria judia verde jamon","menestra de verduras","600 g de menestra; 80 g de jamón; 1 cebolla; 1 cucharada de harina; aceite","Cuece las verduras; Sofríe cebolla y jamón; Añade harina y un poco de caldo; Junta 5 minutos");
// --- Pescado y marisco ---
R("bacalao-tomate","Bacalao con tomate",AMBOS,35,"bacalao pescado tomate pimiento","bacalao con tomate","4 lomos de bacalao desalado; 500 g de tomate triturado; 1 cebolla; 1 pimiento; aceite","Sofríe cebolla y pimiento; Añade el tomate 15 minutos; Pon el bacalao 10 minutos");
R("dorada-horno","Dorada al horno con patatas",AMBOS,50,"dorada lubina pescado patata horno","baked sea bream","2 doradas limpias; 3 patatas; 1 cebolla; limón; aceite y sal","Hornea patata y cebolla 25 minutos a 190 °C; Pon el pescado encima; Hornea 20 minutos");
R("boquerones","Boquerones fritos","cenar",20,"boqueron pescado harina frito","boquerones fritos","600 g de boquerones limpios; harina; aceite y sal","Congélalos antes si se van a consumir poco hechos; Sala y enharina; Fríe en aceite muy caliente");
R("calamares-salsa","Calamares en salsa",AMBOS,45,"calamar choco marisco tomate cebolla","calamares en salsa","800 g de calamares; 2 cebollas; 1 tomate; vino blanco; ajo y laurel","Sofríe cebolla, ajo y tomate; Añade calamares y vino; Cocina 30 minutos");
R("gambas-ajillo","Gambas al ajillo","cenar",12,"gamba langostino ajo marisco","gambas al ajillo","400 g de gambas peladas; 5 ajos; guindilla; aceite y sal","Dora los ajos con la guindilla; Añade las gambas; Cocina 2 minutos");
R("atun-cebolla","Atún encebollado",AMBOS,35,"atun pescado cebolla","atun encebollado","600 g de atún; 3 cebollas; vino blanco; laurel; aceite y sal","Pocha la cebolla; Dora el atún aparte; Junta con el vino y cocina 8 minutos");
// --- Arroz y pasta ---
R("paella-marisco","Arroz con marisco","comer",45,"arroz marisco gamba calamar mejillon paella","paella de marisco","320 g de arroz; gambas; calamar; mejillones; 1 tomate; pimiento; 900 ml de caldo de pescado; azafrán","Sofríe calamar, pimiento y tomate; Añade el arroz; Echa el caldo; Pon el marisco y cuece 18 minutos");
R("arroz-cubana","Arroz a la cubana",AMBOS,25,"arroz huevo tomate platano","arroz a la cubana","300 g de arroz; 4 huevos; tomate frito; plátano (opcional)","Cuece el arroz; Fríe los huevos; Sirve con el tomate");
R("arroz-verduras","Arroz con verduras","comer",40,"arroz verdura pimiento calabacin judia verde","vegetable paella","320 g de arroz; pimiento; calabacín; judías verdes; tomate; 900 ml de caldo","Sofríe las verduras; Añade el arroz; Echa el caldo y cuece 18 minutos");
R("carbonara","Espaguetis carbonara",AMBOS,20,"espagueti pasta huevo bacon panceta queso","spaghetti carbonara","350 g de espaguetis; 150 g de panceta; 3 yemas y 1 huevo; queso curado rallado; pimienta","Cuece la pasta; Dora la panceta; Fuera del fuego mezcla con huevo, queso y un poco de agua de cocción");
R("pasta-atun","Pasta con atún y tomate",AMBOS,20,"pasta macarron espagueti atun tomate","pasta tuna tomato","350 g de pasta; 2 latas de atún; tomate frito; cebolla","Cuece la pasta; Sofríe la cebolla; Añade tomate y atún y mezcla");
R("pasta-gambas","Pasta con gambas al ajillo",AMBOS,20,"pasta espagueti gamba ajo","shrimp garlic pasta","350 g de pasta; 250 g de gambas; 4 ajos; guindilla; aceite","Cuece la pasta; Saltea ajo y gambas; Mezcla");
R("lasana","Lasaña de carne","comer",75,"lasaña pasta carne picada tomate queso bechamel","lasagna","12 placas; 500 g de carne picada; tomate; cebolla; 500 ml de bechamel; queso","Haz el relleno de carne y tomate; Monta capas de pasta y relleno; Cubre con bechamel y queso; Hornea a 190 °C 30 minutos");
R("ensalada-pasta","Ensalada de pasta",AMBOS,20,"pasta ensalada atun tomate maiz huevo","pasta salad","300 g de pasta; atún; tomate; maíz; huevo duro; aceite y vinagre","Cuece y enfría la pasta; Trocea el resto; Mezcla y aliña");
// --- Huevos, verduras y cenas rápidas ---
R("tortilla-francesa","Tortilla francesa con queso","cenar",10,"tortilla huevo queso jamon","french omelette","6 huevos; queso; jamón (opcional); aceite y sal","Bate los huevos; Cuaja en la sartén; Rellena y dobla");
R("huevos-flamenca","Huevos a la flamenca",AMBOS,30,"huevo tomate chorizo jamon guisante patata","huevos a la flamenca","4 huevos; tomate frito; chorizo; jamón; guisantes; patata frita","Reparte tomate y verduras en cazuelas; Casca los huevos; Hornea a 200 °C 10 minutos");
R("huevos-rotos","Huevos rotos con jamón",AMBOS,30,"huevo patata jamon","huevos rotos","4 patatas; 4 huevos; 100 g de jamón; aceite y sal","Fríe las patatas; Fríe los huevos; Ponlos encima con el jamón y rómpelos");
R("pisto","Pisto con huevo",AMBOS,45,"pisto calabacin pimiento tomate cebolla huevo berenjena verdura","pisto","2 calabacines; 2 pimientos; 1 cebolla; 500 g de tomate; 4 huevos","Pocha cebolla y pimiento; Añade calabacín; Echa el tomate y cocina 20 minutos; Sirve con huevo frito");
R("revuelto-champi","Revuelto de champiñones","cenar",15,"huevo champiñon seta jamon revuelto","scrambled eggs mushrooms","300 g de champiñones; 5 huevos; jamón; ajo","Saltea ajo y champiñones; Añade jamón; Echa los huevos y remueve");
R("espinacas-garbanzos","Espinacas con garbanzos",AMBOS,25,"espinaca garbanzo comino pan","espinacas con garbanzos","500 g de espinacas; 400 g de garbanzos cocidos; ajo; pan; comino; pimentón; vinagre","Fríe ajo y pan y májalos con especias; Rehoga las espinacas; Añade garbanzos y majado");
R("berenjenas-miel","Berenjenas fritas con miel","cenar",30,"berenjena miel harina verdura","berenjenas con miel","2 berenjenas; harina; leche; miel; aceite y sal","Remoja las láminas en leche 15 minutos; Enharina y fríe; Sirve con miel");
R("calabacin-relleno","Calabacines rellenos",AMBOS,50,"calabacin carne picada queso tomate","stuffed zucchini","2 calabacines; 300 g de carne picada; cebolla; tomate; queso","Vacía los calabacines y hornéalos 15 minutos; Sofríe carne, cebolla y pulpa con tomate; Rellena, pon queso y gratina");
R("judias-jamon","Judías verdes con jamón","cenar",30,"judia verde jamon patata ajo verdura","green beans ham","600 g de judías verdes; 1 patata; 80 g de jamón; 2 ajos","Cuece judías y patata; Dora ajo y jamón; Saltea todo junto");
R("coliflor-gratinada","Coliflor gratinada","cenar",35,"coliflor bechamel queso verdura","cauliflower gratin","1 coliflor; 400 ml de bechamel; queso","Cuece la coliflor 10 minutos; Cubre con bechamel y queso; Gratina");
R("croquetas","Croquetas de jamón",AMBOS,60,"croqueta jamon leche harina huevo","croquetas","600 ml de leche; 70 g de harina; 60 g de mantequilla; 100 g de jamón; huevo; pan rallado","Haz una bechamel espesa con el jamón; Enfría en la nevera 3 horas; Forma, empana y fríe");
R("pizza","Pizza casera rápida","cenar",25,"pizza queso tomate jamon champiñon","homemade pizza","1 masa de pizza; tomate; mozzarella; jamón; champiñones; orégano","Extiende la masa; Pon tomate y lo demás; Hornea a 220 °C 12 minutos");
R("ensalada-mixta","Ensalada mixta","cenar",15,"ensalada lechuga tomate atun huevo cebolla","ensalada mixta","lechuga; 2 tomates; atún; 2 huevos duros; cebolla; aceitunas","Cuece los huevos; Trocea todo; Aliña");
R("ensaladilla","Ensaladilla rusa",AMBOS,45,"ensaladilla patata atun huevo mayonesa zanahoria","ensaladilla rusa","4 patatas; 2 zanahorias; 2 huevos; atún; mayonesa; guisantes","Cuece patatas, zanahorias y huevos; Trocea; Mezcla con lo demás y guarda en la nevera");
R("gazpacho","Gazpacho andaluz",AMBOS,15,"gazpacho tomate pepino pimiento sopa fria","gazpacho","1 kg de tomates; 1 pepino; 1 pimiento; 1 ajo; aceite, vinagre y sal","Trocea todo; Tritura y cuela; Sirve muy frío");
R("mazamorra","Mazamorra cordobesa","cenar",15,"mazamorra almendra pan ajo","mazamorra cordobesa","200 g de almendras; 200 g de pan; 1 ajo; aceite, vinagre, sal y agua","Remoja el pan; Tritura con almendra y ajo; Añade aceite poco a poco; Enfría");

// --- Más potajes y cuchara ---
R("potaje-acelgas","Potaje de garbanzos con acelgas","comer",90,"potaje garbanzo acelga patata cuchara legumbre","chickpea chard stew","350 g de garbanzos en remojo; 1 manojo de acelgas; 1 patata; ajo; cebolla; pimentón; laurel","Cuece los garbanzos 1 hora; Añade un sofrito con pimentón; Echa acelgas y patata; Cuece 25 minutos");
R("potaje-calabaza","Potaje de alubias con calabaza","comer",100,"potaje alubia calabaza cuchara legumbre","bean pumpkin stew","350 g de alubias en remojo; 400 g de calabaza; cebolla; ajo; tomate; pimentón","Cuece las alubias 1 hora a fuego lento; Añade el sofrito y la calabaza; Cuece 30 minutos");
R("potaje-arroz","Potaje de lentejas con arroz","comer",50,"potaje lenteja arroz cuchara legumbre","lentils with rice","250 g de lentejas; 80 g de arroz; zanahoria; cebolla; ajo; pimentón; laurel","Cuece lentejas y verduras 25 minutos; Añade el arroz; Cuece 18 minutos más");
R("garbanzos-langostinos","Garbanzos con langostinos",AMBOS,30,"garbanzo langostino gamba marisco potaje cuchara","chickpeas shrimp","400 g de garbanzos cocidos; 250 g de langostinos; cebolla; ajo; tomate; caldo de pescado","Haz el sofrito; Añade garbanzos y caldo 10 minutos; Echa los langostinos 3 minutos");
R("alubias-almejas","Alubias con almejas","comer",100,"alubia judia almeja marisco potaje cuchara","fabes con almejas","350 g de alubias en remojo; 400 g de almejas; cebolla; ajo; perejil; vino blanco","Cuece las alubias 90 minutos; Abre las almejas con ajo y vino; Junta y cocina 5 minutos");
R("marmitako","Marmitako de atún","comer",45,"marmitako atun patata pimiento pescado guiso cuchara","marmitako","500 g de atún; 4 patatas; 1 cebolla; 2 pimientos; tomate; caldo de pescado","Sofríe las verduras; Añade patatas y caldo 20 minutos; Apaga el fuego y añade el atún 5 minutos");
R("caldereta","Caldereta de cordero","comer",100,"caldereta cordero patata guiso cuchara","caldereta de cordero","1 kg de cordero; 3 patatas; pimiento; cebolla; ajo; vino; pimentón","Dora el cordero; Añade verduras, vino y agua; Cuece 1 hora; Añade patatas 25 minutos");
R("rabo-toro","Rabo de toro cordobés","comer",200,"rabo toro ternera vino guiso","rabo de toro","1,5 kg de rabo; 2 cebollas; 3 zanahorias; 2 tomates; 400 ml de vino; caldo; laurel","Enharina y dora el rabo; Sofríe las verduras; Añade vino y caldo; Cuece 3 horas a fuego lento");
R("fideua","Fideuá","comer",40,"fideua fideo marisco gamba calamar pasta","fideua","300 g de fideos gruesos; calamar; gambas; tomate; ajo; 800 ml de caldo de pescado","Sofríe el marisco; Tuesta los fideos; Añade caldo; Cuece 12 minutos");
R("fideos-almejas","Fideos con almejas","comer",30,"fideo almeja marisco cuchara","fideos con almejas","250 g de fideos; 400 g de almejas; cebolla; pimiento; tomate; caldo","Haz el sofrito; Añade caldo y fideos; A mitad echa las almejas; Desecha las que no se abran");
R("sopa-verduras","Sopa de verduras","cenar",35,"sopa verdura zanahoria puerro apio cuchara","vegetable soup","2 zanahorias; 1 puerro; apio; 1 patata; judías verdes; sal","Trocea todo; Cubre con agua; Cuece 30 minutos");
R("sopa-marisco","Sopa de marisco","cenar",40,"sopa marisco gamba mejillon pescado arroz cuchara","sopa de marisco","gambas; mejillones; rape; tomate; cebolla; 1,5 l de caldo; un puñado de arroz","Sofríe cebolla y tomate; Añade caldo y arroz 15 minutos; Echa el marisco 5 minutos");
R("sopa-picadillo","Sopa de picadillo","cenar",20,"sopa caldo huevo jamon fideo cuchara","sopa de picadillo","1,5 l de caldo de puchero; fideos; 2 huevos duros; jamón; hierbabuena","Hierve el caldo; Cuece los fideos; Añade huevo y jamón picados");
R("crema-zanahoria","Crema de zanahoria","cenar",30,"crema zanahoria patata verdura cuchara","carrot soup","600 g de zanahoria; 1 patata; 1 cebolla; aceite y sal","Rehoga la cebolla; Añade el resto y agua; Cuece 20 minutos y tritura");
R("crema-champi","Crema de champiñones","cenar",30,"crema champiñon seta nata cuchara","mushroom soup","500 g de champiñones; 1 cebolla; 1 patata; 100 ml de nata; caldo","Saltea cebolla y champiñones; Añade patata y caldo 20 minutos; Tritura con la nata");
// --- Más pollo ---
R("pollo-cerveza","Pollo a la cerveza",AMBOS,45,"pollo cerveza cebolla","chicken beer stew","1 kg de pollo; 2 cebollas; 1 lata de cerveza; ajo; laurel","Dora el pollo; Pocha la cebolla; Añade la cerveza y cocina 30 minutos");
R("pollo-tomate","Pollo con tomate",AMBOS,45,"pollo tomate pimiento","pollo con tomate","1 kg de pollo; 600 g de tomate triturado; pimiento; ajo","Dora el pollo; Sofríe el pimiento; Añade tomate y pollo y cocina 30 minutos");
R("pollo-almendras","Pollo en salsa de almendras",AMBOS,45,"pollo almendra salsa","pollo en salsa de almendras","1 kg de pollo; 60 g de almendras; 1 rebanada de pan; ajo; vino; caldo","Fríe almendras, pan y ajo y májalos; Dora el pollo; Añade vino, caldo y majado; Cocina 30 minutos");
R("alitas","Alitas de pollo al horno",AMBOS,50,"pollo alita horno","baked chicken wings","1 kg de alitas; pimentón; ajo en polvo; aceite y sal","Adoba las alitas; Hornea a 200 °C 45 minutos dándoles la vuelta");
R("fajitas","Fajitas de pollo","cenar",25,"fajita pollo pimiento cebolla tortilla trigo","chicken fajitas","8 tortillas de trigo; 2 pechugas; 2 pimientos; 1 cebolla; especias","Saltea el pollo en tiras; Añade las verduras; Rellena las tortillas");
// --- Más carne ---
R("ternera-salsa","Ternera en salsa","comer",100,"ternera carne zanahoria vino guiso salsa","ternera en salsa","1 kg de ternera; 2 zanahorias; 1 cebolla; vino; caldo; laurel","Dora la carne; Sofríe las verduras; Añade vino y caldo; Cuece 75 minutos");
R("lomo-leche","Lomo a la leche","comer",70,"lomo cerdo leche","lomo a la leche","1 kg de cinta de lomo; 750 ml de leche; ajo; pimienta","Dora el lomo; Añade leche y ajo; Cuece 50 minutos; Corta y tritura la salsa");
R("magro-tomate","Magro con tomate",AMBOS,50,"magro cerdo tomate carne","magro con tomate","800 g de magro; 600 g de tomate; pimiento; ajo","Dora la carne; Añade el pimiento y el tomate; Cocina 35 minutos");
R("pinchitos","Pinchitos morunos",AMBOS,30,"pinchito cerdo pollo especias plancha","pinchos morunos","600 g de carne en dados; especias para pinchitos; aceite; limón","Adoba la carne 2 horas en la nevera; Ensarta; Hazlos a la plancha");
R("chuletas","Chuletas de cerdo con patatas",AMBOS,35,"chuleta cerdo patata","pork chops potatoes","4 chuletas; 4 patatas; ajo; aceite y sal","Fríe las patatas; Haz las chuletas con ajo; Sirve juntas");
R("salchichas-vino","Salchichas al vino",AMBOS,30,"salchicha vino cebolla","salchichas al vino","12 salchichas frescas; 1 cebolla; 1 vaso de vino blanco","Dora las salchichas; Pocha la cebolla; Añade el vino y cocina 15 minutos");
R("pastel-carne","Pastel de carne y patata","comer",60,"pastel carne picada patata puré queso","shepherds pie","500 g de carne picada; 1 kg de patatas; tomate; cebolla; queso","Haz puré de patata; Sofríe la carne con tomate; Monta en capas; Gratina");
// --- Más pescado ---
R("salmon-plancha","Salmón a la plancha","cenar",15,"salmon pescado plancha limon","grilled salmon","4 lomos de salmón; limón; aceite y sal","Calienta la plancha; Haz el salmón 4 minutos por lado; Sirve con limón");
R("merluza-romana","Merluza a la romana","cenar",20,"merluza pescado huevo harina","merluza a la romana","600 g de merluza; harina; 2 huevos; aceite","Sala el pescado; Pasa por harina y huevo; Fríe");
R("adobo","Cazón en adobo","cenar",30,"cazon adobo pescado frito","cazon en adobo","600 g de cazón; vinagre; ajo; orégano; pimentón; comino; harina","Adoba el pescado en la nevera 4 horas; Escurre y enharina; Fríe");
R("sepia-plancha","Sepia a la plancha","cenar",20,"sepia choco marisco plancha","sepia a la plancha","1 sepia grande limpia; ajo; perejil; limón","Haz la sepia en plancha fuerte; Añade ajo y perejil; Sirve con limón");
R("mejillones","Mejillones a la marinera","cenar",25,"mejillon marisco tomate","mejillones a la marinera","1 kg de mejillones; cebolla; ajo; tomate; vino blanco","Haz el sofrito; Añade vino y mejillones; Tapa hasta que se abran y desecha los cerrados");
R("emperador","Pez espada a la plancha","cenar",15,"emperador pez espada pescado plancha","grilled swordfish","4 filetes; ajo; perejil; aceite","Haz el pescado 3 minutos por lado; Riega con aceite, ajo y perejil");
R("pastel-atun","Empanada de atún","cenar",50,"empanada atun tomate huevo masa","empanada de atun","2 masas de empanada; 3 latas de atún; tomate; cebolla; huevo duro","Mezcla el relleno; Cierra la empanada; Hornea a 190 °C 30 minutos");
// --- Más arroz, pasta y patata ---
R("arroz-conejo","Arroz con conejo","comer",50,"arroz conejo","arroz con conejo","320 g de arroz; 600 g de conejo; tomate; ajo; 900 ml de caldo","Dora el conejo; Añade sofrito y arroz; Echa caldo y cuece 18 minutos");
R("arroz-caldoso","Arroz caldoso de marisco","comer",40,"arroz caldoso marisco gamba cuchara","arroz caldoso","300 g de arroz; marisco variado; tomate; ajo; 1,5 l de caldo","Haz el sofrito; Añade caldo y arroz; Cuece 15 minutos; Echa el marisco 5 minutos");
R("arroz-tres","Arroz tres delicias","cenar",30,"arroz huevo jamon guisante zanahoria gamba","arroz tres delicias","300 g de arroz; 2 huevos; jamón cocido; guisantes; zanahoria","Cuece el arroz; Haz una tortilla y trocéala; Saltea todo junto");
R("pasta-pollo","Pasta con pollo y nata",AMBOS,25,"pasta pollo nata","chicken cream pasta","350 g de pasta; 2 pechugas; 200 ml de nata; cebolla","Cuece la pasta; Sofríe cebolla y pollo; Añade nata y mezcla");
R("pasta-verduras","Pasta con verduras",AMBOS,25,"pasta calabacin pimiento verdura","pasta primavera","350 g de pasta; calabacín; pimiento; cebolla; tomate","Cuece la pasta; Saltea las verduras; Mezcla");
R("canelones","Canelones de carne","comer",70,"canelon pasta carne bechamel queso","canelones","16 canelones; 500 g de carne picada; cebolla; tomate; bechamel; queso","Haz el relleno; Rellena la pasta; Cubre con bechamel y queso; Gratina");
R("patatas-bravas","Patatas bravas","cenar",35,"patata brava salsa picante","patatas bravas","5 patatas; tomate frito; pimentón picante; ajo; aceite","Fríe las patatas; Haz la salsa; Sirve por encima");
R("patatas-alino","Papas aliñás",AMBOS,35,"patata atun cebolla huevo aliño","papas aliñadas","4 patatas; cebolleta; atún; huevo; perejil; aceite y vinagre","Cuece patatas y huevo; Trocea; Aliña en templado");
R("patatas-rellenas","Patatas rellenas",AMBOS,60,"patata rellena atun carne queso","stuffed potatoes","4 patatas grandes; atún o carne; tomate; queso","Asa las patatas; Vacíalas; Rellena y gratina");
// --- Más verduras, huevos y cenas ---
R("parrillada","Parrillada de verduras","cenar",30,"verdura parrillada calabacin berenjena pimiento esparrago plancha","grilled vegetables","calabacín; berenjena; pimiento; espárragos; aceite y sal gorda","Corta en láminas; Haz a la plancha; Aliña");
R("esparragos-plancha","Espárragos a la plancha","cenar",12,"esparrago plancha verdura","grilled asparagus","2 manojos de espárragos; aceite; sal gorda","Quita la parte dura; Haz 8 minutos a la plancha; Sala");
R("alcachofas-jamon","Alcachofas con jamón","cenar",35,"alcachofa jamon verdura","alcachofas con jamon","8 alcachofas; 80 g de jamón; ajo; limón","Limpia y cuece las alcachofas; Saltea con ajo y jamón");
R("champi-ajillo","Champiñones al ajillo","cenar",15,"champiñon seta ajo","champiñones al ajillo","500 g de champiñones; 4 ajos; perejil; aceite","Dora los ajos; Saltea los champiñones; Añade perejil");
R("habas-jamon","Habas con jamón",AMBOS,35,"haba jamon cebolla verdura","habas con jamon","600 g de habas; 100 g de jamón; 1 cebolla","Pocha la cebolla; Añade las habas y cocina 20 minutos; Echa el jamón");
R("berenjenas-rellenas","Berenjenas rellenas",AMBOS,55,"berenjena rellena carne tomate queso","stuffed eggplant","2 berenjenas; 300 g de carne picada; tomate; cebolla; queso","Asa las berenjenas; Sofríe carne y pulpa; Rellena y gratina");
R("tortilla-calabacin","Tortilla de calabacín","cenar",25,"tortilla huevo calabacin cebolla","zucchini omelette","2 calabacines; 5 huevos; cebolla","Pocha las verduras; Mezcla con huevo; Cuaja por ambos lados");
R("tortilla-esparragos","Tortilla de espárragos","cenar",20,"tortilla huevo esparrago","asparagus omelette","1 manojo de espárragos; 5 huevos; ajo","Saltea los espárragos; Mezcla con huevo; Cuaja");
R("quiche","Quiche de jamón y queso","cenar",45,"quiche jamon queso huevo nata","quiche lorraine","1 masa quebrada; 3 huevos; 200 ml de nata; jamón; queso","Forra el molde; Mezcla el relleno; Hornea a 180 °C 35 minutos");
R("sandwich","Sándwich mixto con huevo","cenar",10,"sandwich pan jamon queso huevo","croque madame","pan de molde; jamón cocido; queso; huevos","Monta el sándwich; Tuesta; Pon un huevo encima");

// --- Aún más carne ---
R("filete-plancha","Filetes de ternera a la plancha","cenar",10,"carne ternera filete plancha","grilled beef steak","4 filetes de ternera; ajo; perejil; aceite y sal","Calienta bien la plancha; Haz los filetes por ambos lados; Añade ajo y perejil");
R("filete-empanado","Filetes de ternera empanados",AMBOS,25,"carne ternera filete empanado huevo","milanesa","4 filetes; 2 huevos; pan rallado; aceite","Sala; Pasa por huevo y pan rallado; Fríe por ambos lados");
R("estofado","Estofado de ternera","comer",110,"carne ternera estofado patata zanahoria guiso cuchara","beef stew","800 g de ternera; 3 patatas; 2 zanahorias; cebolla; vino tinto; laurel","Dora la carne; Sofríe las verduras; Añade vino y agua y cuece 75 minutos; Echa las patatas 25 minutos");
R("ternera-champi","Ternera con champiñones","comer",90,"carne ternera champiñon seta salsa","beef mushroom stew","800 g de ternera; 300 g de champiñones; cebolla; vino; caldo","Dora la carne; Añade cebolla, vino y caldo 60 minutos; Echa los champiñones 15 minutos");
R("redondo","Redondo de ternera en salsa","comer",120,"carne ternera redondo asado salsa","redondo de ternera","1 kg de redondo; 2 cebollas; 2 zanahorias; vino; caldo","Dora la pieza; Añade verduras, vino y caldo; Cuece 90 minutos; Corta en frío y tritura la salsa");
R("secreto","Secreto ibérico a la plancha",AMBOS,15,"carne cerdo secreto iberico plancha","secreto iberico","700 g de secreto; sal gorda","Plancha muy caliente; Haz 4 minutos por lado; Corta en tiras y sala");
R("presa","Presa de cerdo al horno","comer",40,"carne cerdo presa horno patata","roast pork shoulder","800 g de presa; patatas; romero; aceite","Dora la pieza; Hornea con patatas a 190 °C 30 minutos, hasta que esté hecha; Deja reposar");
R("solomillo-roque","Solomillo en salsa de queso",AMBOS,30,"carne cerdo solomillo queso nata roquefort","pork tenderloin blue cheese sauce","2 solomillos; 100 g de queso azul; 200 ml de nata","Dora y termina los medallones; Funde queso con nata; Sirve por encima");
R("codillo","Codillo al horno","comer",150,"carne cerdo codillo horno","roast pork knuckle","2 codillos cocidos; mostaza; miel; patatas","Unta los codillos; Hornea a 180 °C 1 hora con las patatas; Dora al final");
R("cordero-horno","Cordero al horno","comer",120,"carne cordero paletilla horno patata","roast lamb","2 paletillas; patatas; ajo; romero; vino blanco","Pon las patatas debajo; Coloca el cordero; Hornea a 170 °C 90 minutos regando con vino");
R("chuletillas","Chuletillas de cordero",AMBOS,15,"carne cordero chuleta plancha","lamb chops","800 g de chuletillas; ajo; sal","Plancha fuerte; Dora por ambos lados; Sirve con ajo frito");
R("conejo-ajillo","Conejo al ajillo","comer",45,"carne conejo ajo","conejo al ajillo","1 conejo troceado; 8 ajos; vino blanco; tomillo","Dora el conejo; Añade ajos y tomillo; Vierte vino y cocina 30 minutos");
R("higado","Hígado encebollado",AMBOS,30,"carne higado cebolla","higado encebollado","600 g de hígado; 3 cebollas; vino; aceite","Pocha la cebolla; Haz el hígado vuelta y vuelta; Junta y cocina 5 minutos");
R("pavo-salsa","Pavo en salsa","comer",45,"carne pavo salsa zanahoria","turkey stew","800 g de pavo; zanahoria; cebolla; vino; caldo","Dora el pavo; Sofríe las verduras; Añade líquidos y cocina 30 minutos");
R("muslos-miel","Pollo a la miel y mostaza",AMBOS,45,"carne pollo miel mostaza horno","honey mustard chicken","6 muslos; 2 cucharadas de miel; 2 de mostaza; soja","Mezcla la salsa; Unta el pollo; Hornea a 200 °C 40 minutos");
R("brocheta-pollo","Brochetas de pollo y verduras","cenar",30,"carne pollo brocheta pimiento cebolla","chicken skewers","2 pechugas; pimiento; cebolla; aceite y especias","Corta en dados; Ensarta; Haz a la plancha hasta que el pollo esté blanco por dentro");
R("lomo-adobado","Lomo adobado con huevo","cenar",15,"carne cerdo lomo adobado huevo","pork loin fried egg","8 filetes de lomo adobado; 4 huevos","Haz el lomo; Fríe los huevos; Sirve junto");
// --- Aún más pescado y marisco ---
R("merluza-horno","Merluza al horno con patatas",AMBOS,45,"merluza pescado patata horno","baked hake potatoes","4 lomos de merluza; 3 patatas; cebolla; vino blanco","Hornea patatas y cebolla 25 minutos; Pon la merluza y el vino; Hornea 12 minutos");
R("merluza-plancha","Merluza a la plancha","cenar",12,"merluza pescado plancha","grilled hake","4 lomos; ajo; perejil; limón","Haz por la piel primero; Dale la vuelta; Sirve con ajo y perejil");
R("bacalao-pilpil","Bacalao al pil pil",AMBOS,40,"bacalao pescado ajo aceite","bacalao al pil pil","4 lomos desalados; 5 ajos; guindilla; 250 ml de aceite","Confita el bacalao a fuego suave; Retíralo; Liga el aceite con su gelatina moviendo; Vuelve a ponerlo");
R("bacalao-dorado","Bacalao dorado",AMBOS,30,"bacalao pescado huevo patata","bacalhau a bras","300 g de bacalao desmigado desalado; patatas paja; 5 huevos; cebolla","Pocha la cebolla; Añade bacalao y patatas; Echa el huevo y remueve poco");
R("atun-plancha","Atún a la plancha","cenar",10,"atun pescado plancha","grilled tuna steak","4 rodajas de atún congelado previamente; sal gorda; aceite","Plancha muy caliente; Marca 1 o 2 minutos por lado; Sala");
R("caballa-horno","Caballa al horno",AMBOS,30,"caballa pescado azul horno","baked mackerel","4 caballas limpias; limón; ajo; patata","Coloca en bandeja; Aliña; Hornea a 190 °C 20 minutos");
R("sardinas","Sardinas al horno","cenar",20,"sardina pescado azul horno","baked sardines","1 kg de sardinas limpias; ajo; perejil; aceite","Extiéndelas; Aliña; Hornea a 200 °C 10 minutos");
R("lenguado","Lenguado a la meunière","cenar",20,"lenguado pescado mantequilla limon","sole meuniere","4 lenguados; harina; mantequilla; limón","Enharina; Dora en mantequilla; Añade limón y perejil");
R("rape-salsa","Rape en salsa de gambas","comer",40,"rape gamba pescado marisco salsa","monkfish prawns sauce","800 g de rape; 200 g de gambas; cebolla; tomate; vino; caldo","Haz un caldo con las cáscaras; Sofríe cebolla y tomate; Añade rape, gambas y caldo 10 minutos");
R("trucha","Trucha con jamón",AMBOS,25,"trucha pescado jamon","trucha con jamon","4 truchas limpias; jamón; harina","Rellena con jamón; Enharina; Fríe 5 minutos por lado");
R("calamares-fritos","Calamares fritos","cenar",20,"calamar frito marisco harina","calamares fritos","600 g de calamares en anillas; harina; aceite; limón","Seca bien; Enharina; Fríe en aceite muy caliente");
R("calamares-rellenos","Calamares rellenos","comer",60,"calamar relleno jamon huevo marisco","calamares rellenos","8 calamares; jamón; huevo duro; cebolla; tomate; vino","Rellena con las patas, jamón y huevo; Cierra con palillo; Dora; Cuece en salsa 30 minutos");
R("almejas","Almejas a la marinera","cenar",20,"almeja marisco vino","almejas a la marinera","700 g de almejas en agua con sal; cebolla; ajo; vino blanco","Sofríe cebolla y ajo; Añade vino y almejas; Tapa y desecha las que no se abran");
R("pulpo","Pulpo a la gallega",AMBOS,60,"pulpo marisco patata pimenton","pulpo a la gallega","1 pulpo congelado; 3 patatas; pimentón; sal gorda; aceite","Cuece el pulpo unos 40 minutos; Cuece las patatas; Corta y aliña");
R("langostinos-plancha","Langostinos a la plancha","cenar",10,"langostino gamba marisco plancha","grilled prawns","600 g de langostinos; sal gorda","Plancha caliente; Pon sal; Haz 2 minutos por lado");
R("tortillitas","Tortillitas de camarones","cenar",30,"camaron gamba marisco harina","tortillitas de camarones","150 g de camarones; harina de trigo y de garbanzo; cebolleta; perejil; agua","Haz una masa líquida; Fríe cucharadas finas; Escurre");
R("albondigas-pescado","Albóndigas de pescado","comer",50,"albondiga pescado merluza salsa","albondigas de pescado","600 g de merluza sin espinas; huevo; pan; cebolla; caldo","Pica y mezcla; Forma bolas y dóralas; Cuece en salsa 12 minutos");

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

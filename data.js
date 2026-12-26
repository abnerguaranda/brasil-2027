// Contenido del viaje. Fuente: Notion "Brasil 2027". Precios en reales; los dólares se calculan con TASA.
const TASA = 5.543;
const LLEGADA = '2027-05-21T15:00:00-03:00';
const mapa = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const ruta = (...p) => 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(p[0]) + '&destination=' + encodeURIComponent(p[p.length - 1]) + (p.length > 2 ? '&waypoints=' + encodeURIComponent(p.slice(1, -1).join('|')) : '') + '&travelmode=driving';
const COPA = 'Copacabana, Rio de Janeiro';
const TOURS = 'https://wa.me/c/5521972851893';
const BONDINHO = 'https://sac.bondinho.com.br/hc/pt-br/articles/24239141433883-Tipos-de-bilhetes';
const SPIRIT = 'https://www.fairmont.com/es/hotels/rio-de-janeiro/fairmont-rio-de-janeiro-copacabana/dining/spirit-bar.bar.html';

// plan: en orden cronológico. Con "fotos" es actividad principal; con "i" es un detalle (comida, traslado, descanso);
// con "op" es un grupo de opciones; con "dj" es el aviso del Pão de Açúcar.
// *texto* se resalta en color. clave:1 resalta la hora.
// Fotos que rotan en el inicio.
const PORTADA = ['cristo', 'voley3', 'dois1', 'sel1', 'heli2', 'arp2', 'bondinho2'];
// Dirección que guarda nombres y elecciones. Vacía: se usa el botón de WhatsApp.
const REGISTRO = 'https://script.google.com/macros/s/AKfycbwsncXX5WEN67OKE_ejMQGRhdBnbRmnf5sCsw0vrekU2fvS6r9GDr0l-Adf4QzzVckc/exec';
// Lo que cada persona tiene que decidir: [clave, nombre, día].
const DECIDE = [['sup', 'Paddleboard al amanecer', 4], ['marina', 'Cómo llegar al yate', 6], ['heli', 'Vuelo en helicóptero', 7], ['dron', 'Video con dron en Rocinha', 7], ['vie', 'Plan del último día', 8]];
const DIAS = [
 {n:1, d:'Viernes 21', corto:'Vie', num:21, foto:'copanoche', titulo:'Llegada a Río y cena con vista',
  lead:'Aterrizamos, dejamos maletas y *brindamos la primera noche frente a Copacabana*.',
  mini:'Check-in, paseo y rooftop',
  plan:[
   {i:'avion',h:'15:00',t:'Llegada a Río'},
   {i:'auto',h:'16:30',t:'Traslado y check-in',x:'35–70 min desde Santos Dumont, 50–90 min desde Galeão',l:[['Desde SDU',ruta('Santos Dumont Airport, Rio de Janeiro',COPA)],['Desde GIG',ruta('Rio de Janeiro Galeao International Airport',COPA)]]},
   {i:'paseo',h:'18:30',t:'Paseo tranquilo cerca del alojamiento'},
   {op:'cena',h:'20:00',t:'Cena en un rooftop de Copacabana',x:'Estas son las opciones. *El lugar lo definimos más adelante*.',pie:'Consumo propio. La foto de Isabel Lounge es de referencia.',
    o:[['spirit','Spirit Copa Bar','En el Fairmont. *Vista a Copacabana y al Pão de Açúcar*, con música en vivo.','spirit',[['web','Menú',SPIRIT],['mapa','Mapa','https://maps.app.goo.gl/Pw6LX3DPfBGBK6729?g_st=ic']]],
       ['isabel','Isabel Lounge','Rooftop del Hilton, para *vistas y caipiriñas*.','rooftop',[['web','Menú','https://isabellounge.com.br/menu/es/menu-noche/'],['mapa','Mapa',mapa('Isabel Lounge Hilton Copacabana Rio')]]]]},
   {i:'casa',h:'Después',t:'Descanso'}]},

 {n:2, d:'Sábado 22', corto:'Sáb', num:22, foto:'arpoador', titulo:'Copacabana, Ipanema y atardecer en Arpoador',
  lead:'Compras de playa, vóley en la arena, *el sol cayendo detrás de Dois Irmãos* y discoteca.',
  mini:'Compras, playa, vóley y discoteca',
  plan:[
   {i:'cafe',h:'09:00',t:'Desayuno cerca del Forte de Copacabana',r:["Café 18 do Forte", "Musa Rio"],x:'El Café do Forte publica apertura a las 10:00',l:[['Menú','https://ugc.production.linktr.ee/6827e5ac-cd68-4cfa-a7a1-34324722e448_Cafe-18-do-Forte---Espanhol---Menu-Dez-2026---Linktree.pdf']]},
   {i:'bolsa',h:'10:00',t:'Bikinis y ropa de playa en Santa Clara 33',x:'5–15 min en auto',l:[['Mapa',mapa('Santa Clara 33, Copacabana, Rio de Janeiro')]]},
   {i:'bolsa',h:'11:30',t:'Havaianas Concept en Ipanema',x:'15–30 min en auto',l:[['Mapa',mapa("Havaianas Concept, Rua Garcia d'Avila 124, Ipanema, Rio de Janeiro")]]},
   {i:'casa',h:'Mediodía',t:'Al Airbnb a ponerse ropa de playa'},
   {h:'Tarde',t:'Playa y vóley en Copacabana',fotos:['playa1','voley1','playa2','voley2','playa3','voley3','playa4'],x:'Cuatro kilómetros de arena en el mismo barrio del Airbnb. *Red de vóley, agua de coco y mar*.',precio:'Gratis',l:[['mapa','Mapa',mapa('Copacabana Beach, Rio de Janeiro')],['video','TikTok','https://www.tiktok.com/@camoreirass/video/7493542677573569798']]},
   {i:'cena',h:'Tarde',t:'Almuerzo',r:['Boa Praça','Carretão']},
   {i:'auto',h:'Tarde',t:'Traslado a Ipanema',x:'15–30 min en auto, o caminando por la orla'},
   {h:'Atardecer',t:'Atardecer en la Pedra do Arpoador',fotos:['arp1','arp2','arpoador','arp3'],x:'La roca entre Copacabana e Ipanema *donde todo Río va a despedir el sol*, con el Morro Dois Irmãos de fondo.',precio:'Gratis',l:[['mapa','Mapa',mapa('Pedra do Arpoador, Rio de Janeiro')],['video','TikTok','https://www.tiktok.com/@lutitravel/video/7409026677843430662']]},
   {i:'cena',h:'Noche',t:'Cambio de ropa y cena en Copacabana',r:['Carretão','Fagulha Copa','Spirit Copa Bar']},
   {h:'Noche',t:'Discoteca brasileña',fotos:['caipirinha'],x:'La propuesta es *Vitrinni Lounge*.',precio:'Entrada por confirmar',falta:'Programación de esa noche',l:[['mapa','Mapa',mapa('Vitrinni Lounge Rio de Janeiro')],['video','TikTok','https://www.tiktok.com/@pammporai/video/7315029774630423813']]}]},

 {n:3, d:'Domingo 23', corto:'Dom', num:23, foto:'angra', titulo:'Angra dos Reis e Ilha Grande',
  lead:'Un día entero en barco por *agua verde esmeralda*, con paradas para lanzarse a nadar.',
  mini:'Barco, islas y almuerzo buffet',
  plan:[
   {i:'auto',h:'Mañana',t:'Recogida y viaje a Angra',x:'Unas 2 h 30 min. *Hora y punto por confirmar*',l:[['Ruta',ruta(COPA,'Angra dos Reis, RJ, Brasil')]]},
   {h:'Día completo',t:'Tour en barco por Angra e Ilha Grande',fotos:['angrabarco','angraplaya','angraaire','feiticeira','tortuga','aventureiro'],x:'Islas cubiertas de selva, agua verde esmeralda y *paradas para lanzarse a nadar en Ilha Grande*. Unas 12 horas en total.',brl:250,por:'por persona',incluye:['Transporte ida y vuelta','Almuerzo buffet','Recorrido en barco'],falta:'Tasas, bebidas y ruta exacta',
    l:[['reserva','Ver tour','https://marktour.com.br/angra-dos-reis-ilha-grande'],['chat','WhatsApp',TOURS],['mapa','Mapa',mapa('Angra dos Reis, RJ, Brasil')],['video','TikTok','https://www.tiktok.com/@topilhagrande/video/7299584862376316165'],['video','TikTok 2','https://www.tiktok.com/@viajabrito/video/7263497823071522054']]},
   {i:'auto',h:'Tarde',t:'Regreso a Río',x:'Unas 2 h 30 min'},
   {i:'casa',h:'Noche',t:'Noche libre para descansar',x:'Cena cerca del Airbnb',r:["Carretão", "Fagulha Copa"]}]},

 {n:4, d:'Lunes 24', corto:'Lun', num:24, foto:'selaron', titulo:'Centro de Río, AquaRio y samba en la calle',
  lead:'La escalera de colores, una biblioteca de película, el acuario, un mirador al atardecer y *la samba de los lunes*.',
  mini:'Selarón, acuario, atardecer y samba',
  plan:[
   {h:'03:00',t:'Paddleboard al amanecer',apunta:'sup',fotos:['sup1','sup2','sup3'],x:'*Ver salir el sol de pie sobre el mar*, para quien tenga energía. El domingo se vuelve tarde y el lunes es largo.',brl:180,por:'por persona · SUPCOPA',l:[['video','TikTok','https://www.tiktok.com/@mariqguimaraes/video/7259876526886276357'],['video','TikTok 2','https://www.tiktok.com/@juumamute/video/7316947300062956805']]},
   {i:'cafe',h:'07:30',t:'Ducha y desayuno'},
   {i:'auto',clave:1,h:'08:30',t:'Salida hacia el centro',x:'20–40 min en auto, *09:00 como máximo*',l:[['Ruta',ruta(COPA,'Escadaria Selarón, Rio de Janeiro')]]},
   {h:'09:00',t:'Selarón, Lapa, Catedral y Real Gabinete',fotos:['sel1','sel2','sel3','lapa1','cate1','cate2','gab1','gab2'],x:'Todo se enlaza a pie, con 10–20 min entre paradas. *Llegamos temprano a la escalera* para fotos con menos gente.',precio:'Selarón es gratis',l:[['ruta','Ruta a pie',ruta('Escadaria Selarón, Rio','Arcos da Lapa, Rio','Catedral Metropolitana de São Sebastião, Rio','Real Gabinete Português de Leitura, Rio').replace('driving','walking')],['video','TikTok Selarón','https://www.tiktok.com/@fabiviajes/video/7447682844014546181'],['video','TikTok Gabinete','https://www.tiktok.com/@viajabrito/video/7219677342837378309']]},
   {i:'cena',h:'Mediodía',t:'Almuerzo en el centro',r:["Confeitaria Colombo", "Bar do Mineiro"]},
   {i:'auto',h:'Tarde',t:'Traslado a AquaRio',x:'10–20 min en auto'},
   {h:'Tarde',t:'AquaRio',fotos:['aquario','aquario2'],x:'El acuario de Río, con su *túnel de cristal bajo el agua*.',brl:170,por:'por persona',falta:'Tarifa vigente y última entrada',l:[['mapa','Mapa',mapa('AquaRio, Rio de Janeiro')],['video','TikTok','https://www.tiktok.com/@aquariomarinhodorio/video/7512829391282490655']]},
   {i:'auto',h:'Tarde',t:'Traslado al atardecer',x:'A Dona Marta son 30–55 min en auto',l:[['Ruta a Dona Marta',ruta('AquaRio, Rio de Janeiro','Mirante Dona Marta, Rio de Janeiro')],['Ruta al Pão de Açúcar',ruta('AquaRio, Rio de Janeiro','Bondinho Pão de Açúcar, Rio de Janeiro')]]},
   {op:'dm',h:'Atardecer',t:'Atardecer: depende del DJ',x:'Esto no se vota. *Si ese lunes hay DJ* en el Pão de Açúcar, vamos allá. *Si no hay*, terminamos en el Mirante Dona Marta.',
    o:[['P','Pão de Açúcar con DJ Sunset','Teleférico, *música en vivo y el sol cayendo sobre la bahía*. El parque publica las fechas del DJ cada mes.',['dj1','dj2','morro1','bondinho2'],[['reserva','Entradas',BONDINHO],['mapa','Mapa',mapa('Bondinho Pão de Açúcar, Rio de Janeiro')],['video','TikTok','https://www.tiktok.com/@juanotours/video/7396306320636284165']],205,'teleférico por persona','Si hay DJ'],
       ['M','Mirante Dona Marta','El Cristo a un lado, el Pão de Açúcar al frente y *toda la ciudad encendiéndose*.',['dmarta1','dmarta2','dona1','donacristo'],[['mapa','Mapa',mapa('Mirante Dona Marta, Rio de Janeiro')],['video','TikTok','https://www.tiktok.com/@eleutha/video/7407723787023650081']],0,'Gratis','Si no hay DJ']]},
   {i:'cena',h:'Noche',t:'Rodizio temprano en Fagulha Copa',r:['Fagulha Copa','Carretão','Empório do Galeto']},
   {i:'auto',h:'20:30',t:'Uber a Pedra do Sal',x:'25–45 min'},
   {h:'21:00',t:'Samba en Pedra do Sal',fotos:['sal1','pedrasal','pedrasal2'],x:'Samba en vivo en la calle, *en el lugar donde nació*. *Conviene llegar antes de que se llene*.',precio:'Consumo propio',falta:'Programación de esa noche',l:[['mapa','Mapa',mapa('Pedra do Sal, Rio de Janeiro')],['video','TikTok','https://www.tiktok.com/@bogotacomidas/video/7324097547578936581']]}]},

 {n:5, d:'Martes 25', corto:'Mar', num:25, foto:'arraial', titulo:'Arraial do Cabo, el Caribe brasileño',
  lead:'Arena blanca, *agua turquesa y un barco con tobogán*.',
  mini:'Barco, playas y tobogán',
  plan:[
   {i:'cafe',h:'Temprano',t:'Desayuno en el Airbnb'},
   {i:'auto',clave:1,h:'06:30',t:'Recogida y viaje a Arraial',x:'Unas 3 h por sentido. Hora por confirmar'},
   {h:'Día completo',t:'Paseo en barco por Arraial do Cabo',fotos:['arr1','arr2','arr3','arr4','arraial3'],x:'Paradas en la Ilha do Farol, las Prainhas do Pontal do Atalaia y las ensenadas do Guriri y do Forno, para nadar y *tirarse del tobogán*.',brl:250,por:'por persona',nota:'Hay otra cotización de R$ 70 (US$ 12,63) que parece cubrir solo el barco, sin transporte desde Río.',falta:'Regreso y qué incluye cada cotización',
    l:[['chat','WhatsApp',TOURS],['web','Operador','https://www.instagram.com/rogerstour/'],['mapa','Mapa',mapa('Pontal do Atalaia, Arraial do Cabo')],['video','TikTok','https://www.tiktok.com/@isareda_/video/7595022846452059412']]},
   {i:'casa',h:'Tarde o noche',t:'Regreso a Río',x:'Estimado a las 16:00, aunque muchos tours duran 13–14 h'},
   {i:'cena',h:'Noche',t:'Cena',x:'Según la hora de regreso',r:['Carretão','Fagulha Copa']},
   {i:'musica',h:'Noche',t:'Casa Savana, opcional',x:'Solo si alcanza el horario',l:[['Agenda','https://agenda.rio.br/local/casa-savana']]}]},

 {n:6, d:'Miércoles 26', corto:'Mié', num:26, foto:'cristo', titulo:'Cristo Redentor y fiesta en yate',
  lead:'Por la mañana, *una de las siete maravillas*. Al atardecer, *DJs y caipiriña en la bahía*.',
  mini:'Tren, Jardín Botánico y yate',
  plan:[
   {i:'cafe',h:'06:30',t:'Desayuno en el Airbnb'},
   {i:'auto',clave:1,h:'07:15',t:'Salida al tren del Corcovado',x:'25–45 min en auto',l:[['Mapa',mapa('Estación del Tren Corcovado Cosme Velho')]]},
   {h:'08:00',t:'Cristo Redentor',fotos:['cri1','cri2','cristo2'],x:'Subimos en tren desde Cosme Velho, entre la selva de Tijuca, hasta *los brazos abiertos más famosos del mundo*. Bajamos cerca de las 10:15.',brl:134,por:'por adulto, en tren',falta:'Comprar con anticipación y elegir hora de subida',l:[['reserva','Entradas','https://www.tremdocorcovado.rio/es/institucional/informacoes-uteis'],['video','TikTok','https://www.tiktok.com/@tepartislaboca/video/7283623943829736709']]},
   {i:'auto',h:'10:15',t:'Traslado al Jardín Botánico',x:'20–35 min en auto'},
   {h:'11:00',t:'Jardín Botánico',fotos:['jar1','jar2','jardim2','jardim3'],x:'El corredor de *palmeras imperiales y los nenúfares gigantes*.',brl:80,por:'visitante extranjero',falta:'Horario y tarifa de mayo',l:[['reserva','Entradas','https://www.gov.br/jbrj/pt-br/assuntos/visitacao/ingressos'],['mapa','Mapa',mapa('Jardim Botânico do Rio de Janeiro')],['video','TikTok','https://www.tiktok.com/@odiegoprata/video/7468340429289704710']]},
   {i:'cena',h:'Mediodía',t:'Almuerzo ligero',r:["Musa Rio", "Boa Praça"]},
   {op:'marina',vota:1,h:'Tarde',t:'¿Cómo llegamos al yate?',x:'Elige la que prefieras.',
    o:[['volver','Volver a cambiarnos','Pasamos por el Airbnb y salimos hacia la Marina. *Más cómodo, con más traslado*.'],['directo','Seguir directo','*Llevamos el outfit en una bolsa*. Falta confirmar dónde cambiarse.']]},
   {i:'auto',h:'Tarde',clave:1,t:'Hacia Marina da Glória',x:'20–40 min desde Copacabana. *Llegar antes de las 15:30*',l:[['Ruta',ruta(COPA,'Marina da Glória, Rio de Janeiro')]]},
   {h:'15:30',t:'Yacht Sunset Party',fotos:['yate1','yate2','yate3','yate4'],x:'Fiesta latina a bordo hasta las 21:00, con *tres DJs y caipiriña de cortesía*.',doble:[['Mujeres',150],['Hombres',180]],nota:'Fotos de referencia.',falta:'Fecha, embarque y precio 2027',l:[['video','TikTok de la fiesta','https://vt.tiktok.com/ZSsSqYFFC/'],['mapa','Mapa',mapa('Marina da Glória, Rio de Janeiro')]]},
   {i:'casa',h:'21:00',t:'A descansar',x:'*El jueves salimos a las 03:00*'}]},

 {n:7, d:'Jueves 27', corto:'Jue', num:27, foto:'doisirmaos', titulo:'Amanecer en Dois Irmãos, helicóptero y Rocinha',
  lead:'*Vemos salir el sol desde la cima*, sobrevolamos la ciudad y conocemos Rocinha con guías locales.',
  mini:'Trekking, vuelo y tour con guía',
  plan:[
   {i:'auto',clave:1,h:'03:00',t:'Salida hacia Vidigal',x:'20–40 min en auto'},
   {h:'Amanecer',t:'Morro Dois Irmãos',fotos:['dois1','dois2','dois3','dois4'],x:'Mototaxi por Vidigal y cerca de una hora de caminata, de nivel medio. Arriba: *Ipanema, Leblon y la laguna a tus pies*.',brl:150,por:'por persona · precio de 2025',incluye:['Guía','Fotos de cortesía'],falta:'Precio 2027 y punto de encuentro',l:[['chat','WhatsApp','https://wa.me/5521991163438'],['web','Operador','https://www.instagram.com/rioup.tours/'],['mapa','Mapa',mapa('Estrada do Vidigal 553, Rio de Janeiro')],['video','TikTok','https://www.tiktok.com/@ton_tavares/video/7350842116777463045']]},
   {i:'cafe',h:'07:30',t:'Regreso, desayuno y cambio de ropa'},
   {h:'09:00',t:'Vuelo en helicóptero',fotos:['heli1','heli2','heli3','heli4'],x:'*Unos 20 minutos* sobre Barra, São Conrado, Leblon, Ipanema, el Cristo y la selva de Tijuca. Con traslado y embarque, hasta las 11:00.',brl:850,por:'por persona',apunta:'heli',min:4,falta:'Reconfirmar precio y helipuerto',l:[['web','Operador','https://www.instagram.com/rio.air.tour/'],['video','TikTok','https://www.tiktok.com/@foodbookec/video/7480323098303024389']]},
   {i:'cena',h:'11:30',t:'Algo de comer y traslado a Rocinha',r:["Musa Rio"],x:'20–45 min según el helipuerto'},
   {h:'12:30',t:'Rocinha con guía local',fotos:['roc1','roc2','rocinha','rocinha2'],x:'Unas tres horas de arte, comida, historias y vistas, *contadas por gente que vive ahí*.',brl:170,por:'por persona',extra:['Video con dron',150],falta:'Si tour y dron se cobran por persona',l:[['chat','WhatsApp',TOURS],['mapa','Mapa',mapa('Rocinha, Rio de Janeiro')],['video','TikTok','https://www.tiktok.com/@cokeurban/video/7543611037568748822']]},
   {i:'cena',h:'Atardecer',t:'Rooftop y algo de comer',r:['Isabel Lounge','Spirit Copa Bar','Musa Rio']},
   {dj:'*Si el DJ toca el jueves*, después de Rocinha vamos al Pão de Açúcar. Son 35–65 min de traslado.'},
   {i:'musica',h:'Noche',t:'Salida nocturna, si queda energía'}]},

 {n:8, d:'Viernes 28', corto:'Vie', num:28, foto:'gavea', titulo:'El último día lo eligen ustedes',
  lead:'Cuatro formas de despedirnos de Río antes del vuelo. *Solo cabe una*.',
  mini:'Cuatro opciones y vuelo a casa',
  plan:[
   {i:'auto',h:'Mañana',t:'Salida según la opción',x:'Pedra da Gávea 30–55 min, Barra 35–65 min, Praia Vermelha 20–40 min'},
   {op:'vie',vota:1,h:'Durante el día',t:'Elige tu plan favorito',x:'Compara las cuatro y marca una.',
    o:[['A','Pedra da Gávea y Barra','La ruta tradicional hasta la cima: *difícil, unas 5 h y con tramos expuestos a la altura*. Si queda energía, playa y jet ski en Barra.',['gav1','gav2','gav3'],[['web','Ruta','https://parquenacionaldatijuca.rio/locais/pedra-da-gavea/'],['mapa','Mapa',mapa('Estrada Sorimã 932, Barra da Tijuca, Rio de Janeiro')],['video','TikTok','https://www.tiktok.com/@fotografoinrio/video/7249726602601303301']],150,'guía por persona · precio de 2025'],
       ['B','Garganta do Céu y Barra','Otra ruta, de unas 5 h y 4,2 km: *moderada, con rocas y un mirador al mar*. Después, Barra si alcanza el tiempo.',['garg1','garg2'],[['web','Ruta','https://pedradagavea.tur.br/trip/trilha-da-garganta-do-ceu/']],0,'Guía por cotizar'],
       ['C','Jet ski y playa en Barra','La más relajada: *30 minutos de jet ski* y el resto del día en Praia do Pepê.','jetski',[['chat','WhatsApp','https://wa.me/5521995678481'],['mapa','Mapa',mapa('Praia do Pepê, Barra da Tijuca, Rio')],['video','TikTok','https://www.tiktok.com/@riopara2_/video/7304078581058080005']],400,'por moto, para dos personas'],
       ['D','Praia Vermelha y Pão de Açúcar','Playa, almuerzo en Urca, *teleférico y DJ al atardecer* si el evento se confirma.',['verm1','verm2','bondinho'],[['reserva','Entradas',BONDINHO],['mapa','Mapa',mapa('Praia Vermelha Urca Rio de Janeiro')],['video','TikTok','https://www.tiktok.com/@juanotours/video/7396306320636284165']],205,'teleférico por persona']]},
   {i:'casa',h:'Tarde',t:'Maletas en el Airbnb'},
   {i:'auto',clave:1,h:'22:00',t:'Salida al aeropuerto',x:'35–70 min a Galeão, *o más con tráfico*'},
   {i:'avion',clave:1,h:'01:00',t:'Vuelo de regreso',x:'Sábado 29'}]}
];

// tipo: plan (se suma), opc (opcional) o un texto cuando no hay precio fijo.
const COSTOS = [
 {dia:1, t:'Cena en rooftop', tipo:'Consumo propio'},
 {dia:2, t:'Playa en Copacabana', tipo:'Gratis'},
 {dia:2, t:'Atardecer en Arpoador', tipo:'Gratis'},
 {dia:2, t:'Discoteca', tipo:'Por confirmar'},
 {dia:3, id:'angra', t:'Angra dos Reis e Ilha Grande', d:'Con transporte y buffet', brl:250, tipo:'plan'},
 {dia:4, id:'sup', t:'Paddleboard al amanecer', brl:180, tipo:'opc'},
 {dia:4, t:'Centro de Río y Selarón', tipo:'Gratis'},
 {dia:4, id:'aqua', t:'AquaRio', brl:170, tipo:'plan'},
 {dia:4, t:'Mirante Dona Marta', tipo:'Gratis'},
 {dia:4, t:'Samba en Pedra do Sal', tipo:'Consumo propio'},
 {dia:5, id:'arraial', t:'Arraial do Cabo', brl:250, tipo:'plan'},
 {dia:6, id:'cristo', t:'Tren al Cristo Redentor', brl:134, tipo:'plan'},
 {dia:6, id:'jardin', t:'Jardín Botánico', brl:80, tipo:'plan'},
 {dia:6, id:'yate', t:'Yacht Sunset Party', brl:150, brl2:180, tipo:'plan'},
 {dia:7, id:'dois', t:'Amanecer en Dois Irmãos', d:'Precio de 2025', brl:150, tipo:'plan'},
 {dia:7, id:'heli', t:'Helicóptero', brl:850, tipo:'opc', d:'Mínimo 4 personas para este precio'},
 {dia:7, id:'rocinha', t:'Rocinha con guía', brl:170, tipo:'plan'},
 {dia:7, id:'dron', t:'Video con dron en Rocinha', brl:150, tipo:'opc'},
 {dia:8, id:'gavea', t:'Opción 1: guía a Pedra da Gávea', d:'Precio de 2025', brl:150, tipo:'opc'},
 {dia:8, t:'Opción 2: guía a Garganta do Céu', tipo:'Por cotizar'},
 {dia:8, id:'jet', t:'Opción 3: jet ski, 30 min', d:'Mitad de una moto para dos', brl:200, tipo:'opc'},
 {dia:8, id:'pao', t:'Opción 4: teleférico Pão de Açúcar', d:'También sirve si el DJ toca otro día', brl:205, tipo:'opc'}
];

// Secciones: título, nota, tarjetas. Cada tarjeta: nombre, foto, dato, precio en reales (0 si no hay), link.
const GUIA = [
 ['Comer','Fotos de ambiente, no de cada local.',[
  ['Carretão','picanha','Rodizio de carnes · Copacabana e Ipanema',179,mapa('Carretão Copacabana Rio')],
  ['Fagulha Copa','pizza','Grill y pizza, buffet · Copacabana',54,mapa('Fagulha Copa Rio')],
  ['Empório do Galeto','botafogo','Rodizio de pizza · Botafogo',64,mapa('Empório do Galeto Botafogo Rio')],
  ['Boa Praça','ipanema','Restaurante y bar · Ipanema',0,mapa('Boa Praça Ipanema Rio')],
  ['Musa Rio','paoqueijo','Café y brunch · Ipanema y São Conrado',0,'https://musario.com.br/'],
  ['Terra Brasilis','verm2','Junto a Praia Vermelha · Urca',0,mapa('Terra Brasilis Urca Rio')],
  ['Faenza Gourmet','forte','Buffet, local por confirmar',128,'https://www.instagram.com/faenza.gourmet/'],
  ['Café 18 do Forte','forte','Desayuno con vista al mar · Forte de Copacabana',0,mapa('Café 18 do Forte, Forte de Copacabana, Rio')],
  ['Confeitaria Colombo','paoqueijo','Café histórico, de 1894 · Centro',0,mapa('Confeitaria Colombo, Rua Gonçalves Dias 32, Rio de Janeiro')],
  ['Bar do Mineiro','picanha','Comida mineira · Santa Teresa, cerca de Selarón',0,mapa('Bar do Mineiro, Santa Teresa, Rio de Janeiro')]]],
 ['Brindar con vista','',[
  ['Spirit Copa Bar','spirit','Música en vivo · Fairmont Copacabana',0,SPIRIT],
  ['Isabel Lounge','rooftop','Rooftop · Hilton Copacabana',0,'https://isabellounge.com.br/english/'],
  ['Clássico Beach Club','urca','Arriba, en Morro da Urca',0,mapa('Clássico Beach Club Morro da Urca')],
  ['Brewteco','botafogo','Bar y rooftop · Botafogo',0,mapa('Brewteco Botafogo Rio')]]],
 ['Samba y fiesta','',[
  ['Alalaô Kiosk','arp3','Música en la playa · Ipanema, posible samba el jueves',0,'https://www.orlario.com.br/quiosque/alalao/'],
  ['Casa Savana','pedrasal2','Rodas de samba · Centro',0,'https://agenda.rio.br/local/casa-savana'],
  ['Sunset DJ Tommax','dj2','Morro da Urca · gratis si hay evento, teleférico aparte',0,BONDINHO],
  ['Vitrinni Lounge','caipirinha','Discoteca',0,mapa('Vitrinni Lounge Rio de Janeiro')],
  ['Mirante do Pedrão','donamarta2','Samba de fin de semana, por confirmar',0,mapa('Mirante do Pedrão Rio')]]],
 ['Si sobra tiempo','',[
  ['Parque Lage','lage','Palacete con vista al Cristo · cerca del Jardín Botánico',0,mapa('Parque Lage, Rio de Janeiro')],
  ['Praia da Joatinga','joatinga2','Playa pequeña; revisar la marea antes de ir',0,mapa('Praia da Joatinga Rio')],
  ['Roxy Dinner Show','copacabana','Show con bebida · Copacabana. Con cena, desde US$ 115,10',396,'https://roxyoficial.com.br/pt-BR/roxy'],
  ['Pedra do Telégrafo','barra','La foto “colgando” sobre el mar · Barra de Guaratiba',220,mapa('Pedra do Telégrafo Rio')]]],
 ['Compras','',[
  ['Havaianas Concept','hav1','Sandalias · Ipanema',0,mapa('Havaianas Concept Ipanema Rio')],
  ['Santa Clara 33','copacabana','Bikinis y ropa de playa · Copacabana',0,'https://santaclara33.com.br/lojas/'],
  ['Shopping RioSul','riosul','Moda y restaurantes · Botafogo',0,mapa('Shopping RioSul')],
  ['Shopping Leblon','leblon','Moda y belleza · Leblon',0,'https://shoppingleblon.com.br/stores/'],
  ['Uruguaiana','lapa','Recuerdos y ropa económica · Centro',0,mapa('Mercado Uruguaiana Rio')]]]
];
const PRACTICO = [
 ['auto','Uber desde Galeão','Sube al piso de salidas y sigue el punto de la app.','Ver video','https://vt.tiktok.com/ZSsSgWHaB/'],
 ['auto','Uber desde Santos Dumont','Uber Lounge o isla central de salidas.','Ver punto','https://www.uber.com/global/en/r/airports/sdu/pickup/'],
 ['costos','Pagar con Pix','Takenos se descarga desde Ecuador y paga con QR. Pruébala antes de viajar.','Cómo pagar','https://help.takenos.com/en/articles/10175681-como-pago-en-brasil-con-pix'],
 ['cena','iFood','Para pedir comida al Airbnb. Verifica teléfono y medio de pago.','','']
];

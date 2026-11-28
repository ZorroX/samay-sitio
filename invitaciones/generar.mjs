// Genera las tres demos (boda.html, xv.html, infantil.html) desde sus datos. Correr: node invitaciones/generar.mjs
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const AQUI = path.dirname(fileURLToPath(import.meta.url));

const pagina = (o) => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${o.titulo}</title>
<meta name="description" content="Demo de invitación y sitio del invitado de Samay Eventos.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${o.fuentes}&family=Montserrat:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="app.css">
</head>
<body data-tema="${o.tema}">
<a class="demo" href="../index.html">Demo Samay</a>
${o.intro}
<div class="app">
	<main>
		<div class="pestana activa" id="invitacion"></div>
		<div class="pestana" id="muro"></div>
		<div class="pestana" id="musica"></div>
	</main>
</div>
<nav class="pestanas" role="tablist" aria-label="Secciones">
	<button type="button" role="tab" data-va="invitacion" aria-selected="true"><span aria-hidden="true">✉</span>Invitación</button>
	<button type="button" role="tab" data-va="muro" aria-selected="false"><span aria-hidden="true">▦</span>Muro</button>
	<button type="button" role="tab" data-va="musica" aria-selected="false"><span aria-hidden="true">♫</span>Música</button>
</nav>
<script>window.EVENTO = ${JSON.stringify(o.evento, null, 1)};</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="app.js"></script>
</body>
</html>
`;

const boda = {
	titulo: 'Ana y Luis · Invitación de boda · Demo Samay', tema: 'boda', fuentes: 'Cormorant+Garamond:wght@500;600',
	intro: `<div class="intro" id="intro"><div style="display:grid;justify-items:center"><div class="sobre"><div class="sobre__cuerpo"></div><div class="sobre__carta">Ana &amp; Luis</div><div class="sobre__frente"></div><div class="sobre__solapa"></div><div class="sello"><span class="mono" aria-hidden="true"></span></div></div><button class="boton intro__boton" id="abrir" type="button">Abrir la invitación</button></div></div>`,
	evento: {
		id: 'boda-ana-luis', intro: 'sobre', que: 'Nuestra boda', nombres: 'Ana & Luis', para: 'Familia Pérez', pases: 4, mesa: 7,
		fecha: '2027-02-20T18:30:00-06:00', foto: '../img/mesa-jardin.webp', fotoAlt: 'Mesa al aire libre con velas y flores',
		itinerario: [['18:30', 'Ceremonia en el jardín'], ['19:30', 'Cóctel con botanas yucatecas'], ['21:00', 'Cena'], ['22:00', 'Vals y baile'], ['00:30', 'Snack bar de madrugada']],
		lugar: 'Hacienda (ejemplo), a las afueras de Mérida, Yucatán', vestimenta: 'Formal de verano: telas ligeras, se esperan unos 28 °C en la noche.',
		regalos: 'Tenemos mesa de regalos y también lluvia de sobres el día de la boda.', confirmarAntes: '20 de enero de 2027',
		moderan: 'Ana y Luis', muroTotal: 312, retos: ['Foto con alguien que no conocías', 'El mejor paso de baile', 'Brindis con los novios', 'La mesa más alegre'],
		posts: [
			{autor: 'Tía Mari', hace: 'hace 3 min', foto: '../img/velas.webp', likes: 24, texto: '¡Qué bonita quedó la mesa!', comentarios: [['Primo Beto', 'Te ves guapísima, tía']], color: '#fedfbf'},
			{autor: 'Carla R.', hace: 'hace 12 min', foto: '../img/anillos.webp', likes: 41, texto: 'El momento de los anillos', reto: 'Brindis con los novios', comentarios: [], color: '#febe99'},
			{autor: 'Familia Canul', hace: 'hace 20 min', foto: '../img/cochinita.webp', likes: 17, texto: 'La cochinita, una delicia', comentarios: [['Ana', '¡Gracias por venir!']], color: '#d9eeec'},
		],
		canciones: [['Bésame mucho', 'Trío Los Panchos', 12], ['La Bikina', 'Luis Miguel', 9], ['Payaso de rodeo', 'Caballo Dorado', 7], ['Vivir mi vida', 'Marc Anthony', 5]],
	},
};
const xv = {
	titulo: 'Valeria · Mis XV años · Demo Samay', tema: 'xv', fuentes: 'Jost:wght@300;400;500&family=Caveat:wght@500',
	intro: `<div class="intro" id="intro"><div style="display:grid;justify-items:center;gap:26px"><div class="intro__pila"></div><div class="intro__texto"><p style="font:500 40px/1 var(--mano);color:var(--acento);margin:0">Valeria</p><p>Mis XV años</p></div></div><button class="boton boton--borde" id="saltar" type="button" style="position:absolute;bottom:28px">Saltar</button></div>`,
	evento: {
		id: 'xv-valeria', intro: 'polaroid', fotosIntro: ['../img/salon.webp', '../img/pastel.webp', '../img/velas.webp', '../img/ramo.webp'],
		que: 'Mis XV años', nombres: 'Valeria', para: 'Familia Pérez', pases: 4, mesa: 12, fecha: '2027-03-13T20:00:00-06:00',
		foto: '../img/salon.webp', fotoAlt: 'Salón con mesas redondas y sillas doradas', burbujas: true,
		itinerario: [['18:00', 'Misa de acción de gracias'], ['20:00', 'Recepción'], ['21:30', 'Vals con chambelanes'], ['22:00', 'Cena'], ['23:00', 'Baile y snack bar de marquesitas']],
		lugar: 'Salón (ejemplo), norte de Mérida, Yucatán', vestimenta: 'Formal. El rosa es solo para la quinceañera.',
		regalos: 'Lluvia de sobres el día de la fiesta.', confirmarAntes: '13 de febrero de 2027',
		moderan: 'Valeria y su mamá', muroTotal: 208, retos: ['Foto con la quinceañera', 'Tu mejor pose en la pista', 'Selfie con tu mesa', 'El chambelán más elegante'],
		posts: [
			{autor: 'Sofi', hace: 'hace 2 min', foto: '../img/pastel.webp', likes: 56, texto: '¡El pastel!', comentarios: [['Valeria', '¡Ahhh me encanta!']], color: '#febe99'},
			{autor: 'Tío Jorge', hace: 'hace 15 min', foto: '../img/velas.webp', likes: 22, texto: 'Lista la mesa de los padrinos', comentarios: [], color: '#fedfbf'},
			{autor: 'Andrea M.', hace: 'hace 25 min', foto: '../img/papel-picado.webp', likes: 31, reto: 'Tu mejor pose en la pista', comentarios: [['Sofi', 'Jajaja qué buena']], color: '#d9eeec'},
		],
		canciones: [['Tusa', 'Karol G', 18], ['La Chona', 'Los Tucanes de Tijuana', 14], ['Tiempo de vals', 'Chayanne', 11], ['Despechá', 'Rosalía', 8]],
	},
};
const infantil = {
	titulo: 'Mateo cumple 5 · Demo Samay', tema: 'infantil', fuentes: 'Fredoka:wght@500;600',
	intro: `<div class="intro" id="intro"><div class="intro__texto"><h2>¡Mateo cumple 5!</h2><p>Te invitamos a su fiesta</p></div><button class="boton boton--borde" id="saltar" type="button" style="position:absolute;bottom:28px;z-index:3">Saltar</button></div>`,
	evento: {
		id: 'infantil-mateo', intro: 'globos', que: 'Mi fiesta de cumpleaños', nombres: 'Mateo cumple 5', para: 'Familia Pérez', pases: 3, mesa: 4,
		fecha: '2027-03-06T16:00:00-06:00', foto: '../img/pastel.webp', fotoAlt: 'Pastel con flores naranjas', burbujas: true,
		itinerario: [['16:00', 'Llegada, inflables y juegos'], ['17:00', 'Show infantil'], ['18:00', 'Pastel'], ['18:30', 'Piñata'], ['19:00', 'Snack bar: marquesitas y esquites']],
		lugar: 'Jardín (ejemplo), poniente de Mérida, Yucatán', vestimenta: 'Ropa cómoda: hay inflables. Trae gorra y bloqueador.',
		regalos: '', confirmarAntes: '27 de febrero de 2027',
		moderan: 'Los papás de Mateo', muroTotal: 96, retos: ['Foto en el inflable', 'Tu cara con el pastel', 'La piñata', 'Foto con Mateo'],
		posts: [
			{autor: 'Mamá de Leo', hace: 'hace 5 min', foto: '../img/pastel.webp', likes: 19, texto: '¡Qué rico pastel!', comentarios: [['Papá de Mateo', '¡Gracias por venir!']], color: '#ffe9a8'},
			{autor: 'Abuela Rosa', hace: 'hace 18 min', foto: '../img/papel-picado.webp', likes: 27, texto: 'Todo listo para la piñata', reto: 'La piñata', comentarios: [], color: '#febe99'},
			{autor: 'Tía Pau', hace: 'hace 30 min', foto: '../img/mesa.webp', likes: 12, comentarios: [], color: '#d9eeec'},
		],
		canciones: [['La vaca Lola', 'Canciones infantiles', 9], ['Baby Shark', 'Pinkfong', 8], ['Soy una taza', 'Cantajuego', 6], ['Las mañanitas', 'Tradicional', 4]],
	},
};
for (const [archivo, o] of [['boda.html', boda], ['xv.html', xv], ['infantil.html', infantil]]) fs.writeFileSync(path.join(AQUI, archivo), pagina(o));
console.log('3 demos generadas');

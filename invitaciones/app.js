// Invitación y sitio del invitado de Samay (demo). Todo se arma desde window.EVENTO, que define cada página.
// Nada se manda a ningún servidor: lo que el invitado hace (confirmar, subir una foto, comentar, votar) vive en su teléfono.
(() => {
	const E = window.EVENTO;
	const $ = (s, r = document) => r.querySelector(s);
	const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
	const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap;
	const guardar = (k, v) => { try { localStorage.setItem(`samay-${E.id}-${k}`, JSON.stringify(v)); } catch {} };
	const leer = (k, d) => { try { const v = localStorage.getItem(`samay-${E.id}-${k}`); return v ? JSON.parse(v) : d; } catch { return d; } };

	// a quién va dirigida: ?para=Familia%20Pérez&pases=4
	const q = new URLSearchParams(location.search);
	const para = q.get('para') || E.para;
	const pases = Math.max(1, Math.min(10, Number(q.get('pases')) || E.pases));
	const iniciales = (n) => n.replace(/^(familia|fam\.)\s+/i, '').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();

	// ── pestaña Invitación ──
	const fecha = new Date(E.fecha);
	const fechaTexto = fecha.toLocaleDateString('es-MX', {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Merida'});
	const horaTexto = fecha.toLocaleTimeString('es-MX', {hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'America/Merida'});
	$('#invitacion').innerHTML = `
		<header class="portada">
			${E.burbujas ? '<span class="burbuja" style="width:180px;height:180px;left:-60px;top:20px"></span><span class="burbuja" style="width:120px;height:120px;right:-30px;top:220px;background:var(--marca-claro)"></span>' : ''}
			<span class="mono" aria-hidden="true"></span>
			<p class="portada__que">${esc(E.que)}</p>
			<h1>${esc(E.nombres)}</h1>
			<p class="portada__fecha">${esc(fechaTexto)} · ${esc(horaTexto)} h</p>
			<img class="portada__foto" src="${esc(E.foto)}" alt="${esc(E.fotoAlt)}">
		</header>
		<div class="para"><b>${esc(para)}</b><span>Esta invitación es para ${pases} ${pases === 1 ? 'persona' : 'personas'}</span></div>
		<section class="bloque" aria-label="Cuenta regresiva"><h2>Faltan</h2><div class="cuenta" id="cuenta"></div></section>
		<section class="bloque"><h2>Itinerario</h2><ol class="itinerario">${E.itinerario.map(([h, t]) => `<li><time>${esc(h)}</time><span>${esc(t)}</span></li>`).join('')}</ol></section>
		<section class="bloque"><h2>Dónde</h2><p style="margin:0">${esc(E.lugar)}</p><p class="nota">${esc(E.vestimenta)}</p>
			<div class="fila"><a class="boton boton--borde" href="https://www.openstreetmap.org/search?query=M%C3%A9rida%20Yucat%C3%A1n" target="_blank" rel="noopener">Cómo llegar</a><a class="boton boton--borde" href="#" id="calendario">Agregar al calendario</a></div></section>
		${E.regalos ? `<section class="bloque"><h2>Regalos</h2><p style="margin:0">${esc(E.regalos)}</p></section>` : ''}
		<section class="bloque" id="confirmar"></section>`;

	const cuenta = $('#cuenta');
	const tic = () => {
		let s = Math.max(0, Math.floor((fecha - Date.now()) / 1000));
		const d = Math.floor(s / 86400); s -= d * 86400; const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60); s -= m * 60;
		cuenta.innerHTML = [[d, 'días'], [h, 'horas'], [m, 'min'], [s, 'seg']].map(([n, u]) => `<div><b>${String(n).padStart(2, '0')}</b><span>${u}</span></div>`).join('');
	};
	tic(); setInterval(tic, 1000);

	$('#calendario').addEventListener('click', (e) => {
		e.preventDefault();
		const f = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
		const fin = new Date(fecha.getTime() + 6 * 3600e3);
		const ics = `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nDTSTART:${f(fecha)}\nDTEND:${f(fin)}\nSUMMARY:${E.que}: ${E.nombres}\nLOCATION:${E.lugar}\nEND:VEVENT\nEND:VCALENDAR`;
		const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], {type: 'text/calendar'})); a.download = `${E.id}.ics`; a.click();
	});

	// confirmar asistencia → boleto con mesa y QR
	const qr = (texto) => {
		let h = 0; for (const c of texto) h = (h * 31 + c.charCodeAt(0)) >>> 0;
		const n = 17; let celdas = '';
		for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
			const ojo = (x < 5 && y < 5) || (x > 11 && y < 5) || (x < 5 && y > 11);
			h = (h * 1103515245 + 12345) >>> 0;
			const lleno = ojo ? (x % 4 === 0 || y % 4 === 0 || (x % 12 > 1 && x % 12 < 3 && y % 12 > 1 && y % 12 < 3) || ((x === 2 || x === 14) && (y === 2 || y === 14))) : h % 3 === 0;
			if (lleno) celdas += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
		}
		return `<svg viewBox="-1 -1 19 19" width="96" height="96" role="img" aria-label="Código QR de acceso"><rect x="-1" y="-1" width="19" height="19" fill="#fff"/><g fill="#4a2a1e">${celdas}</g></svg>`;
	};
	const confirmar = $('#confirmar');
	const pintarConfirmar = () => {
		const r = leer('rsvp', null);
		if (r && r.vienen > 0) {
			confirmar.innerHTML = `<h2>¡Te esperamos!</h2><div class="boleto"><div><b>${esc(para)}</b><span>${r.vienen} ${r.vienen === 1 ? 'pase' : 'pases'} confirmados</span><p class="nota" style="margin:8px 0 2px">Tu mesa</p><span class="mesa">${E.mesa}</span></div>${qr(para + E.id)}</div>
				<p class="nota">Muestra el código en la entrada. ${r.menu ? 'Avisamos al banquete: ' + esc(r.menu) + '.' : ''}</p><div class="fila"><button class="boton boton--borde" type="button" id="cambiar">Cambiar mi respuesta</button></div>`;
			$('#cambiar').addEventListener('click', () => { guardar('rsvp', null); pintarConfirmar(); });
		} else if (r && r.vienen === 0) {
			confirmar.innerHTML = `<h2>Gracias por avisar</h2><p style="margin:0">Te vamos a extrañar. Puedes ver el muro y la transmisión desde aquí.</p><div class="fila"><button class="boton boton--borde" type="button" id="cambiar">Cambiar mi respuesta</button></div>`;
			$('#cambiar').addEventListener('click', () => { guardar('rsvp', null); pintarConfirmar(); });
		} else {
			confirmar.innerHTML = `<h2>Confirma tu asistencia</h2><form id="rsvp">
				<label class="campo" for="vienen">¿Cuántos vienen?<select id="vienen">${Array.from({length: pases + 1}, (_, i) => `<option value="${i}" ${i === pases ? 'selected' : ''}>${i === 0 ? 'No podremos ir' : i + (i === 1 ? ' persona' : ' personas')}</option>`).join('')}</select></label>
				<label class="campo" for="menu">Alergias o menú especial<input id="menu" placeholder="Vegetariano, sin gluten…" maxlength="80"></label>
				<button class="boton" type="submit" style="width:100%">Confirmar</button></form><p class="nota">Confirmar antes del ${esc(E.confirmarAntes)}.</p>`;
			$('#rsvp').addEventListener('submit', (e) => {
				e.preventDefault();
				const vienen = Number($('#vienen').value);
				guardar('rsvp', {vienen, menu: $('#menu').value.trim()});
				pintarConfirmar();
				if (vienen > 0) confeti();
			});
		}
	};
	pintarConfirmar();

	const confeti = () => {
		if (quieto) return;
		const colores = ['#febe99', '#b84c2b', '#1f7a75', '#fedfbf', '#ffd166'];
		for (let i = 0; i < 70; i++) {
			const c = document.createElement('span'); c.className = 'confeti';
			c.style.left = Math.random() * 100 + 'vw'; c.style.background = colores[i % colores.length];
			document.body.appendChild(c);
			gsap.to(c, {y: innerHeight + 60, x: gsap.utils.random(-80, 80), rotate: gsap.utils.random(-540, 540), duration: gsap.utils.random(1.6, 3), ease: 'power1.in', delay: Math.random() * 0.4, onComplete: () => c.remove()});
		}
	};

	// ── pestaña Muro ──
	const posts = leer('posts', null) || E.posts.map((p, i) => ({...p, id: 'p' + i, megusta: false, comentarios: p.comentarios || []}));
	const muro = $('#muro');
	muro.innerHTML = `<div class="muro-cabeza"><h2>Muro del evento</h2><p>${E.muroTotal} fotos · solo lo ven los invitados · ${esc(E.moderan)} moderan</p>
		<div class="retos" id="retos">${E.retos.map((r, i) => `<button type="button" aria-pressed="${i === 0}">${esc(r)}</button>`).join('')}</div></div>
		<div class="subir"><span class="avatar" aria-hidden="true">${esc(iniciales(para))}</span><label for="foto"><b style="display:block;font-size:14px">Sube tu foto</b><span class="nota" style="margin:0">Desde tu teléfono, sin descargar nada</span></label><input type="file" id="foto" accept="image/*"><span class="boton" aria-hidden="true">＋</span></div>
		<div id="feed"></div>`;
	const feed = $('#feed');
	const pintarPost = (p) => `<article class="post" data-id="${p.id}">
		<div class="post__cabeza"><span class="avatar" aria-hidden="true" style="background:${p.color || 'var(--marca)'}">${esc(iniciales(p.autor))}</span><div><b>${esc(p.autor)}</b><small>${esc(p.hace)}${p.reto ? ' · ' + esc(p.reto) : ''}</small></div></div>
		<div class="post__foto"><img src="${esc(p.foto)}" alt="Foto de ${esc(p.autor)}" loading="lazy"><span class="post__corazon" aria-hidden="true">♥</span></div>
		<div class="post__acciones"><button class="me-gusta" type="button" aria-pressed="${p.megusta}" aria-label="Me gusta">${p.megusta ? '♥' : '♡'}</button><span>${p.likes + (p.megusta ? 1 : 0)} me gusta</span></div>
		${p.texto ? `<p class="post__texto"><b>${esc(p.autor)}</b> ${esc(p.texto)}</p>` : ''}
		<ul class="comentarios">${p.comentarios.map(([a, t]) => `<li><b>${esc(a)}</b> ${esc(t)}</li>`).join('')}</ul>
		<form class="comentar"><input aria-label="Escribe un comentario" placeholder="Escribe un comentario…" maxlength="140"><button type="submit">Enviar</button></form>
	</article>`;
	const pintarFeed = () => { feed.innerHTML = posts.map(pintarPost).join(''); };
	pintarFeed();
	const persistir = () => guardar('posts', posts.filter((p) => !p.local));
	const latido = (art) => { if (quieto) return; const c = $('.post__corazon', art); gsap.fromTo(c, {scale: 0.3, opacity: 0.95}, {scale: 1.2, opacity: 0, duration: 0.9, ease: 'power2.out'}); };
	const alternar = (art, forzar) => {
		const p = posts.find((x) => x.id === art.dataset.id); if (!p) return;
		p.megusta = forzar ?? !p.megusta; persistir();
		const b = $('.me-gusta', art); b.setAttribute('aria-pressed', p.megusta); b.textContent = p.megusta ? '♥' : '♡';
		b.nextElementSibling.textContent = `${p.likes + (p.megusta ? 1 : 0)} me gusta`;
		if (p.megusta && !quieto) gsap.fromTo(b, {scale: 1.5}, {scale: 1, duration: 0.4, ease: 'back.out(3)'});
	};
	feed.addEventListener('click', (e) => { const b = e.target.closest('.me-gusta'); if (b) alternar(b.closest('.post')); });
	feed.addEventListener('dblclick', (e) => { const f = e.target.closest('.post__foto'); if (f) { const a = f.closest('.post'); alternar(a, true); latido(a); } });
	let ultimoToque = 0;
	feed.addEventListener('touchend', (e) => { const f = e.target.closest('.post__foto'); if (!f) return; const t = Date.now(); if (t - ultimoToque < 320) { const a = f.closest('.post'); alternar(a, true); latido(a); } ultimoToque = t; });
	feed.addEventListener('submit', (e) => {
		e.preventDefault();
		const art = e.target.closest('.post'), input = $('input', e.target), t = input.value.trim(); if (!t) return;
		const p = posts.find((x) => x.id === art.dataset.id); p.comentarios.push([para, t]); persistir();
		const li = document.createElement('li'); li.innerHTML = `<b>${esc(para)}</b> ${esc(t)}`; $('.comentarios', art).appendChild(li); input.value = '';
		if (!quieto) gsap.from(li, {y: 10, opacity: 0, duration: 0.4});
	});
	$('#retos').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; $('#retos').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); });
	$('#foto').addEventListener('change', (e) => {
		const f = e.target.files && e.target.files[0]; if (!f) return;
		const reto = $('#retos [aria-pressed="true"]')?.textContent || '';
		const p = {id: 'l' + Date.now(), local: true, autor: para, hace: 'ahora', foto: URL.createObjectURL(f), likes: 0, megusta: false, comentarios: [], reto, color: 'var(--marca-claro)'};
		posts.unshift(p);
		feed.insertAdjacentHTML('afterbegin', pintarPost(p));
		if (!quieto) gsap.from(feed.firstElementChild, {y: -30, opacity: 0, scale: 0.96, duration: 0.6, ease: 'power3.out'});
		e.target.value = '';
	});

	// ── pestaña Música ──
	const canciones = leer('canciones', null) || E.canciones.map(([t, a, v]) => ({t, a, v, mio: false}));
	const musica = $('#musica');
	musica.innerHTML = `<section class="bloque"><h2>Pide tu canción</h2><p class="nota" style="margin:0 0 12px">El DJ ve esta lista en vivo. Vota por las que quieres oír.</p>
		<form id="pedir" class="fila" style="margin:0 0 8px"><input aria-label="Canción y artista" placeholder="Canción y artista" style="flex:1;border:1px solid var(--linea);border-radius:999px;padding:11px 14px;background:var(--fondo)" maxlength="60"><button class="boton" type="submit">Pedir</button></form>
		<ol class="canciones" id="lista"></ol></section>
		<section class="bloque"><h2>Transmisión en vivo</h2><p style="margin:0">El día del evento, aquí verá la ceremonia la familia que no pudo venir.</p></section>`;
	const lista = $('#lista');
	const pintarLista = () => {
		const antes = new Map([...lista.children].map((li) => [li.dataset.t, li.getBoundingClientRect().top]));
		canciones.sort((a, b) => (b.v + b.mio) - (a.v + a.mio));
		lista.innerHTML = canciones.map((c) => `<li data-t="${esc(c.t)}"><span>${esc(c.t)}<small>${esc(c.a)}</small></span><button class="votar" type="button" aria-pressed="${c.mio}">▲ ${c.v + (c.mio ? 1 : 0)}</button></li>`).join('');
		if (!quieto) [...lista.children].forEach((li) => { const a = antes.get(li.dataset.t); if (a !== undefined) { const d = a - li.getBoundingClientRect().top; if (d) gsap.from(li, {y: d, duration: 0.45, ease: 'power2.out'}); } });
	};
	pintarLista();
	lista.addEventListener('click', (e) => { const b = e.target.closest('.votar'); if (!b) return; const c = canciones.find((x) => x.t === b.closest('li').dataset.t); c.mio = !c.mio; guardar('canciones', canciones); pintarLista(); });
	$('#pedir').addEventListener('submit', (e) => { e.preventDefault(); const i = $('input', e.target), t = i.value.trim(); if (!t) return; canciones.push({t, a: 'Pedida por ' + para, v: 0, mio: true}); guardar('canciones', canciones); i.value = ''; pintarLista(); });

	// ── pestañas ──
	const botones = document.querySelectorAll('.pestanas button');
	botones.forEach((b) => b.addEventListener('click', () => {
		botones.forEach((x) => x.setAttribute('aria-selected', String(x === b)));
		document.querySelectorAll('.pestana').forEach((p) => p.classList.toggle('activa', p.id === b.dataset.va));
		window.scrollTo(0, 0);
		if (!quieto) gsap.from('#' + b.dataset.va, {opacity: 0, y: 14, duration: 0.35});
	}));

	// ── intro de cada demo ──
	const intro = $('#intro');
	if (!intro) return;
	if (quieto) { intro.remove(); return; }
	document.body.style.overflow = 'hidden';
	const cerrar = () => gsap.to(intro, {opacity: 0, duration: 0.5, onComplete: () => { intro.remove(); document.body.style.overflow = ''; gsap.from('.portada > *', {y: 24, opacity: 0, stagger: 0.08, duration: 0.7, ease: 'power3.out'}); }});
	if (E.intro === 'sobre') {
		$('#abrir').addEventListener('click', () => {
			$('#abrir').disabled = true;
			gsap.timeline({onComplete: cerrar})
				.to('.sello', {scale: 0, opacity: 0, duration: 0.3})
				.to('.sobre__solapa', {rotateX: 180, duration: 0.7, ease: 'power2.inOut'})
				.set('.sobre__solapa', {zIndex: 0})
				.to('.sobre__carta', {y: '-70%', duration: 0.8, ease: 'power3.out'})
				.to('.sobre', {scale: 1.12, duration: 0.5}, '-=0.2');
		});
	} else if (E.intro === 'polaroid') {
		const pila = $('.intro__pila');
		E.fotosIntro.forEach((f) => { const fig = document.createElement('figure'); fig.innerHTML = `<img src="${f}" alt="">`; pila.appendChild(fig); });
		const tl = gsap.timeline();
		[...pila.children].forEach((fig, i) => tl.fromTo(fig, {y: '-110vh', rotate: gsap.utils.random(-30, 30)}, {y: 0, rotate: gsap.utils.random(-10, 10), duration: 0.5, ease: 'back.out(1.4)'}, i * 0.3));
		tl.from('.intro__texto', {opacity: 0, y: 20, duration: 0.6}).add(() => {}, '+=0.6').add(cerrar);
	} else if (E.intro === 'globos') {
		const colores = ['#febe99', '#1f7a75', '#b84c2b', '#ffd166', '#fedfbf'];
		for (let i = 0; i < 14; i++) {
			const g = document.createElement('span'); g.className = 'globo';
			g.style.left = (i * 7 + Math.random() * 4) + '%'; g.style.background = colores[i % colores.length];
			intro.appendChild(g);
			gsap.to(g, {y: -(innerHeight + 320), x: gsap.utils.random(-40, 40), rotate: gsap.utils.random(-12, 12), duration: gsap.utils.random(2.6, 3.8), ease: 'sine.inOut', delay: i * 0.08});
		}
		gsap.from('.intro__texto', {scale: 0.6, opacity: 0, duration: 0.8, ease: 'back.out(2)', delay: 0.3});
		gsap.delayedCall(3.4, cerrar);
	}
	$('#saltar')?.addEventListener('click', cerrar);
})();

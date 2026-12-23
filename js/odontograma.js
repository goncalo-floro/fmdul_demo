// ===== ODONTOGRAMA =====
// Desenha os 32 dentes permanentes com a numeração FDI (vista de frente para o paciente:
// o lado direito do paciente fica à esquerda do ecrã).
(() => {
    const svg = document.getElementById('arcada');
    if (!svg) return;

    // Por posição, do incisivo central (1) ao terceiro molar (8):
    // largura e profundidade aproximadas da coroa em mm, e idade habitual de erupção em anos.
    const NOMES = ['incisivo central', 'incisivo lateral', 'canino', 'primeiro pré-molar',
        'segundo pré-molar', 'primeiro molar', 'segundo molar', 'terceiro molar'];
    const SUPERIOR = {
        larguras: [8.5, 6.5, 7.5, 7, 7, 10, 9, 8.5],
        profundidades: [7, 6, 8, 9, 9, 11, 11, 10],
        idades: ['7 e os 8', '8 e os 9', '11 e os 12', '10 e os 11', '10 e os 12', '6 e os 7', '12 e os 13', '17 e os 21']
    };
    const INFERIOR = {
        larguras: [5, 5.5, 7, 7, 7, 11, 10.5, 10],
        profundidades: [6, 6.5, 7.5, 7.5, 8, 10.5, 10, 9.5],
        idades: ['6 e os 7', '7 e os 8', '9 e os 10', '10 e os 12', '11 e os 12', '6 e os 7', '11 e os 13', '17 e os 21']
    };

    const CX = 240, A = 196, B = 182, MM_FOLGA = 0.35;
    const NS = 'http://www.w3.org/2000/svg';
    const dentes = [];

    const criar = (nome, attrs, pai) => {
        const el = document.createElementNS(NS, nome);
        for (const k in attrs) el.setAttribute(k, attrs[k]);
        pai.appendChild(el);
        return el;
    };

    // Tabela de comprimento de arco para um quarto de elipse, a partir da linha média
    const PASSOS = 600;
    const arco = [0];
    for (let i = 1; i <= PASSOS; i++) {
        const t0 = (i - 1) / PASSOS * Math.PI / 2, t1 = i / PASSOS * Math.PI / 2;
        arco.push(arco[i - 1] + Math.hypot(A * (Math.sin(t1) - Math.sin(t0)), B * (Math.cos(t1) - Math.cos(t0))));
    }
    const anguloEm = s => {
        const i = arco.findIndex(v => v >= s);
        return (i < 0 ? PASSOS : i) / PASSOS * Math.PI / 2;
    };

    function coroa(g, posicao, w, h) {
        const x = -w / 2, y = -h / 2;
        if (posicao <= 2) {
            // Incisivos: bordo exterior largo, interior mais estreito
            criar('path', { class: 'coroa', d: `M${x} ${y + 8} Q${x} ${y} 0 ${y} T${-x} ${y + 8} Q${-x * 0.95} ${-y} 0 ${-y} T${x} ${y + 8}Z` }, g);
            criar('path', { class: 'sulco', d: `M${x * 0.55} ${h * 0.02} Q0 ${h * 0.16} ${-x * 0.55} ${h * 0.02}` }, g);
        } else if (posicao === 3) {
            criar('path', { class: 'coroa', d: `M0 ${y} C${-x * 1.1} ${y} ${-x * 1.25} ${-y * 0.5} 0 ${-y} C${x * 1.25} ${-y * 0.5} ${x * 1.1} ${y} 0 ${y}Z` }, g);
            criar('path', { class: 'sulco', d: `M0 ${y * 0.45} V${-y * 0.35}` }, g);
        } else if (posicao <= 5) {
            criar('rect', { class: 'coroa', x, y, width: w, height: h, rx: w * 0.46, ry: h * 0.4 }, g);
            criar('path', { class: 'sulco', d: `M${x * 0.5} ${-h * 0.05} Q0 ${h * 0.08} ${-x * 0.5} ${-h * 0.05}` }, g);
        } else {
            criar('rect', { class: 'coroa', x, y, width: w, height: h, rx: w * 0.32 }, g);
            // Sulco em H: um sulco central e um transversal curvo em cada ponta
            criar('path', { class: 'sulco', d: `M${x * 0.36} 0 H${-x * 0.36} M${x * 0.62} ${y * 0.5} Q${x * 0.1} 0 ${x * 0.62} ${-y * 0.5} M${-x * 0.62} ${y * 0.5} Q${-x * 0.1} 0 ${-x * 0.62} ${-y * 0.5}` }, g);
        }
    }

    function desenhar(quadrante) {
        const superior = quadrante <= 2;
        const lado = quadrante === 1 || quadrante === 4 ? -1 : 1;
        const dados = superior ? SUPERIOR : INFERIOR;
        const cy = superior ? 220 : 280;
        const total = dados.larguras.reduce((a, b) => a + b, 0);
        const escala = arco[PASSOS] / total;
        let s = 0;
        dados.larguras.forEach((mm, i) => {
            const t = anguloEm((s + mm / 2) * escala);
            s += mm;
            const x = CX + lado * A * Math.sin(t);
            const y = cy + (superior ? -1 : 1) * B * Math.cos(t);
            // Normal exterior da elipse: o lado "de fora" do dente aponta para ela
            const nx = lado * Math.sin(t) / A, ny = (superior ? -1 : 1) * Math.cos(t) / B;
            const rot = Math.atan2(ny, nx) * 180 / Math.PI + 90;
            const numero = quadrante * 10 + i + 1;
            const nome = `${NOMES[i]} ${superior ? 'superior' : 'inferior'} ${lado < 0 ? 'direito' : 'esquerdo'}`;
            const g = criar('g', {
                class: 'dente', transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})`,
                role: 'button', tabindex: -1, 'aria-pressed': 'false', 'aria-label': `Dente ${numero}, ${nome}`
            }, svg);
            coroa(g, i + 1, (mm - MM_FOLGA) * escala, dados.profundidades[i] * escala);
            dentes.push({ numero, nome, idade: dados.idades[i], g, x, y });
        });
    }
    [1, 2, 3, 4].forEach(desenhar);

    // Ordem do teclado: arcada superior da esquerda para a direita, depois a inferior
    const ordem = q => dentes.filter(d => Math.floor(d.numero / 10) === q);
    const sequencia = [...ordem(1).reverse(), ...ordem(2), ...ordem(4).reverse(), ...ordem(3)];

    const elNumero = document.getElementById('denteNumero');
    const elNome = document.getElementById('denteNome');
    const elIdade = document.getElementById('denteIdade');
    let atual = null;

    function selecionar(d) {
        if (atual) {
            atual.g.setAttribute('aria-pressed', 'false');
            atual.g.setAttribute('tabindex', -1);
        }
        atual = d;
        d.g.setAttribute('aria-pressed', 'true');
        d.g.setAttribute('tabindex', 0);
        elNumero.textContent = d.numero;
        elNome.textContent = d.nome[0].toUpperCase() + d.nome.slice(1);
        elIdade.textContent = `Costuma nascer entre os ${d.idade} anos`;
    }

    // Escolhe o dente mais próximo do toque, para ser fácil de acertar no telemóvel
    svg.addEventListener('click', e => {
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
        const dist = d => Math.hypot(d.x - p.x, d.y - p.y);
        const perto = dentes.reduce((a, b) => dist(b) < dist(a) ? b : a);
        if (dist(perto) < 45) selecionar(perto);
    });

    svg.addEventListener('keydown', e => {
        const passo = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!passo) return;
        e.preventDefault();
        const i = sequencia.indexOf(atual);
        selecionar(sequencia[(i + passo + sequencia.length) % sequencia.length]);
        atual.g.focus();
    });

    selecionar(dentes.find(d => d.numero === 16));
})();

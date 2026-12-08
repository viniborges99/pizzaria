/* CONFIGURAÇÃO DO CARDÁPIO DIGITAL ZIPITTUS */
const CONFIG = {
  nome: 'Zipittus Pizzaria Forno à Lenha',
  info: 'Quarta a domingo, das 18h às 22h30 · Entrega e retirada',

  /* HORÁRIO DE FUNCIONAMENTO (usado para bloquear pedidos com a loja fechada)
     dias: 0 = domingo, 1 = segunda, 2 = terça, 3 = quarta, 4 = quinta, 5 = sexta, 6 = sábado */
  horario: {
    dias: [3, 4, 5, 6, 0],
    abre: '18:00',
    fecha: '22:30',
  },
  whatsapp: '5519991705884',

  /* TAXA DE ENTREGA POR DISTÂNCIA
     Regra: até "kmInclusos" paga a taxa mínima. A partir daí soma "valorPorKm"
     a cada km, sem passar da taxa máxima. O valor é arredondado para cima
     de 50 em 50 centavos.
     Exemplo com os valores abaixo: 1 km = R$5 | 4 km = R$7 | 8 km = R$11 | 12 km ou mais = R$15 */
  entrega: {
    taxaMinima: 5.0,
    taxaMaxima: 15.0,
    kmInclusos: 2,
    valorPorKm: 1.0,
  },

  /* Distância aproximada (em km, pelo caminho de carro) de cada bairro até a pizzaria.
     Distâncias medidas no Google Maps (rota de carro a partir da R. Júlio Mesquita, 5 - Centro).
     Para um bairro com preço especial, use "taxa" no lugar de "km": { nome: 'X', taxa: 12.0 } */
  bairros: [
    { nome: 'Alto da Serra', km: 7.8 },
    { nome: 'Beira Rio', km: 1.8 },
    { nome: 'Bela Vista', km: 1.7 },
    { nome: 'Bonsucesso', km: 2 },
    { nome: 'Buenos Aires', km: 3 },
    { nome: 'Cassuci', km: 4 },
    { nome: 'Centro', km: 1 },
    { nome: 'Chico Xavier', km: 4 },
    { nome: 'Colina Verde 1', km: 3 },
    { nome: 'Colina Verde 2', km: 4 },
    { nome: 'Colinas São José', km: 3 },
    { nome: 'Dionysio Guedes Barretto', km: 5 },
    { nome: 'Distrito', km: 4 },
    { nome: 'Domingo de Sylos', km: 3 },
    { nome: 'Fartura', km: 3 },
    { nome: 'Jardim Aeroporto', km: 3 },
    { nome: 'Jardim Bela Vista', km: 5 },
    { nome: 'Jardim Eunice', km: 3 },
    { nome: 'Jardim Luciana', km: 5 },
    { nome: 'Jardim Margarida', km: 3 },
    { nome: 'Jardim Mercedes', km: 4 },
    { nome: 'Jardim Santos Dumont', km: 3 },
    { nome: 'Jardim São Bento', km: 5 },
    { nome: 'João de Oliveira Machado', km: 4 },
    { nome: 'João de Souza', km: 4 },
    { nome: 'José Maldonado Peres', km: 5 },
    { nome: 'Macaubas', km: 5 },
    { nome: 'Mano Merli', km: 5 },
    { nome: 'Mantovani', km: 3 },
    { nome: 'Maria Boaro', km: 5 },
    { nome: 'Maria Maldonado', km: 3 },
    { nome: 'Monte Carlo', km: 4 },
    { nome: 'Natal Merli', km: 4 },
    { nome: 'Natal Merli 2', km: 4 },
    { nome: 'Nova Belmonte', km: 5 },
    { nome: 'Otto Bittencourt', km: 5 },
    { nome: 'Parque Novo Mundo', km: 3 },
    { nome: 'Paula Lima', km: 3 },
    { nome: 'Portal Buenos Aires', km: 4 },
    { nome: 'Portal dos Ypês', km: 5 },
    { nome: 'Residencial dos Lagos', km: 4 },
    { nome: 'Residencial Por do Sol', km: 5 },
    { nome: 'Residencial Vila do Sol', km: 3 },
    { nome: 'Santa Luzia', km: 4 },
    { nome: 'Santa Tereza', km: 5 },
    { nome: 'Santo Antônio', km: 1 },
    { nome: 'São Domingos', km: 5 },
    { nome: 'São Roque', km: 3 },
    { nome: 'Sitio Novo', km: 7 },
    { nome: 'vale 1', km: 3 },
    { nome: 'vale 2', km: 3 },
    { nome: 'vale 3', km: 3 },
    { nome: 'vale 4', km: 3 },
    { nome: 'Vila Brasil', km: 5 },
    { nome: 'Vila dos Comerciarios', km: 3 },
    { nome: 'Vila Formosa', km: 4 },
    { nome: 'Vila Maschietto', km: 3 },
    { nome: 'Vila Pereira', km: 5 },
    { nome: 'Vila Verde', km: 3 },
    // Zonas rurais: basta informar os km. A partir de 12 km a taxa já fica no teto de R$15.
    // { nome: 'Zona Rural - Exemplo', km: 14 },
  ],

  // Categorias do Cardápio
  categorias: [
    {
      id: 'salgadas',
      nome: '🍕 Pizzas Salgadas',
      tamanhos: ['Grande', 'Média', 'Pequena'],
      hasSizes: true,
      isPizzaType: true,
      itens: [
        ['001', 'MUSSARELA', 'mussarela, rodelas de tomate', 56.0],
        ['002', 'MARGUERITA', 'mussarela, rodelas de tomate, parmesão, manjericão', 62.0],
        ['003', 'PIZZA DO PITY', 'mussarela, peito de peru, ricota, gorgonzola, alcaparras', 79.0],
        ['004', 'RÚCULA', 'mussarela, tomate seco, rúcula', 65.0],
        ['005', 'ALCACHOFRA', 'mussarela, alcachofra, parmesão', 81.0],
        ['006', 'CATUPIRY', 'mussarela, catupiry', 69.0],
        ['007', 'QUATRO QUEIJOS', 'rodelas de tomate, mussarela, provolone, parmesão, catupiry', 72.0],
        ['008', 'PEITO DE PERU COM POLENGUINHO', 'mussarela, peito de peru, polenguinho, parmesão', 76.0],
        ['009', 'LOMBO CANADENSE COM POLENGUINHO', 'lombo, polenguinho, mussarela, parmesão', 68.0],
        ['010', 'QUATRO QUEIJOS COM ALHO', 'rodelas de tomate, mussarela, provolone, gorgonzola, catupiry, alho', 76.0],
        ['011', 'PEITO DE PERU COM TOMATE SECO', 'mussarela, peito de peru, tomate seco, cheddar', 78.0],
        ['012', 'CINCO QUEIJOS', 'rodelas de tomate, mussarela, provolone, parmesão, catupiry, gorgonzola', 75.0],
        ['013', 'MISTO QUENTE', 'presunto, mussarela, rodelas de tomate', 63.0],
        ['014', 'PALMITO', 'mussarela, creme de leite, palmito', 72.0],
        ['015', 'PALMITO COM FRANGO', 'mussarela, creme de leite, palmito, peito de frango', 76.0],
        ['016', 'CHAMPIGNON', 'mussarela, champignon, creme de leite', 63.0],
        ['017', 'SHITAKE', 'mussarela, shitake, parmesão', 77.0],
        ['018', 'ALFACE AMERICANA', 'mussarela, rodelas de tomate, alface, bacon, creme de leite, alho', 64.0],
        ['019', 'BRÓCOLIS COM BACON E ALHO', 'mussarela, brócolis, bacon, alho', 66.0],
        ['020', 'BRÓCOLIS COM BACALHAU', 'mussarela, brócolis, bacalhau', 72.0],
        ['021', 'BRÓCOLIS COM SHITAKE', 'mussarela, brócolis, shitake, parmesão', 79.0],
        ['022', 'ESCAROLA COM BACON E ALHO', 'mussarela, escarola, bacon, alho', 63.0],
        ['023', 'ESCAROLA COM ALICHE', 'mussarela, escarola, aliche', 65.0],
        ['024', 'NATURAL', 'mussarela, ervilha, cenoura, palmito, champignon, creme de leite', 69.0],
        ['025', 'FRANGO COM CATUPIRY', 'mussarela, frango, catupiry', 75.0],
        ['026', 'FRANGO COM CHAMPIGNON', 'mussarela, frango, creme de leite, champignon', 70.0],
        ['027', 'CALABRESA', 'mussarela, calabresa', 64.0],
        ['028', 'CALABRESA COM CEBOLAS', 'mussarela, calabresa, cebola', 66.0],
        ['029', 'CALABRESA COM CATUPIRY', 'mussarela, calabresa, catupiry', 71.0],
        ['030', 'CALABRESA COM GORGONZOLA', 'mussarela, calabresa, gorgonzola', 73.0],
        ['031', 'PALMITO COM TOMATE SECO', 'mussarela, palmito, tomate seco', 75.0],
        ['032', 'ESCAROLA COM CALABRESA', 'mussarela, escarola, calabresa', 64.0],
        ['033', 'LOMBINHO COM CEBOLAS', 'mussarela, lombinho, cebola', 63.0],
        ['034', 'LOMBINHO COM CATUPIRY', 'mussarela, lombinho, catupiry', 71.0],
        ['035', 'LOMBINHO COM CHEDDAR', 'mussarela, lombinho, cheddar', 72.0],
        ['036', 'BRÓCOLIS COM GORGONZOLA', 'mussarela, brócolis, gorgonzola, ricota', 74.0],
        ['037', 'ALHO PORÓ', 'mussarela, alho poró, cebola, bacon, parmesão', 72.0],
        ['038', 'MUSSARELA BÚFALA C/ TOMATE SECO', 'mussarela de búfala, tomate seco, rúcula', 80.0],
        ['039', 'PORTUGUESA', 'presunto, mussarela, calabresa, ervilha, milho, palmito', 66.0],
        ['040', 'PORTUGUESA COM CEBOLAS E OVOS', 'presunto, mussarela, calabresa, ervilha, milho, palmito, ovo, cebola', 72.0],
        ['041', 'ATUM COM PALMITO', 'mussarela, atum, palmito', 79.0],
        ['042', 'ATUM COM CEBOLAS', 'mussarela, atum, cebola', 73.0],
        ['043', 'ALICHE', 'mussarela, aliche', 65.0],
        ['044', 'BACALHAU', 'mussarela, bacalhau, cebola', 76.0],
        ['045', 'CAMARÃO COM CEBOLAS E CATUPIRY', 'mussarela, camarão, cebola, catupiry', 101.0],
        ['046', 'CAMARÃO COM CATUPIRY', 'mussarela, camarão, catupiry', 99.0],
        ['047', 'ZIPITTUS', 'mussarela, lombinho, creme de leite, parmesão', 64.0],
        ['048', 'ZIPITTINHO', 'mussarela, parma, parmesão, cebola', 86.0],
        ['049', 'PRESUNTO ITALIANO C/ MUSSARELA BÚFALA', 'mussarela, parma, tomate seco, mussarela de búfala, rúcula', 93.0],
        ['050', 'FILÉ MIGNON', 'mussarela, filé, champignon, catupiry', 86.0],
        ['051', 'FILÉ MIGNON COM SHITAKE', 'mussarela, shitake, filé, parmesão', 92.0],
        ['052', 'PEPERONE', 'mussarela, peperone, cebola', 82.0],
        ['053', 'PALMITO AOS 3 QUEIJOS', 'presunto picado, parmesão, mussarela, palmito, rodelas de tomate, gorgonzola', 82.0],
        ['054', 'BAIANA', 'mussarela, calabresa moída, pimenta dedo de moça, cebola', 70.0],
        ['055', 'PIZZA DO TALLES', 'mussarela de búfala, alho poró, champignon, peperone, catupiry', 97.0],
        ['056', 'PEITO DE PERU C/ PALMITO', 'peito de peru, palmito, mussarela, champignon, catupiry', 84.0],
        ['057', 'FRANCESA', 'mussarela, catupiry, frango, batata palha', 79.0],
        ['058', 'ALFACE AMERICANA C/ GORGONZOLA', 'mussarela, rodelas de tomate, alface, gorgonzola, alho', 68.0],
        ['059', 'MARGUERITA DE BÚFALA', 'mussarela de búfala, rodela de tomate, parmesão e manjericão', 82.0],
        ['060', 'ATUM COM CATUPIRY E PALMITO', 'mussarela, atum, palmito, catupiry', 87.0],
        ['061', 'A GRANDE PIZZA', 'mussarela, alho, cebola, gorgonzola, rodelas de tomate', 70.0],
        ['062', 'BRÓCOLIS ESPECIAL', 'mussarela, brócolis, alho, bacon, catupiry', 77.0],
        ['063', 'FRANGO ESPECIAL', 'frango, mussarela, palmito, milho, catupiry', 81.0],
        ['064', 'FILÉ MIGNON COM CHEDDAR', 'tomate, filé mignon, cebola ao shoyu, cheddar', 92.0],
        ['065', 'TOMATINE', 'mussarela de búfala, parmesão, tomate morango, manjericão', 74.0],
        ['066', 'FILÉ MIGNON COM FUNGHI', 'tomate, filé mignon, creme de leite, catupiry, funghi, mussarela', 100.0],
        ['067', 'PALMITO COM ALCAPARRAS', 'mussarela, palmito, parmesão, cebola, gorgonzola, alcaparras', 80.0],
        ['068', 'ROMANESCA', 'mussarela, aliche, tomate cereja e parmesão', 77.0],
        ['069', 'CATUPIRY C/ PARMESÃO, CEBOLA E BACON', 'mussarela, catupiry, parmesão, cebola, bacon', 75.0],
        ['070', 'ATUM C/ PIMENTA DEDO DE MOÇA', 'mussarela, atum, rodelas de tomate, palmito, pimenta dedo de moça', 83.0],
        ['071', 'PIZZA CATALANO', 'mussarela, rodelas de tomate, milho, bacon, alho', 65.0],
        ['072', 'ABOBRINHA', 'mussarela, parmesão, abobrinha, cream cheese', 66.0],
        ['073', 'PRESUNTO ITALIANO COM ABOBRINHA', 'parma, mussarela de búfala, parmesão, abobrinha, cream cheese, tomate morango, rúcula', 101.0],
        ['074', 'SHIMEJI', 'mussarela, shimeji, parmesão', 77.0],
        ['075', 'CAMARÃO COM SHIMEJI', 'mussarela, camarão, shimeji, parmesão, catupiry, alho', 104.0],
        ['076', 'FILÉ MIGNON COM SHIMEJI', 'mussarela, filé mignon, shimeji, alho, parmesão, cebolinha', 89.0],
        ['077', 'AQUELA - PIZZA LÉO FRANCHI', 'mussarela, palmito, champignon, bacon, tomate seco, catupiry', 83.0],
        ['078', 'CAPRESE', 'molho especial, mussarela, tomate caqui, mussarela de búfala, manjericão, pesto de azeitonas', 85.0],
        ['079', 'VEGETARIANA', 'mussarela de búfala, tomate morango, alface, rúcula, cebola roxa, azeitona preta, parmesão', 75.0],
        ['080', 'PRESUNTO ITALIANO COM ALHO PORÓ', 'mussarela de búfala, presunto italiano, alho poró, parmesão, azeitona preta', 93.0],
        ['081', 'RICOTTA FRESCA', 'ricota de búfala artesanal, gorgonzola, tomate morango e cebola roxa', 76.0],
        ['082', 'QUATRO FORMAGLIO COM FUNGHI', 'mussarela, catupiry, gorgonzola, provolone e funghi', 102.0],
        ['083', 'CARBONARA', 'mussarela, bacon, ovos, provolone e pimenta dedo de moça', 76.0],
        ['084', 'NAPOLITANA', 'mussarela, rodelas de tomate e parmesão', 62.0],
      ],
    },
    {
      id: 'bordas',
      nome: '🧀 Bordas Recheadas',
      tamanhos: ['Adicional'],
      hasSizes: false,
      isPizzaType: false,
      itens: [
        ['100', 'Borda de Catupiry', 'Recheio cremoso sabor Catupiry', 19.0],
        ['101', 'Borda de Cheddar', 'Cheddar especial para borda', 22.0],
        ['102', 'Borda de Frango com Catupiry', 'Frango desfiado com Catupiry', 24.0],
        ['103', 'Borda de Calabresa com Catupiry', 'Calabresa moída com Catupiry', 24.0],
        ['105', 'Borda de Lombo Canadense com Catupiry', 'Lombo canadense moído com Catupiry', 24.0],
        ['104', 'Borda de Camarão com Catupiry', 'Camarão refogado com Catupiry', 34.0],
        ['106', 'Borda de Nutella', 'Nutella original', 30.0],
        ['107', 'Borda de Doce de Leite', 'Doce de leite cremoso', 24.0],
        ['108', 'Borda de Goiabada', 'Goiabada cremosa estilo Romeu e Julieta', 22.0],
      ],
    },
    {
      id: 'doces',
      nome: '🍫 Pizzas Doces',
      tamanhos: ['Grande', 'Média', 'Pequena'],
      hasSizes: true,
      isPizzaType: true,
      itens: [
        ['951', 'DOCE DE LEITE COM MORANGO', 'doce de leite, morango, chocolate meio amargo, creme de leite', 48.0],
        ['952', 'BANANA', 'goiabada, mussarela, banana, mel e canela', 45.0],
        ['953', 'BANANA COM CHOCOLATE', 'goiabada, mussarela, banana, canela e chocolate meio amargo', 48.0],
        ['954', 'JOÃO E MARIA', 'raspas de chocolate branco, doce de leite, catupiry e mussarela', 48.0],
        ['955', 'NUTELLA COM CHOCOLATE MEIO AMARGO', 'nutella com chocolate meio amargo', 53.0],
        ['956', 'ROMEU E JULIETA', 'goiabada e mussarela', 43.0],
        ['957', 'BRIGADEIRO', 'brigadeiro com granulado', 48.0],
        ['958', 'MESCLADA', 'chocolate preto e chocolate branco', 48.0],
        ['959', 'NUTELLA COM BANANA', 'nutella, banana, chocolate meio amargo', 56.0],
        ['960', 'NUTELLA COM MORANGO', 'nutella, morango, chocolate meio amargo, creme de leite', 58.0],
        ['961', 'MORANGO COM CHOCOLATE', 'goiabada, morango, mussarela, chocolate meio amargo, creme de leite', 53.0],
        ['962', 'ROCAMBOLE DE DOCE DE LEITE C/ MORANGO', 'doce de leite, nutella, morango, chocolate meio amargo', 66.0],
        ['963', 'MAÇÃ', 'mussarela, maçãs fatiadas com leve toque de leite condensado e canela', 45.0],
      ],
    },

    {
      id: 'bebidas',
      nome: '🥤 Bebidas & Cervejas',
      tamanhos: ['Unidade'],
      hasSizes: false,
      isPizzaType: false,
      itens: [
        ['200', 'Água sem Gás', 'Garrafa 500ml', 5.0],
        ['201', 'Água com Gás', 'Garrafa 500ml', 6.0],
        ['202', 'Refrigerante Lata', '350ml (Coca-Cola, Guaraná, Fanta, Sprite)', 8.0],
        ['203', 'Refrigerante 2L', 'Garrafa 2 Litros', 16.0],
        ['204', 'H2O / Schweppes Citrus', 'Garrafa 500ml', 10.0],
        ['205', 'Suco Natural (Copo)', 'Laranja ou Limão', 8.0],
        ['206', 'Suco Natural (Jarra)', 'Laranja ou Limão', 16.0],
        ['417', 'Heineken Long Neck', '330ml', 11.0],
        ['408', 'Corona Long Neck', '330ml', 12.0],
      ],
    },
  ],
};

const R = (v) => 'R$ ' + v.toFixed(2).replace('.', ',');
const $ = (id) => document.getElementById(id);
const cart = {};

let taxaEntrega = 0.0;
let bairroSelecionado = null;

let montagemAtual = {
  catId: null,
  tamanho: 'Grande',
  qtdSabores: 1,
  sabores: [],
  indexEditando: null,
};

// Verifica se a pizzaria está aberta agora (pelo relógio do celular do cliente)
function lojaAberta() {
  const h = CONFIG.horario;
  const agora = new Date();
  const minutos = agora.getHours() * 60 + agora.getMinutes();
  const [ha, ma] = h.abre.split(':').map(Number);
  const [hf, mf] = h.fecha.split(':').map(Number);
  return h.dias.includes(agora.getDay()) && minutos >= ha * 60 + ma && minutos < hf * 60 + mf;
}

function atualizarStatusLoja() {
  const aberta = lojaAberta();
  const horario = $('horario');
  if (horario) {
    horario.textContent = (aberta ? '🟢 Aberto agora · ' : '🔴 Fechado agora · ') + CONFIG.info;
    horario.classList.toggle('fechado', !aberta);
  }
  const aviso = $('aviso-fechado');
  if (aviso) {
    aviso.hidden = aberta;
    aviso.textContent = '🔴 Estamos fechados agora. Pedidos só de ' + CONFIG.info.split('·')[0].trim().toLowerCase() + '.';
  }
  $('enviar').disabled = !aberta;
}

const nav = $('nav'),
  menu = $('menu');

function buildMenu() {
  nav.innerHTML = '';
  menu.innerHTML = '';

  CONFIG.categorias.forEach((cat) => {
    const b = document.createElement('button');
    b.id = 'btn-nav-' + cat.id;
    b.innerHTML = cat.nome;
    b.onclick = () => {
      const target = $('cat-' + cat.id);
      if (!target) return;
      // Enquanto a página rola até a categoria, o destaque automático fica pausado
      // para não ficar pulando pelas categorias do meio do caminho
      navTravada = true;
      marcarNav(cat.id);
      target.scrollIntoView({ behavior: 'smooth' });
      destravarNavQuandoParar();
    };
    nav.appendChild(b);

    const h = document.createElement('h2');
    h.className = 'cat-title';
    h.id = 'cat-' + cat.id;
    h.textContent = cat.nome;
    menu.appendChild(h);

    cat.itens.forEach(([cod, nome, desc, precoG]) => {
      const itemEl = document.createElement('div');
      itemEl.className = 'item';
      itemEl.setAttribute('data-search', `${cod} ${nome} ${desc}`.toLowerCase());

      itemEl.innerHTML = `
        <div class="item-header">
          <h3>${nome}</h3>
          <span class="code">#${cod}</span>
        </div>
        <p>${desc}</p>
        <div class="opts"></div>
      `;

      const optsEl = itemEl.querySelector('.opts');

      if (cat.hasSizes) {
        const btnG = document.createElement('button');
        btnG.innerHTML = `<span class="tam">Grande</span>${R(precoG)}`;
        btnG.onclick = () => iniciarMontagemPizza(cat.id, cod, nome, precoG, 'Grande');
        optsEl.appendChild(btnG);

        const btnM = document.createElement('button');
        btnM.innerHTML = `<span class="tam">Média (-R$2)</span>${R(precoG - 2.0)}`;
        btnM.onclick = () => iniciarMontagemPizza(cat.id, cod, nome, precoG, 'Média');
        optsEl.appendChild(btnM);

        const btnP = document.createElement('button');
        btnP.innerHTML = `<span class="tam">Pequena (-R$5)</span>${R(precoG - 5.0)}`;
        btnP.onclick = () => {
          addPizzaDireta(cat.id, [[cod, nome, precoG]], 'Pequena');
        };
        optsEl.appendChild(btnP);
      } else {
        const btn = document.createElement('button');
        btn.innerHTML = `<span class="tam">${cat.tamanhos[0]}</span>${R(precoG)}`;
        btn.onclick = () => addSimples(cod, nome, cat.tamanhos[0], precoG);
        optsEl.appendChild(btn);
      }

      menu.appendChild(itemEl);
    });
  });
}

// Calcula a taxa de um bairro pela distância (ou usa a taxa fixa, se houver)
function calcularTaxaBairro(bairro) {
  const e = CONFIG.entrega;
  if (typeof bairro.taxa === 'number') return bairro.taxa;
  const kmExtras = Math.max(0, bairro.km - e.kmInclusos);
  let taxa = e.taxaMinima + kmExtras * e.valorPorKm;
  taxa = Math.ceil(taxa * 2) / 2; // arredonda para cima de R$0,50 em R$0,50
  return Math.min(e.taxaMaxima, Math.max(e.taxaMinima, taxa));
}

function carregarListaBairros() {
  const selectBairro = $('select-bairro');
  if (!selectBairro) return;

  const ordenados = [...CONFIG.bairros].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

  selectBairro.innerHTML = '<option value="">-- Escolha seu bairro --</option>';
  ordenados.forEach((b) => {
    const opt = document.createElement('option');
    opt.value = calcularTaxaBairro(b);
    opt.dataset.nome = b.nome;
    opt.textContent = `${b.nome} (+${R(calcularTaxaBairro(b))})`;
    selectBairro.appendChild(opt);
  });
}

function alternarTipoEntrega() {
  const tipo = $('tipo-entrega').value;
  const boxBairro = $('box-bairro');
  const campoEnd = $('end');

  if (tipo === 'retirada') {
    boxBairro.style.display = 'none';
    taxaEntrega = 0.0;
    bairroSelecionado = 'Retirada no Balcão';
    campoEnd.placeholder = 'Ponto de referência (Opcional)';
  } else {
    boxBairro.style.display = 'block';
    campoEnd.placeholder = 'Rua, Número e Complemento';
    atualizarTaxaPorBairro();
  }
  updateCart();
}

// Mostra o campo de troco só quando o pagamento é em dinheiro
function alternarPagamento() {
  const dinheiro = $('pagamento').value === 'Dinheiro';
  $('troco').style.display = dinheiro ? 'block' : 'none';
  if (!dinheiro) $('troco').value = '';
}

function atualizarTaxaPorBairro() {
  const selectBairro = $('select-bairro');
  if (selectBairro && selectBairro.selectedIndex > 0) {
    taxaEntrega = parseFloat(selectBairro.value);
    bairroSelecionado = selectBairro.options[selectBairro.selectedIndex].dataset.nome;
  } else {
    taxaEntrega = 0.0;
    bairroSelecionado = null;
  }
  updateCart();
}

function iniciarMontagemPizza(catId, codInicial, nomeInicial, precoInicial, tamanhoEscolhido, editKey = null) {
  montagemAtual = {
    catId: catId,
    tamanho: tamanhoEscolhido,
    qtdSabores: 1,
    sabores: [[codInicial, nomeInicial, precoInicial]],
    indexEditando: editKey,
  };
  abrirModalFracao();
}

function abrirModalFracao() {
  let modal = $('modal-fracao');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modal-fracao';
    modal.className = 'veil show';
    document.body.appendChild(modal);
  } else {
    modal.classList.add('show');
  }
  renderizarConteudoModalFracao();
}

// Ingredientes de um sabor (pelo código), para mostrar na janela de montar pizza
function descricaoSabor(cod) {
  for (const cat of CONFIG.categorias) {
    const item = cat.itens.find((it) => it[0] === cod);
    if (item) return item[2];
  }
  return '';
}

function renderizarConteudoModalFracao() {
  const modal = $('modal-fracao');

  let saboresHtml = '';
  for (let i = 0; i < montagemAtual.qtdSabores; i++) {
    const saborAtual = montagemAtual.sabores[i] || montagemAtual.sabores[0];
    saboresHtml += `
      <div class="sabor-row">
        <label><strong>Sabor ${i + 1}:</strong></label>
        <button type="button" class="escolher-sabor" onclick="abrirEscolhaSabor(${i})">
          <span class="es-nome">#${saborAtual[0]} - ${saborAtual[1]} (${R(saborAtual[2])})</span>
          <span class="es-desc">${descricaoSabor(saborAtual[0])}</span>
          <span class="es-trocar">Trocar sabor ▾</span>
        </button>
      </div>
    `;
  }

  modal.innerHTML = `
    <div class="sheet" role="dialog">
      <h2>🍕 ${montagemAtual.indexEditando ? 'Editar Pizza' : 'Montar Pizza'} (${montagemAtual.tamanho})</h2>
      <p style="font-size:0.85rem; color:#6a584d; margin-bottom:12px;">Escolha quantos sabores sua pizza ${montagemAtual.tamanho} vai ter:</p>
      
      <div class="opts" style="margin-bottom:16px;">
        <button type="button" class="${montagemAtual.qtdSabores === 1 ? 'active-fracao' : ''}" onclick="mudarQtdSabores(1)">1 Sabor (Inteira)</button>
        <button type="button" class="${montagemAtual.qtdSabores === 2 ? 'active-fracao' : ''}" onclick="mudarQtdSabores(2)">2 Sabores (1/2)</button>
        <button type="button" class="${montagemAtual.qtdSabores === 3 ? 'active-fracao' : ''}" onclick="mudarQtdSabores(3)">3 Sabores (1/3)</button>
      </div>

      <div id="lista-sabores-container">${saboresHtml}</div>

      <div style="margin: 16px 0; font-weight:800; font-size:1.1rem; text-align:center; color:var(--green);" id="preview-preco">
        Preço calculado: ${R(calcularPrecoAtual())}
      </div>

      <button class="send" onclick="salvarPizzaMontada()">✅ ${montagemAtual.indexEditando ? 'Salvar Alterações' : 'Adicionar ao Pedido'}</button>
      <button class="close" onclick="$('modal-fracao').classList.remove('show')">Cancelar</button>
    </div>
  `;
}

// Lista de sabores com ingredientes e busca, aberta ao tocar em "Trocar sabor"
function abrirEscolhaSabor(idx) {
  let picker = $('escolha-sabor');
  if (!picker) {
    picker = document.createElement('div');
    picker.id = 'escolha-sabor';
    picker.className = 'veil';
    picker.onclick = (e) => {
      if (e.target === picker) picker.classList.remove('show');
    };
    document.body.appendChild(picker);
  }
  const atual = (montagemAtual.sabores[idx] || montagemAtual.sabores[0])[0];

  picker.innerHTML = `
    <div class="sheet picker-sheet" role="dialog" aria-label="Escolher sabor ${idx + 1}">
      <h2>Escolha o sabor ${idx + 1}</h2>
      <input type="text" class="picker-busca" placeholder="🔍 Buscar sabor ou ingrediente (ex: bacon)">
      <div class="picker-lista">
        ${['salgadas', 'doces']
          .map((catId) => {
            const cat = CONFIG.categorias.find((c) => c.id === catId);
            return `<h3 class="picker-cat">${cat.nome}</h3>` +
              cat.itens
                .map(([c, n, d, p]) => `
                  <button type="button" class="picker-item${c === atual ? ' atual' : ''}" data-cod="${c}" data-busca="${`${c} ${n} ${d}`.toLowerCase()}">
                    <span class="pi-topo"><strong>#${c} ${n}</strong><span class="pi-preco">${R(p)}</span></span>
                    <span class="pi-desc">${d}</span>
                  </button>`)
                .join('');
          })
          .join('')}
      </div>
      <button type="button" class="close" onclick="$('escolha-sabor').classList.remove('show')">← Voltar</button>
    </div>
  `;

  picker.querySelectorAll('.picker-item').forEach((btn) => {
    btn.onclick = () => {
      const cod = btn.dataset.cod;
      const todas = CONFIG.categorias.filter((c) => c.isPizzaType).flatMap((c) => c.itens);
      const it = todas.find((x) => x[0] === cod);
      montagemAtual.sabores[idx] = [it[0], it[1], it[3]];
      picker.classList.remove('show');
      renderizarConteudoModalFracao();
    };
  });

  const busca = picker.querySelector('.picker-busca');
  busca.oninput = () => {
    const q = busca.value.toLowerCase().trim();
    picker.querySelectorAll('.picker-item').forEach((el) => {
      el.style.display = el.dataset.busca.includes(q) ? '' : 'none';
    });
    // Esconde o título da categoria quando nenhum sabor dela aparece na busca
    picker.querySelectorAll('.picker-cat').forEach((h) => {
      let el = h.nextElementSibling;
      let algum = false;
      while (el && el.classList.contains('picker-item')) {
        if (el.style.display !== 'none') algum = true;
        el = el.nextElementSibling;
      }
      h.style.display = algum ? '' : 'none';
    });
  };

  picker.classList.add('show');
  const sel = picker.querySelector('.picker-item.atual');
  if (sel) sel.scrollIntoView({ block: 'center' });
}

function mudarQtdSabores(qtd) {
  montagemAtual.qtdSabores = qtd;
  while (montagemAtual.sabores.length < qtd) {
    montagemAtual.sabores.push(montagemAtual.sabores[0]);
  }
  montagemAtual.sabores = montagemAtual.sabores.slice(0, qtd);
  renderizarConteudoModalFracao();
}

function calcularPrecoAtual() {
  let maiorPreco = 0;
  montagemAtual.sabores.forEach((s) => {
    if (s[2] > maiorPreco) maiorPreco = s[2];
  });
  if (montagemAtual.tamanho === 'Média') maiorPreco -= 2.0;
  if (montagemAtual.tamanho === 'Pequena') maiorPreco -= 5.0;
  return maiorPreco > 0 ? maiorPreco : 0;
}

function salvarPizzaMontada() {
  const precoFinal = calcularPrecoAtual();
  const nomesSabores = montagemAtual.sabores.map((s) => `#${s[0]} ${s[1]}`).join(' / ');
  const nomeCompleto = `Pizza ${montagemAtual.tamanho} (${montagemAtual.sabores.length} Sabor${montagemAtual.sabores.length > 1 ? 'es' : ''}: ${nomesSabores})`;

  // Ao editar, mantém a quantidade que o cliente já tinha escolhido
  let qtdAnterior = 1;
  if (montagemAtual.indexEditando && cart[montagemAtual.indexEditando]) {
    qtdAnterior = cart[montagemAtual.indexEditando].q;
    delete cart[montagemAtual.indexEditando];
  }

  const chaveCarrinho = `${montagemAtual.catId}|${montagemAtual.tamanho}|${nomesSabores}`;
  if (!cart[chaveCarrinho]) {
    cart[chaveCarrinho] = {
      nome: nomeCompleto,
      tam: montagemAtual.tamanho,
      preco: precoFinal,
      q: 0,
      isPizzaFracionada: true,
      catId: montagemAtual.catId,
      saboresOriginais: [...montagemAtual.sabores],
    };
  }
  cart[chaveCarrinho].q += qtdAnterior;

  $('modal-fracao').classList.remove('show');
  updateCart();
}

function addPizzaDireta(catId, sabores, tamanho) {
  const precoBase = sabores[0][2];
  let precoFinal = precoBase;
  if (tamanho === 'Média') precoFinal -= 2.0;
  if (tamanho === 'Pequena') precoFinal -= 5.0;

  const nomeCompleto = `Pizza ${tamanho} (#${sabores[0][0]} ${sabores[0][1]})`;
  const chave = `${catId}|${tamanho}|${sabores[0][0]}`;

  if (!cart[chave]) {
    cart[chave] = { nome: nomeCompleto, tam: tamanho, preco: precoFinal, q: 0 };
  }
  cart[chave].q++;
  updateCart();
}

function addSimples(cod, nome, tam, preco) {
  const k = `${cod}|${tam}`;
  if (!cart[k]) {
    cart[k] = { nome: `#${cod} ${nome}`, tam: tam, preco: preco, q: 0 };
  }
  cart[k].q++;
  updateCart();
}

function change(k, d) {
  if (cart[k]) {
    cart[k].q += d;
    if (cart[k].q <= 0) delete cart[k];
    updateCart();
  }
}

function editarItemCarrinho(k) {
  const item = cart[k];
  if (item && item.isPizzaFracionada) {
    montagemAtual = {
      catId: item.catId,
      tamanho: item.tam,
      qtdSabores: item.saboresOriginais.length,
      sabores: JSON.parse(JSON.stringify(item.saboresOriginais)),
      indexEditando: k,
    };
    abrirModalFracao();
  }
}

function updateCart() {
  const keys = Object.keys(cart);
  const totalQtd = keys.reduce((s, k) => s + cart[k].q, 0);
  const subtotalVal = keys.reduce((s, k) => s + cart[k].q * cart[k].preco, 0);
  const totalVal = subtotalVal > 0 ? subtotalVal + taxaEntrega : 0;

  $('bar').classList.toggle('show', totalQtd > 0);
  $('qtd').textContent = `Ver pedido (${totalQtd} ${totalQtd === 1 ? 'item' : 'itens'})`;
  $('sub').textContent = R(subtotalVal);
  $('total').textContent = R(totalVal);

  const lista = $('lista');
  lista.innerHTML = '';

  if (keys.length === 0) {
    lista.innerHTML = "<p style='text-align:center; color:#8c7365; padding:20px 0;'>Seu carrinho está vazio.</p>";
  } else {
    keys.forEach((k) => {
      const item = cart[k];
      const row = document.createElement('div');
      row.className = 'row';

      let botaoEditar = '';
      if (item.isPizzaFracionada) {
        botaoEditar = `<button type="button" onclick="editarItemCarrinho('${k}')" style="background:none; border:none; color:var(--green); font-size:0.75rem; font-weight:800; cursor:pointer; padding:0; margin-top:2px;">✏️ Editar sabores</button>`;
      }

      row.innerHTML = `
        <div>
          <strong>${item.nome}</strong><br>
          <small>${R(item.preco)} cada</small><br>
          ${botaoEditar}
        </div>
        <div class="qty">
          <button onclick="change('${k}', -1)">−</button>
          <span>${item.q}</span>
          <button onclick="change('${k}', 1)">+</button>
        </div>
      `;
      lista.appendChild(row);
    });

    // Linha Informativa da Taxa no Carrinho
    const tipo = $('tipo-entrega') ? $('tipo-entrega').value : 'entrega';
    const rowTaxa = document.createElement('div');
    rowTaxa.className = 'row';
    rowTaxa.style.background = '#fcf8f5';
    rowTaxa.style.padding = '8px 10px';
    rowTaxa.style.borderRadius = '8px';

    if (tipo === 'retirada') {
      rowTaxa.innerHTML = `<div><strong>🏪 Retirada no Balcão</strong></div><div style="font-weight:800; color:var(--green); white-space:nowrap;">R$ 0,00</div>`;
    } else {
      rowTaxa.innerHTML = `<div><strong>🛵 Taxa de Entrega (${bairroSelecionado || 'Selecione o Bairro'})</strong></div><div style="font-weight:800; color:var(--red); white-space:nowrap;">${R(taxaEntrega)}</div>`;
    }
    lista.appendChild(rowTaxa);
  }

  if (totalQtd === 0) {
    $('veil').classList.remove('show');
  }
}

function filterItems() {
  const q = $('search').value.toLowerCase().trim();
  const items = document.querySelectorAll('.item');
  items.forEach((el) => {
    const text = el.getAttribute('data-search');
    el.style.display = text.includes(q) ? 'block' : 'none';
  });
}

// Destaca o botão da categoria e centraliza ele na barra, sem mexer na rolagem da página
let navTravada = false;
let navTimer = null;

function marcarNav(catId) {
  document.querySelectorAll('nav button').forEach((b) => {
    b.classList.toggle('on', b.id === 'btn-nav-' + catId);
  });
  const btn = $('btn-nav-' + catId);
  if (btn) {
    nav.scrollTo({ left: btn.offsetLeft - (nav.clientWidth - btn.offsetWidth) / 2, behavior: 'smooth' });
  }
}

function destravarNavQuandoParar() {
  const destravar = () => {
    clearTimeout(navTimer);
    navTimer = setTimeout(() => {
      navTravada = false;
      window.removeEventListener('scroll', destravar);
    }, 150);
  };
  window.addEventListener('scroll', destravar);
  destravar();
}

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !navTravada) {
        marcarNav(e.target.id.replace('cat-', ''));
      }
    });
  },
  { rootMargin: '-70px 0px -60% 0px' }
);

$('abrir').onclick = () => {
  atualizarStatusLoja();
  $('veil').classList.add('show');
};
$('fechar').onclick = () => $('veil').classList.remove('show');
$('fechar-x').onclick = () => $('veil').classList.remove('show');
$('veil').onclick = (e) => {
  if (e.target === $('veil')) $('veil').classList.remove('show');
};

// ENVIAR PEDIDO PARA O WHATSAPP
$('enviar').onclick = () => {
  const keys = Object.keys(cart);
  if (keys.length === 0) return;

  if (!lojaAberta()) {
    atualizarStatusLoja();
    alert('Estamos fechados agora. Nosso horário: ' + CONFIG.info);
    return;
  }

  const nome = $('cli').value.trim();
  const end = $('end').value.trim();
  const obs = $('obs').value.trim();
  const tipo = $('tipo-entrega').value;
  const pagamento = $('pagamento').value;
  const trocoTexto = $('troco').value.trim();

  if (!nome) {
    alert('Por favor, preencha seu nome!');
    return;
  }

  if (tipo === 'entrega') {
    if (!bairroSelecionado) {
      alert('Por favor, selecione seu bairro para calcular a entrega!');
      return;
    }
    if (!end) {
      alert('Por favor, preencha o endereço de entrega (Rua e Número)!');
      return;
    }
  }

  if (!pagamento) {
    alert('Por favor, escolha a forma de pagamento!');
    return;
  }

  // Confere o troco (aceita "100", "100,00" ou "R$ 100")
  const totalPedido = keys.reduce((t, k) => t + cart[k].q * cart[k].preco, 0) + taxaEntrega;
  let trocoPara = null;
  if (pagamento === 'Dinheiro' && trocoTexto) {
    trocoPara = parseFloat(trocoTexto.replace(/[^\d,.]/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'));
    if (isNaN(trocoPara) || trocoPara < totalPedido) {
      alert('O valor do troco precisa ser maior que o total do pedido (' + R(totalPedido) + ').');
      return;
    }
  }

  let subtotal = 0;
  let msg = `*NOVO PEDIDO - ZIPITTUS PIZZARIA*\n\n`;
  msg += `*Cliente:* ${nome}\n`;

  if (tipo === 'retirada') {
    msg += `*Tipo:* Retirada no Balcão (Sem taxa)\n`;
  } else {
    msg += `*Endereço:* ${end}\n`;
    msg += `*Bairro:* ${bairroSelecionado}\n`;
  }

  if (obs) msg += `*Obs:* ${obs}\n`;
  msg += `-----------------------------------\n\n`;
  msg += `*ITENS DO PEDIDO:*\n`;

  keys.forEach((k) => {
    const item = cart[k];
    const sub = item.q * item.preco;
    subtotal += sub;
    msg += `• *${item.q}x* ${item.nome} - ${R(sub)}\n`;
  });

  const totalGeral = subtotal + taxaEntrega;

  msg += `\n-----------------------------------\n`;
  msg += `Subtotal: ${R(subtotal)}\n`;

  if (tipo === 'retirada') {
    msg += `Taxa de Entrega: R$ 0,00 (Retirada)\n`;
  } else {
    msg += `Taxa de Entrega (${bairroSelecionado}): ${R(taxaEntrega)}\n`;
  }

  msg += `*TOTAL GERAL: ${R(totalGeral)}*\n\n`;
  msg += `*Pagamento:* ${pagamento}\n`;
  if (pagamento === 'Dinheiro') {
    msg += trocoPara ? `*Troco para:* ${R(trocoPara)} (levar ${R(trocoPara - totalGeral)} de troco)\n` : `*Troco:* não precisa\n`;
  }

  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;

  // 1. Abre a conversa no WhatsApp
  window.open(url, '_blank');

  // 2. Limpa os itens do carrinho
  Object.keys(cart).forEach((k) => delete cart[k]);

  // 3. Limpa os campos do formulário
  $('cli').value = '';
  $('end').value = '';
  $('obs').value = '';
  $('pagamento').value = '';
  alternarPagamento();

  // 4. Atualiza a tela e fecha o modal de pedido
  updateCart();
  $('veil').classList.remove('show');
};
window.onload = () => {
  document.title = 'Cardápio Digital · ' + CONFIG.nome;
  atualizarStatusLoja();
  setInterval(atualizarStatusLoja, 60000);
  buildMenu();
  carregarListaBairros();
  CONFIG.categorias.forEach((cat) => {
    const el = $('cat-' + cat.id);
    if (el) io.observe(el);
  });
};

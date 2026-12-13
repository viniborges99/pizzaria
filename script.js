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
  whatsapp: '5519995868821', // WhatsApp da pizzaria, (19) 99586-8821

  // MODO TESTE: true = aceita pedidos mesmo com a loja fechada.
  // ⚠️ Antes de lançar para os clientes, volte para false.
  modoTeste: true,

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
    // Zona rural: taxa fixa máxima. O cliente descreve o local no campo de endereço.
    { nome: 'Zona Rural', taxa: 15.0 },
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
        ['001', 'MUSSARELA', 'mussarela, rodelas de tomate', 58.0],
        ['002', 'MARGUERITA', 'mussarela, rodelas de tomate, parmesão, manjericão', 64.0],
        ['003', 'PIZZA DO PITY', 'mussarela, peito de peru, ricota, gorgonzola, alcaparras', 81.0],
        ['004', 'RÚCULA', 'mussarela, tomate seco, rúcula', 67.0],
        ['005', 'ALCACHOFRA', 'mussarela, alcachofra, parmesão', 83.0],
        ['006', 'CATUPIRY', 'mussarela, catupiry', 71.0],
        ['007', 'QUATRO QUEIJOS', 'rodelas de tomate, mussarela, provolone, parmesão, catupiry', 74.0],
        ['008', 'PEITO DE PERU COM POLENGUINHO', 'mussarela, peito de peru, polenguinho, parmesão', 78.0],
        ['009', 'LOMBO CANADENSE COM POLENGUINHO', 'lombo, polenguinho, mussarela, parmesão', 70.0],
        ['010', 'QUATRO QUEIJOS COM ALHO', 'rodelas de tomate, mussarela, provolone, gorgonzola, catupiry, alho', 78.0],
        ['011', 'PEITO DE PERU COM TOMATE SECO', 'mussarela, peito de peru, tomate seco, cheddar', 80.0],
        ['012', 'CINCO QUEIJOS', 'rodelas de tomate, mussarela, provolone, parmesão, catupiry, gorgonzola', 77.0],
        ['013', 'MISTO QUENTE', 'presunto, mussarela, rodelas de tomate', 65.0],
        ['014', 'PALMITO', 'mussarela, creme de leite, palmito', 74.0],
        ['015', 'PALMITO COM FRANGO', 'mussarela, creme de leite, palmito, peito de frango', 78.0],
        ['016', 'CHAMPIGNON', 'mussarela, champignon, creme de leite', 65.0],
        ['017', 'SHITAKE', 'mussarela, shitake, parmesão', 79.0],
        ['018', 'ALFACE AMERICANA', 'mussarela, rodelas de tomate, alface, bacon, creme de leite, alho', 66.0],
        ['019', 'BRÓCOLIS COM BACON E ALHO', 'mussarela, brócolis, bacon, alho', 68.0],
        ['020', 'BRÓCOLIS COM BACALHAU', 'mussarela, brócolis, bacalhau', 74.0],
        ['021', 'BRÓCOLIS COM SHITAKE', 'mussarela, brócolis, shitake, parmesão', 81.0],
        ['022', 'ESCAROLA COM BACON E ALHO', 'mussarela, escarola, bacon, alho', 65.0],
        ['023', 'ESCAROLA COM ALICHE', 'mussarela, escarola, aliche', 67.0],
        ['024', 'NATURAL', 'mussarela, ervilha, cenoura, palmito, champignon, creme de leite', 71.0],
        ['025', 'FRANGO COM CATUPIRY', 'mussarela, frango, catupiry', 77.0],
        ['026', 'FRANGO COM CHAMPIGNON', 'mussarela, frango, creme de leite, champignon', 78.0],
        ['027', 'CALABRESA', 'mussarela, calabresa', 66.0],
        ['028', 'CALABRESA COM CEBOLAS', 'mussarela, calabresa, cebola', 68.0],
        ['029', 'CALABRESA COM CATUPIRY', 'mussarela, calabresa, catupiry', 73.0],
        ['030', 'CALABRESA COM GORGONZOLA', 'mussarela, calabresa, gorgonzola', 75.0],
        ['031', 'PALMITO COM TOMATE SECO', 'mussarela, palmito, tomate seco', 77.0],
        ['032', 'ESCAROLA COM CALABRESA', 'mussarela, escarola, calabresa', 66.0],
        ['033', 'LOMBINHO COM CEBOLAS', 'mussarela, lombinho, cebola', 65.0],
        ['034', 'LOMBINHO COM CATUPIRY', 'mussarela, lombinho, catupiry', 73.0],
        ['035', 'LOMBINHO COM CHEDDAR', 'mussarela, lombinho, cheddar', 74.0],
        ['036', 'BRÓCOLIS COM GORGONZOLA', 'mussarela, brócolis, gorgonzola, ricota', 76.0],
        ['037', 'ALHO PORÓ', 'mussarela, alho poró, cebola, bacon, parmesão', 74.0],
        ['038', 'MUSSARELA BÚFALA C/ TOMATE SECO', 'mussarela de búfala, tomate seco, rúcula', 82.0],
        ['039', 'PORTUGUESA', 'presunto, mussarela, calabresa, ervilha, milho, palmito', 68.0],
        ['040', 'PORTUGUESA COM CEBOLAS E OVOS', 'presunto, mussarela, calabresa, ervilha, milho, palmito, ovo, cebola', 74.0],
        ['041', 'ATUM COM PALMITO', 'mussarela, atum, palmito', 81.0],
        ['042', 'ATUM COM CEBOLAS', 'mussarela, atum, cebola', 75.0],
        ['043', 'ALICHE', 'mussarela, aliche', 67.0],
        ['044', 'BACALHAU', 'mussarela, bacalhau, cebola', 78.0],
        ['045', 'CAMARÃO COM CEBOLAS E CATUPIRY', 'mussarela, camarão, cebola, catupiry', 103.0],
        ['046', 'CAMARÃO COM CATUPIRY', 'mussarela, camarão, catupiry', 101.0],
        ['047', 'ZIPITTUS', 'mussarela, lombinho, creme de leite, parmesão', 66.0],
        ['048', 'ZIPITTINHO', 'mussarela, parma, parmesão, cebola', 88.0],
        ['049', 'PRESUNTO ITALIANO C/ MUSSARELA BÚFALA', 'mussarela, parma, tomate seco, mussarela de búfala, rúcula', 95.0],
        ['050', 'FILÉ MIGNON', 'mussarela, filé, champignon, catupiry', 88.0],
        ['051', 'FILÉ MIGNON COM SHITAKE', 'mussarela, shitake, filé, parmesão', 94.0],
        ['052', 'PEPERONE', 'mussarela, peperone, cebola', 84.0],
        ['053', 'PALMITO AOS 3 QUEIJOS', 'presunto picado, parmesão, mussarela, palmito, rodelas de tomate, gorgonzola', 84.0],
        ['054', 'BAIANA', 'mussarela, calabresa moída, pimenta dedo de moça, cebola', 72.0],
        ['055', 'PIZZA DO TALLES', 'mussarela de búfala, alho poró, champignon, peperone, catupiry', 99.0],
        ['056', 'PEITO DE PERU C/ PALMITO', 'peito de peru, palmito, mussarela, champignon, catupiry', 86.0],
        ['057', 'FRANCESA', 'mussarela, catupiry, frango, batata palha', 81.0],
        ['058', 'ALFACE AMERICANA C/ GORGONZOLA', 'mussarela, rodelas de tomate, alface, gorgonzola, alho', 70.0],
        ['059', 'MARGUERITA DE BÚFALA', 'mussarela de búfala, rodela de tomate, parmesão e manjericão', 84.0],
        ['060', 'ATUM COM CATUPIRY E PALMITO', 'mussarela, atum, palmito, catupiry', 89.0],
        ['061', 'A GRANDE PIZZA', 'mussarela, alho, cebola, gorgonzola, rodelas de tomate', 72.0],
        ['062', 'BRÓCOLIS ESPECIAL', 'mussarela, brócolis, alho, bacon, catupiry', 79.0],
        ['063', 'FRANGO ESPECIAL', 'frango, mussarela, palmito, milho, catupiry', 83.0],
        ['064', 'FILÉ MIGNON COM CHEDDAR', 'tomate, filé mignon, cebola ao shoyu, cheddar', 94.0],
        ['065', 'TOMATINE', 'mussarela de búfala, parmesão, tomate morango, manjericão', 76.0],
        ['066', 'FILÉ MIGNON COM FUNGHI', 'tomate, filé mignon, creme de leite, catupiry, funghi, mussarela', 102.0],
        ['067', 'PALMITO COM ALCAPARRAS', 'mussarela, palmito, parmesão, cebola, gorgonzola, alcaparras', 82.0],
        ['068', 'ROMANESCA', 'mussarela, aliche, tomate cereja e parmesão', 79.0],
        ['069', 'CATUPIRY C/ PARMESÃO, CEBOLA E BACON', 'mussarela, catupiry, parmesão, cebola, bacon', 77.0],
        ['070', 'ATUM C/ PIMENTA DEDO DE MOÇA', 'mussarela, atum, rodelas de tomate, palmito, pimenta dedo de moça', 85.0],
        ['071', 'PIZZA CATALANO', 'mussarela, rodelas de tomate, milho, bacon, alho', 67.0],
        ['072', 'ABOBRINHA', 'mussarela, parmesão, abobrinha, cream cheese', 68.0],
        ['073', 'PRESUNTO ITALIANO COM ABOBRINHA', 'parma, mussarela de búfala, parmesão, abobrinha, cream cheese, tomate morango, rúcula', 103.0],
        ['074', 'SHIMEJI', 'mussarela, shimeji, parmesão', 79.0],
        ['075', 'CAMARÃO COM SHIMEJI', 'mussarela, camarão, shimeji, parmesão, catupiry, alho', 106.0],
        ['076', 'FILÉ MIGNON COM SHIMEJI', 'mussarela, filé mignon, shimeji, alho, parmesão, cebolinha', 91.0],
        ['077', 'AQUELA - PIZZA LÉO FRANCHI', 'mussarela, palmito, champignon, bacon, tomate seco, catupiry', 85.0],
        ['078', 'CAPRESE', 'molho especial, mussarela, tomate caqui, mussarela de búfala, manjericão, pesto de azeitonas', 87.0],
        ['079', 'VEGETARIANA', 'mussarela de búfala, tomate morango, alface, rúcula, cebola roxa, azeitona preta, parmesão', 77.0],
        ['080', 'PRESUNTO ITALIANO COM ALHO PORÓ', 'mussarela de búfala, presunto italiano, alho poró, parmesão, azeitona preta', 95.0],
        ['081', 'RICOTTA FRESCA', 'ricota de búfala artesanal, gorgonzola, tomate morango e cebola roxa', 78.0],
        ['082', 'QUATRO FORMAGLIO COM FUNGHI', 'mussarela, catupiry, gorgonzola, provolone e funghi', 104.0],
        ['083', 'CARBONARA', 'mussarela, bacon, ovos, provolone e pimenta dedo de moça', 78.0],
        ['084', 'NAPOLITANA', 'mussarela, rodelas de tomate e parmesão', 64.0],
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
        ['951', 'DOCE DE LEITE COM MORANGO', 'doce de leite, morango, chocolate meio amargo, creme de leite', 50.0],
        ['952', 'BANANA', 'goiabada, mussarela, banana, mel e canela', 47.0],
        ['953', 'BANANA COM CHOCOLATE', 'goiabada, mussarela, banana, canela e chocolate meio amargo', 50.0],
        ['954', 'JOÃO E MARIA', 'raspas de chocolate branco, doce de leite, catupiry e mussarela', 50.0],
        ['955', 'NUTELLA COM CHOCOLATE MEIO AMARGO', 'nutella com chocolate meio amargo', 55.0],
        ['956', 'ROMEU E JULIETA', 'goiabada e mussarela', 45.0],
        ['957', 'BRIGADEIRO', 'brigadeiro com granulado', 50.0],
        ['958', 'MESCLADA', 'chocolate preto e chocolate branco', 50.0],
        ['959', 'NUTELLA COM BANANA', 'nutella, banana, chocolate meio amargo', 58.0],
        ['960', 'NUTELLA COM MORANGO', 'nutella, morango, chocolate meio amargo, creme de leite', 60.0],
        ['961', 'MORANGO COM CHOCOLATE', 'goiabada, morango, mussarela, chocolate meio amargo, creme de leite', 55.0],
        ['962', 'ROCAMBOLE DE DOCE DE LEITE C/ MORANGO', 'doce de leite, nutella, morango, chocolate meio amargo', 68.0],
        ['963', 'MAÇÃ', 'mussarela, maçãs fatiadas com leve toque de leite condensado e canela', 47.0],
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
let taxaACombinar = false; // true quando o bairro do cliente não está na lista

let montagemAtual = {
  catId: null,
  tamanho: 'Grande',
  qtdSabores: 1,
  sabores: [],
  indexEditando: null,
};

// Verifica se a pizzaria está aberta agora (pelo relógio do celular do cliente)
function lojaAberta() {
  if (CONFIG.modoTeste) return true;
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

    // Aviso do calzone: qualquer sabor salgado, mesmo preço da pizza
    if (cat.id === 'salgadas') {
      const aviso = document.createElement('div');
      aviso.className = 'calzone-aviso';
      aviso.innerHTML = '<strong>🥟 Também fazemos CALZONE!</strong> Qualquer sabor de pizza salgada, pelo mesmo preço da pizza. Escolha o sabor normalmente e escreva <strong>"quero em calzone"</strong> nas observações do pedido.';
      menu.appendChild(aviso);
    }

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
        btnP.onclick = () => iniciarMontagemPizza(cat.id, cod, nome, precoG, 'Pequena');
        optsEl.appendChild(btnP);
      } else if (cat.id === 'bordas') {
        // A borda é escolhida junto com a pizza, na janela de montar
        optsEl.innerHTML = `<span class="borda-info">${R(precoG)} · escolha ao montar sua pizza</span>`;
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

  const outro = document.createElement('option');
  outro.value = 'outro';
  outro.textContent = '📍 Meu bairro não está na lista (taxa a combinar)';
  selectBairro.appendChild(outro);
}

function alternarTipoEntrega() {
  const tipo = $('tipo-entrega').value;
  const boxBairro = $('box-bairro');
  const campoEnd = $('end');

  if (tipo === 'retirada') {
    boxBairro.style.display = 'none';
    taxaEntrega = 0.0;
    taxaACombinar = false;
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

// Marca um campo obrigatório que ficou faltando (borda vermelha + aviso embaixo)
function marcarErro(id, texto) {
  const campo = $(id);
  if (!campo) return;
  campo.classList.add('campo-erro');
  const aviso = document.createElement('div');
  aviso.className = 'aviso-erro';
  aviso.dataset.para = id;
  aviso.textContent = '⚠️ ' + texto;
  campo.insertAdjacentElement('afterend', aviso);
}

function limparErro(id) {
  const campo = $(id);
  if (campo) campo.classList.remove('campo-erro');
  document.querySelectorAll(`.aviso-erro[data-para="${id}"]`).forEach((el) => el.remove());
}

function limparErros() {
  document.querySelectorAll('.campo-erro').forEach((el) => el.classList.remove('campo-erro'));
  document.querySelectorAll('.aviso-erro').forEach((el) => el.remove());
}

// Some o aviso assim que o cliente mexe no campo
['cli', 'end', 'select-bairro', 'bairro-outro', 'pagamento', 'troco'].forEach((id) => {
  const campo = $(id);
  if (!campo) return;
  campo.addEventListener('input', () => limparErro(id));
  campo.addEventListener('change', () => limparErro(id));
});

// Deixa o texto sem acento e em minúsculas, para comparar nomes de bairro
function normalizar(txt) {
  return txt.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
}

// Distância entre duas palavras (quantas letras trocar), para achar erros de digitação
function distancia(a, b) {
  const m = [];
  for (let i = 0; i <= a.length; i++) m[i] = [i];
  for (let j = 0; j <= b.length; j++) m[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return m[a.length][b.length];
}

// Procura na lista bairros parecidos com o que o cliente digitou.
// Palavras comuns (jardim, vila, são...) valem pouco, para não sugerir bairros só por elas.
const PALAVRAS_COMUNS = ['jardim', 'jd', 'vila', 'vl', 'residencial', 'parque', 'portal', 'sao', 'santa', 'santo', 'bairro', 'dos', 'das', 'de', 'do', 'da'];

function bairrosParecidos(digitado) {
  const q = normalizar(digitado);
  if (q.length < 3) return [];
  const palavrasQ = q.split(' ').filter((w) => w.length >= 3 && !PALAVRAS_COMUNS.includes(w));

  const pontuados = CONFIG.bairros.map((b) => {
    const n = normalizar(b.nome);
    if (n === q) return { b, pontos: 100 };
    let pontos = n.includes(q) || q.includes(n) ? 50 : 0;
    const palavrasN = n.split(' ').filter((w) => !PALAVRAS_COMUNS.includes(w));
    palavrasQ.forEach((wq) => {
      let melhor = 0;
      palavrasN.forEach((wn) => {
        if (wn === wq) melhor = Math.max(melhor, 20);
        else if (wn.length >= 3 && wn.startsWith(wq)) melhor = Math.max(melhor, 15);
        else {
          const dist = distancia(wq, wn);
          const limite = wq.length >= 6 ? 2 : 1;
          if (dist <= limite) melhor = Math.max(melhor, 12 - dist * 2);
        }
      });
      pontos += melhor;
    });
    return { b, pontos };
  });

  const achados = pontuados.filter((x) => x.pontos > 0).sort((x, y) => y.pontos - x.pontos);
  if (!achados.length) return [];
  const melhor = achados[0].pontos;
  return achados.filter((x) => x.pontos >= melhor * 0.6).slice(0, 4).map((x) => x.b);
}

function mostrarSugestoesBairro() {
  const box = $('sugestoes-bairro');
  const achados = bairrosParecidos($('bairro-outro').value);
  if (!achados.length) {
    box.hidden = true;
    box.innerHTML = '';
    return;
  }
  box.hidden = false;
  box.innerHTML = '<p>Seu bairro é algum destes? Toque para escolher:</p>';
  achados.forEach((b) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = `${b.nome} (+${R(calcularTaxaBairro(b))})`;
    btn.onclick = () => escolherBairroDaLista(b.nome);
    box.appendChild(btn);
  });
}

function escolherBairroDaLista(nome) {
  const sb = $('select-bairro');
  for (let i = 0; i < sb.options.length; i++) {
    if (sb.options[i].dataset.nome === nome) sb.selectedIndex = i;
  }
  $('bairro-outro').value = '';
  $('sugestoes-bairro').hidden = true;
  limparErro('bairro-outro');
  limparErro('select-bairro');
  atualizarTaxaPorBairro();
}

function atualizarTaxaPorBairro() {
  const selectBairro = $('select-bairro');
  const campoOutro = $('bairro-outro');
  const outro = selectBairro && selectBairro.value === 'outro';
  campoOutro.style.display = outro ? 'block' : 'none';
  if (outro) mostrarSugestoesBairro();
  else $('sugestoes-bairro').hidden = true;
  taxaACombinar = outro;

  if (outro) {
    // Bairro fora da lista: o cliente digita o nome e a pizzaria combina a taxa pelo WhatsApp
    taxaEntrega = 0.0;
    bairroSelecionado = campoOutro.value.trim() || null;
    $('end').placeholder = 'Rua, Número e Complemento';
  } else if (selectBairro && selectBairro.selectedIndex > 0) {
    taxaEntrega = parseFloat(selectBairro.value);
    bairroSelecionado = selectBairro.options[selectBairro.selectedIndex].dataset.nome;
    $('end').placeholder = bairroSelecionado === 'Zona Rural'
      ? 'Sítio/estrada e ponto de referência (ex: Sítio Boa Vista, estrada do ...)'
      : 'Rua, Número e Complemento';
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
    borda: null,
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
      ${montagemAtual.tamanho === 'Pequena' ? '' : `
      <p style="font-size:0.85rem; color:#6a584d; margin-bottom:12px;">Escolha quantos sabores sua pizza ${montagemAtual.tamanho} vai ter:</p>
      
      <div class="opts" style="margin-bottom:16px;">
        <button type="button" class="${montagemAtual.qtdSabores === 1 ? 'active-fracao' : ''}" onclick="mudarQtdSabores(1)">1 Sabor (Inteira)</button>
        <button type="button" class="${montagemAtual.qtdSabores === 2 ? 'active-fracao' : ''}" onclick="mudarQtdSabores(2)">2 Sabores (1/2)</button>
        <button type="button" class="${montagemAtual.qtdSabores === 3 ? 'active-fracao' : ''}" onclick="mudarQtdSabores(3)">3 Sabores (1/3)</button>
      </div>`}

      <div id="lista-sabores-container">${saboresHtml}</div>

      <div class="sabor-row">
        <label for="select-borda"><strong>🧀 Borda recheada:</strong></label>
        <select id="select-borda" class="select-borda" onchange="mudarBorda(this.value)">
          <option value="">Sem borda</option>
          ${listaBordas()
            .map(([c, n, d, p]) => `<option value="${c}" ${montagemAtual.borda && montagemAtual.borda[0] === c ? 'selected' : ''}>${n} (+${R(p)})</option>`)
            .join('')}
        </select>
      </div>

      <div style="margin: 16px 0; font-weight:800; font-size:1.1rem; text-align:center; color:var(--green);" id="preview-preco">
        Preço calculado: ${R(precoPizzaComBorda())}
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
  const categoriasPizza = ['salgadas', 'doces'].map((id) => CONFIG.categorias.find((c) => c.id === id));
  // A lista abre na aba da pizza que o cliente começou a montar
  let abaAtual = montagemAtual.catId === 'doces' ? 'doces' : 'salgadas';

  picker.innerHTML = `
    <div class="sheet picker-sheet" role="dialog" aria-label="Escolher sabor ${idx + 1}">
      <h2>Escolha o sabor ${idx + 1}</h2>
      <input type="text" class="picker-busca" placeholder="🔍 Buscar sabor ou ingrediente (ex: bacon)">
      <div class="picker-abas" role="tablist">
        ${categoriasPizza
          .map((cat) => `<button type="button" role="tab" class="picker-aba" data-cat="${cat.id}">${cat.id === 'doces' ? '🍫 Doces' : '🍕 Salgadas'}</button>`)
          .join('')}
      </div>
      <div class="picker-lista">
        ${categoriasPizza
          .map((cat) =>
            `<h3 class="picker-cat" data-cat="${cat.id}">${cat.nome}</h3>` +
            cat.itens
              .map(([c, n, d, p]) => `
                <button type="button" class="picker-item${c === atual ? ' atual' : ''}" data-cat="${cat.id}" data-cod="${c}" data-busca="${`${c} ${n} ${d}`.toLowerCase()}">
                  <span class="pi-topo"><strong>#${c} ${n}</strong><span class="pi-preco">${R(p)}</span></span>
                  <span class="pi-desc">${d}</span>
                </button>`)
              .join('')
          )
          .join('')}
        <p class="picker-vazio" hidden>Nenhum sabor encontrado.</p>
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
  const lista = picker.querySelector('.picker-lista');

  // Mostra a aba escolhida. Com algo digitado na busca, procura nas duas categorias.
  const filtrar = () => {
    const q = busca.value.toLowerCase().trim();
    let algum = false;
    picker.querySelectorAll('.picker-item').forEach((el) => {
      const mostra = q ? el.dataset.busca.includes(q) : el.dataset.cat === abaAtual;
      el.style.display = mostra ? '' : 'none';
      if (mostra) algum = true;
    });
    picker.querySelectorAll('.picker-cat').forEach((h) => {
      const temItem = [...picker.querySelectorAll(`.picker-item[data-cat="${h.dataset.cat}"]`)].some((el) => el.style.display !== 'none');
      // Sem busca, o título da categoria some (a aba já diz qual é)
      h.style.display = q && temItem ? '' : 'none';
    });
    picker.querySelectorAll('.picker-aba').forEach((t) => {
      const on = !q && t.dataset.cat === abaAtual;
      t.classList.toggle('on', on);
      t.setAttribute('aria-selected', on);
    });
    picker.querySelector('.picker-vazio').hidden = algum;
  };

  picker.querySelectorAll('.picker-aba').forEach((t) => {
    t.onclick = () => {
      abaAtual = t.dataset.cat;
      busca.value = '';
      filtrar();
      lista.scrollTop = 0;
    };
  });
  busca.oninput = filtrar;

  filtrar();
  picker.classList.add('show');
  const sel = picker.querySelector('.picker-item.atual');
  if (sel && sel.style.display !== 'none') sel.scrollIntoView({ block: 'center' });
}

function mudarQtdSabores(qtd) {
  montagemAtual.qtdSabores = qtd;
  while (montagemAtual.sabores.length < qtd) {
    montagemAtual.sabores.push(montagemAtual.sabores[0]);
  }
  montagemAtual.sabores = montagemAtual.sabores.slice(0, qtd);
  renderizarConteudoModalFracao();
}

function listaBordas() {
  const cat = CONFIG.categorias.find((c) => c.id === 'bordas');
  return cat ? cat.itens : [];
}

function mudarBorda(cod) {
  const b = listaBordas().find((x) => x[0] === cod);
  montagemAtual.borda = b ? [b[0], b[1], b[3]] : null;
  $('preview-preco').textContent = 'Preço calculado: ' + R(precoPizzaComBorda());
}

function precoPizzaComBorda() {
  return calcularPrecoAtual() + (montagemAtual.borda ? montagemAtual.borda[2] : 0);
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
  const precoFinal = precoPizzaComBorda();
  const nomesSabores = montagemAtual.sabores.map((s) => `#${s[0]} ${s[1]}`).join(' / ');
  const borda = montagemAtual.borda;
  const nomeCompleto =
    montagemAtual.sabores.length > 1
      ? `Pizza ${montagemAtual.tamanho} (${montagemAtual.sabores.length} Sabores: ${nomesSabores})`
      : `Pizza ${montagemAtual.tamanho} (${nomesSabores})`;
  const nomeFinal = borda ? `${nomeCompleto} + ${borda[1]}` : nomeCompleto;

  // Ao editar, mantém a quantidade que o cliente já tinha escolhido
  let qtdAnterior = 1;
  if (montagemAtual.indexEditando && cart[montagemAtual.indexEditando]) {
    qtdAnterior = cart[montagemAtual.indexEditando].q;
    delete cart[montagemAtual.indexEditando];
  }

  const chaveCarrinho = `${montagemAtual.catId}|${montagemAtual.tamanho}|${nomesSabores}|${borda ? borda[0] : 'sem-borda'}`;
  if (!cart[chaveCarrinho]) {
    cart[chaveCarrinho] = {
      nome: nomeFinal,
      tam: montagemAtual.tamanho,
      preco: precoFinal,
      q: 0,
      isPizzaFracionada: true,
      catId: montagemAtual.catId,
      saboresOriginais: [...montagemAtual.sabores],
      borda: borda,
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
      borda: item.borda || null,
      indexEditando: k,
    };
    abrirModalFracao();
  }
}

// ---- Guardar carrinho e dados do cliente no próprio celular (localStorage) ----
const CHAVE_CARRINHO = 'zipittus_carrinho';
const CHAVE_CLIENTE = 'zipittus_cliente';
const VALIDADE_CARRINHO = 12 * 60 * 60 * 1000; // carrinho guardado por até 12 horas

function salvarCarrinho() {
  try {
    localStorage.setItem(CHAVE_CARRINHO, JSON.stringify({ quando: Date.now(), itens: cart }));
  } catch (e) {}
}

function restaurarCarrinho() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_CARRINHO));
    if (!salvo || Date.now() - salvo.quando > VALIDADE_CARRINHO) return;
    Object.assign(cart, salvo.itens || {});
  } catch (e) {}
}

function salvarCliente() {
  try {
    const sb = $('select-bairro');
    localStorage.setItem(
      CHAVE_CLIENTE,
      JSON.stringify({
        nome: $('cli').value.trim(),
        endereco: $('end').value.trim(),
        tipo: $('tipo-entrega').value,
        bairro: sb.value === 'outro' ? 'outro' : (sb.options[sb.selectedIndex] || {}).dataset?.nome || '',
        bairroOutro: $('bairro-outro').value.trim(),
      })
    );
  } catch (e) {}
}

function restaurarCliente() {
  let c = null;
  try {
    c = JSON.parse(localStorage.getItem(CHAVE_CLIENTE));
  } catch (e) {}
  if (!c) return;
  $('cli').value = c.nome || '';
  $('end').value = c.endereco || '';
  $('tipo-entrega').value = c.tipo === 'retirada' ? 'retirada' : 'entrega';
  const sb = $('select-bairro');
  if (c.bairro === 'outro') {
    sb.value = 'outro';
    $('bairro-outro').value = c.bairroOutro || '';
  } else if (c.bairro) {
    for (let i = 0; i < sb.options.length; i++) {
      if (sb.options[i].dataset.nome === c.bairro) sb.selectedIndex = i;
    }
  }
  alternarTipoEntrega();
  // o endereço salvo pode ter sido apagado pelo placeholder da retirada; recoloca
  $('end').value = c.endereco || '';
}

function updateCart() {
  const keys = Object.keys(cart);
  const totalQtd = keys.reduce((s, k) => s + cart[k].q, 0);
  const subtotalVal = keys.reduce((s, k) => s + cart[k].q * cart[k].preco, 0);
  const totalVal = subtotalVal > 0 ? subtotalVal + taxaEntrega : 0;

  $('bar').classList.toggle('show', totalQtd > 0);
  $('qtd').textContent = `Ver pedido (${totalQtd} ${totalQtd === 1 ? 'item' : 'itens'})`;
  $('sub').textContent = R(subtotalVal);
  const tipoAtual = $('tipo-entrega') ? $('tipo-entrega').value : 'entrega';
  $('total').textContent = taxaACombinar && tipoAtual === 'entrega' && subtotalVal > 0 ? R(totalVal) + ' + entrega' : R(totalVal);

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
        botaoEditar = `<button type="button" onclick="editarItemCarrinho('${k}')" style="background:none; border:none; color:var(--green); font-size:0.75rem; font-weight:800; cursor:pointer; padding:0; margin-top:2px;">✏️ Editar pizza</button>`;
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
      rowTaxa.innerHTML = `<div><strong>🛵 Taxa de Entrega (${bairroSelecionado || 'Selecione o Bairro'})</strong></div><div style="font-weight:800; color:var(--red); white-space:nowrap;">${taxaACombinar ? 'a combinar' : R(taxaEntrega)}</div>`;
    }
    lista.appendChild(rowTaxa);
  }

  if (totalQtd === 0) {
    $('veil').classList.remove('show');
  }

  salvarCarrinho();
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

  // Confere todos os campos obrigatórios de uma vez e marca em vermelho o que falta
  limparErros();
  const erros = [];
  if (!nome) erros.push(['cli', 'Preencha seu nome']);

  if (tipo === 'entrega') {
    if (taxaACombinar) {
      if (!bairroSelecionado) erros.push(['bairro-outro', 'Digite o nome do seu bairro']);
    } else if (!bairroSelecionado) {
      erros.push(['select-bairro', 'Escolha seu bairro']);
    }
    if (!end) erros.push(['end', 'Preencha o endereço de entrega']);
  }

  if (!pagamento) erros.push(['pagamento', 'Escolha a forma de pagamento']);

  // Confere o troco (o campo só aceita números inteiros, ex: 100)
  const totalPedido = keys.reduce((t, k) => t + cart[k].q * cart[k].preco, 0) + taxaEntrega;
  let trocoPara = null;
  if (pagamento === 'Dinheiro' && trocoTexto) {
    trocoPara = parseInt(trocoTexto.replace(/\D/g, ''), 10);
    if (isNaN(trocoPara) || trocoPara < totalPedido) {
      erros.push(['troco', 'O troco precisa ser maior que o total (' + R(totalPedido) + ')']);
    }
  }

  if (erros.length) {
    erros.forEach(([id, texto]) => marcarErro(id, texto));
    const primeiro = $(erros[0][0]);
    primeiro.scrollIntoView({ behavior: 'smooth', block: 'center' });
    primeiro.focus({ preventScroll: true });
    return;
  }

  let subtotal = 0;
  let msg = `*NOVO PEDIDO - ZIPITTUS PIZZARIA*\n\n`;
  msg += `*Cliente:* ${nome}\n`;

  if (tipo === 'retirada') {
    msg += `*Tipo:* Retirada no Balcão (Sem taxa)\n`;
  } else {
    msg += `*Endereço:* ${end}\n`;
    msg += taxaACombinar
      ? `*Bairro:* ${bairroSelecionado} ⚠️ (não cadastrado - taxa a confirmar)\n`
      : `*Bairro:* ${bairroSelecionado}\n`;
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
    msg += taxaACombinar
      ? `Taxa de Entrega (${bairroSelecionado}): A COMBINAR\n`
      : `Taxa de Entrega (${bairroSelecionado}): ${R(taxaEntrega)}\n`;
  }

  msg += taxaACombinar && tipo === 'entrega'
    ? `*TOTAL: ${R(totalGeral)} + taxa de entrega a combinar*\n\n`
    : `*TOTAL GERAL: ${R(totalGeral)}*\n\n`;
  msg += `*Pagamento:* ${pagamento}\n`;
  if (pagamento === 'Dinheiro') {
    if (trocoPara && taxaACombinar && tipo === 'entrega') {
      msg += `*Troco para:* ${R(trocoPara)} (calcular depois de combinar a entrega)\n`;
    } else {
      msg += trocoPara ? `*Troco para:* ${R(trocoPara)} (levar ${R(trocoPara - totalGeral)} de troco)\n` : `*Troco:* não precisa\n`;
    }
  }

  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;

  // Guarda nome, endereço e bairro para o próximo pedido
  salvarCliente();

  // 1. Abre a conversa no WhatsApp
  window.open(url, '_blank');

  // 2. Limpa os itens do carrinho
  Object.keys(cart).forEach((k) => delete cart[k]);

  // 3. Limpa os campos do formulário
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
  restaurarCarrinho(); // primeiro o carrinho, para não ser apagado ao restaurar o bairro
  restaurarCliente();
  updateCart();
  CONFIG.categorias.forEach((cat) => {
    const el = $('cat-' + cat.id);
    if (el) io.observe(el);
  });
};

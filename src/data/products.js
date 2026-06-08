export const categories = [
  { id: 'all', name: 'Todos' },
  { id: 'vinilicos', name: 'Pisos Vinílicos' },
  { id: 'laminados', name: 'Pisos Laminados' },
  { id: 'porcelanatos', name: 'Porcelanatos' },
  { id: 'rodapes', name: 'Rodapés' }
];

export const products = [
  // Pisos Vinílicos
  {
    id: 'vin-1',
    name: 'Piso Vinílico Click Barcelona',
    category: 'vinilicos',
    description: 'Piso vinílico premium com sistema de encaixe Click. Ideal para áreas residenciais e comerciais de tráfego médio.',
    specs: {
      espessura: '4.2mm',
      capa_protecao: '0.3mm',
      instalacao: 'Click (Sem Cola)',
      resistencia: 'Tráfego Residencial Pesado / Comercial Moderado',
      garantia: '15 anos'
    },
    image: '/src/assets/piso_vinilico_1.webp'
  },
  {
    id: 'vin-2',
    name: 'Piso Vinílico Cola Madri',
    category: 'vinilicos',
    description: 'Visual amadeirado clássico com fixação colada. Altíssima durabilidade e excelente conforto térmico e acústico.',
    specs: {
      espessura: '2mm',
      capa_protecao: '0.2mm',
      instalacao: 'Colado',
      resistencia: 'Tráfego Residencial Geral',
      garantia: '10 anos'
    },
    image: '/src/assets/piso_vinilico_2.webp'
  },
  {
    id: 'vin-3',
    name: 'Piso Vinílico Click Sevilha',
    category: 'vinilicos',
    description: 'Tom cinza moderno, ideal para decorações contemporâneas e industriais. 100% resistente à água.',
    specs: {
      espessura: '4mm',
      capa_protecao: '0.3mm',
      instalacao: 'Click',
      resistencia: 'Residencial Pesado',
      garantia: '15 anos'
    },
    image: '/src/assets/piso_vinilico_3.webp'
  },

  // Pisos Laminados
  {
    id: 'lam-1',
    name: 'Piso Laminado Carvalho Imperial',
    category: 'laminados',
    description: 'Estética clássica de madeira natural com veios realistas. Sistema de encaixe Click com proteção contra umidade.',
    specs: {
      espessura: '7mm',
      instalacao: 'Super Click',
      resistencia: 'AC3 - Residencial Geral',
      garantia: '12 anos',
      marca: 'Eucafloor'
    },
    image: '/src/assets/piso_laminado_1.webp'
  },
  {
    id: 'lam-2',
    name: 'Piso Laminado Nogueira Rustica',
    category: 'laminados',
    description: 'Textura rústica marcante com tons terrosos profundos. Excelente resistência a riscos e manchas.',
    specs: {
      espessura: '8mm',
      instalacao: 'Click Premium',
      resistencia: 'AC4 - Comercial Médio',
      garantia: '16 anos',
      marca: 'Durafloor'
    },
    image: '/src/assets/piso_laminado_2.webp'
  },

  // Porcelanatos
  {
    id: 'por-1',
    name: 'Porcelanato Polido Carrara',
    category: 'porcelanatos',
    description: 'Efeito mármore carrara de alto brilho. Transmite sofisticação e amplitude para salas e quartos.',
    specs: {
      dimensoes: '80x80cm',
      acabamento: 'Polido / Retificado',
      junta_minima: '1.5mm',
      local_uso: 'Piso e Parede interno',
      garantia: '5 anos'
    },
    image: '/src/assets/porcelanato_1.webp'
  },
  {
    id: 'por-2',
    name: 'Porcelanato Acetinado Cimento Queimado',
    category: 'porcelanatos',
    description: 'Acabamento acetinado mate que imita cimento queimado. Perfeito para áreas de alto tráfego e cozinhas.',
    specs: {
      dimensoes: '90x90cm',
      acabamento: 'Acetinado / Retificado',
      junta_minima: '1.5mm',
      local_uso: 'Áreas internas e externas cobertas',
      garantia: '5 anos'
    },
    image: '/src/assets/porcelanato_2.webp'
  },

  // Rodapés
  {
    id: 'rod-1',
    name: 'Rodapé Poliestireno Branco Liso 10cm',
    category: 'rodapes',
    description: 'Rodapé moderno e resistente à água e cupins. Possui canal interno para passagem de fios.',
    specs: {
      altura: '10cm',
      material: 'Poliestireno (EPS)',
      acabamento: 'Branco Pré-pintado',
      comprimento_barra: '2.40m',
      marca: 'Santa Luzia'
    },
    image: '/src/assets/rodape_1.webp'
  },
  {
    id: 'rod-2',
    name: 'Rodapé Poliestireno Frisado 15cm',
    category: 'rodapes',
    description: 'Modelo imponente com friso decorativo superior. Ideal para valorizar o ambiente e combinar com portas brancas.',
    specs: {
      altura: '15cm',
      material: 'Poliestireno',
      acabamento: 'Branco Laca',
      comprimento_barra: '2.40m',
      marca: 'Gart'
    },
    image: '/src/assets/rodape_2.webp'
  }
];

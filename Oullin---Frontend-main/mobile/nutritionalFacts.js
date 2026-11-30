const RAW_NUTRITIONAL_FACTS = {
  'batata-frita': ['150 g', 410, '48 g', '1 g', '5 g', '22 g', '4 g', '4 g', '320 mg'],
  'berinjela-recheada': ['280 g', 310, '18 g', '6 g', '22 g', '16 g', '7 g', '7 g', '460 mg'],
  'bolo-chocolate-com-biscoito': ['120 g', 460, '62 g', '38 g', '6 g', '21 g', '11 g', '3 g', '240 mg'],
  'bolo-chocolate-com-frutas': ['130 g', 390, '56 g', '34 g', '5 g', '16 g', '8 g', '4 g', '190 mg'],
  'bolo-de-chocolate': ['100 g', 370, '52 g', '32 g', '5 g', '16 g', '7 g', '3 g', '210 mg'],
  'brigadeiro-com-granulado': ['30 g', 115, '17 g', '14 g', '2 g', '4,5 g', '2,5 g', '0,5 g', '35 mg'],
  brigadeiro: ['30 g', 105, '15 g', '13 g', '2 g', '4 g', '2,5 g', '0,5 g', '30 mg'],
  'carne-grelhada-com-pure': ['350 g', 490, '34 g', '3 g', '38 g', '22 g', '9 g', '4 g', '520 mg'],
  'hamburguer-artesanal': ['280 g', 640, '44 g', '7 g', '36 g', '35 g', '14 g', '3 g', '890 mg'],
  'macarrao-com-tomate-e-manjericao': ['320 g', 420, '68 g', '8 g', '13 g', '10 g', '2 g', '5 g', '440 mg'],
  'marmita-frango-ao-molho': ['350 g', 460, '48 g', '4 g', '35 g', '14 g', '3,5 g', '5 g', '510 mg'],
  'marmita-frango-com-arroz': ['350 g', 450, '52 g', '2 g', '36 g', '10 g', '2,5 g', '4 g', '460 mg'],
  'marmita-frango-com-queijo': ['350 g', 520, '44 g', '3 g', '40 g', '20 g', '9 g', '4 g', '580 mg'],
  'marmita-frango-parmegiana': ['380 g', 630, '54 g', '6 g', '42 g', '27 g', '11 g', '4 g', '740 mg'],
  'mesa-restaurante': ['450 g', 680, '64 g', '6 g', '42 g', '28 g', '9 g', '7 g', '790 mg'],
  'panetone-de-chocolate': ['80 g', 310, '44 g', '22 g', '5 g', '12 g', '6 g', '2 g', '180 mg'],
  'pastel-de-carne': ['120 g', 340, '32 g', '2 g', '14 g', '17 g', '5 g', '2 g', '430 mg'],
  'peixe-ao-molho-de-tomate': ['320 g', 360, '18 g', '6 g', '36 g', '15 g', '3 g', '4 g', '480 mg'],
  'pessego-assado': ['150 g', 135, '31 g', '26 g', '1,5 g', '0,5 g', '0 g', '3 g', '15 mg'],
  'pizza-marguerita': ['220 g', 510, '58 g', '5 g', '22 g', '21 g', '10 g', '3 g', '820 mg'],
  'pizza-napolitana': ['220 g', 530, '57 g', '6 g', '24 g', '23 g', '11 g', '3 g', '880 mg'],
  'refrigerante-cola-zero': ['350 ml', 0, '0 g', '0 g', '0 g', '0 g', '0 g', '0 g', '35 mg'],
  'refrigerante-cola': ['350 ml', 149, '37 g', '37 g', '0 g', '0 g', '0 g', '0 g', '18 mg'],
  'rocambole-chocolate-com-morango': ['110 g', 340, '48 g', '30 g', '5 g', '14 g', '7 g', '2,5 g', '160 mg'],
  'rocambole-de-frango': ['180 g', 380, '12 g', '2 g', '34 g', '21 g', '8 g', '1,5 g', '540 mg'],
  'rocambole-de-goiabada': ['100 g', 320, '62 g', '42 g', '4 g', '6 g', '2,5 g', '2 g', '140 mg'],
  'salada-com-frango-grelhado': ['300 g', 290, '14 g', '4 g', '34 g', '11 g', '2,5 g', '6 g', '390 mg'],
};

const NUTRIENT_LABELS = [
  'Porção',
  'Valor energético',
  'Carboidratos',
  'Açúcares totais',
  'Proteínas',
  'Gorduras totais',
  'Gorduras saturadas',
  'Fibra alimentar',
  'Sódio',
];

export const NUTRITIONAL_FACTS = Object.fromEntries(
  Object.entries(RAW_NUTRITIONAL_FACTS).map(([key, values]) => [
    key,
    Object.fromEntries(NUTRIENT_LABELS.map((label, index) => [
      label,
      index === 1 ? `${values[index]} kcal` : values[index],
    ])),
  ]),
);

export type SiteProduct = {
  _id: string;
  name: string;
  description: string;
  category?: string;
  image: string;
};

export const chemicalProductsFallback: SiteProduct[] = [
  {
    _id: 'chem-caustic-soda',
    name: 'Caustic Soda',
    description: 'Industrial-grade caustic soda for chemical processing and manufacturing applications.',
    category: 'Chemicals',
    image: '/images/products/caustic-soda.jpg',
  },
  {
    _id: 'chem-citric-acid',
    name: 'Citric Acid',
    description: 'High-purity citric acid suitable for pharma, food, and industrial formulations.',
    category: 'Chemicals',
    image: '/images/products/citric-acid.jpg',
  },
  {
    _id: 'chem-cyclohexanone',
    name: 'Cyclohexanone',
    description: 'Solvent-grade cyclohexanone widely used in paint, coating, and polymer industries.',
    category: 'Solvents',
    image: '/images/products/cyclohexanone.jpg',
  },
  {
    _id: 'chem-glycerine',
    name: 'Glycerine',
    description: 'Refined glycerine for pharmaceutical, personal care, and industrial use.',
    category: 'Chemicals',
    image: '/images/products/glycerine.jpg',
  },
  {
    _id: 'chem-titanium-dioxide',
    name: 'Titanium Dioxide',
    description: 'Premium TiO₂ pigment for paint, coatings, and specialty applications.',
    category: 'Pigments',
    image: '/images/products/titanium-dioxide.jpg',
  },
  {
    _id: 'chem-toluene',
    name: 'Toluene',
    description: 'Industrial toluene solvent for coatings, adhesives, and chemical synthesis.',
    category: 'Solvents',
    image: '/images/products/toluene.jpg',
  },
];

export const industrialProductsFallback: SiteProduct[] = [
  {
    _id: 'ind-sealan',
    name: 'Sealan Chemical',
    description: 'Reliable waterproofing chemical solution for construction and industrial sealing.',
    image: '/images/products/sealan-chemical.jpg',
  },
  {
    _id: 'ind-almonds',
    name: 'Premium Almonds',
    description: 'Carefully sourced almonds selected for grade consistency and freshness.',
    image: '/images/products/almonds.jpg',
  },
  {
    _id: 'ind-cashews',
    name: 'Cashews',
    description: 'Premium cashews for wholesale and institutional distribution.',
    image: '/images/products/cashews.jpg',
  },
  {
    _id: 'ind-pista',
    name: 'Pistachios',
    description: 'High-quality pistachios packed for commercial and retail supply chains.',
    image: '/images/products/pista.jpg',
  },
  {
    _id: 'ind-walnuts',
    name: 'Walnuts',
    description: 'Premium walnuts sourced for taste, texture, and reliable grading.',
    image: '/images/products/walnuts.jpg',
  },
  {
    _id: 'ind-raisins',
    name: 'Raisins',
    description: 'Quality raisins suitable for food manufacturing and wholesale trade.',
    image: '/images/products/raisins.jpg',
  },
  {
    _id: 'ind-rcn',
    name: 'Raw Cashew Nuts (RCN)',
    description: 'Raw cashew nuts for processing partners and industrial buyers.',
    image: '/images/products/rcn.jpg',
  },
];

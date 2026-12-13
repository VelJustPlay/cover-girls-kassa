// Preise in Cent. Grundlage: Preisliste „The Cover Girls – It's Christmas“.
export const categories = [
  { id: 'alle', name: 'Alle' },
  { id: 'alkoholfrei', name: 'Alkoholfrei' },
  { id: 'bier', name: 'Bier & Radler' },
  { id: 'wein', name: 'Wein' },
  { id: 'speisen', name: 'Speisen' }
];

export const articles = [
  { id: 'mineral', name: 'Mineral prickelnd / still', category: 'alkoholfrei', price: 250, note: '0,5 l · Flasche' },
  { id: 'soft-drinks', name: 'Soft Drinks', category: 'alkoholfrei', price: 100, note: 'Cola, Cola Zero, Orangenkeli, Apfelsaft gespr. · 0,5 l' },

  { id: 'bier', name: 'Bier', category: 'bier', price: 100, note: '0,33 l · Flasche' },
  { id: 'bier-alkoholfrei', name: 'Bier alkoholfrei', category: 'bier', price: 100, note: '0,33 l · Flasche' },
  { id: 'radler', name: 'Radler', category: 'bier', price: 100, note: '0,33 l · Flasche' },
  { id: 'radler-alkoholfrei', name: 'Radler alkoholfrei', category: 'bier', price: 100, note: '0,33 l · Flasche' },

  { id: 'gespritzter', name: 'Gespritzter', category: 'wein', price: 350, note: '0,25 l · Glas' },
  { id: 'prosecco', name: 'Prosecco', category: 'wein', price: 350, note: '0,1 l · Glas' },

  { id: 'brezen', name: 'Brezen', category: 'speisen', price: 200, note: 'Stück' }
];

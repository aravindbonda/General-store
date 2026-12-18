const productRows = [
  ['sona-masoori-rice', 'Sona Masoori Rice', 'Rice', 65, 'kg', 'Light, fragrant everyday rice.'],
  ['basmati-rice', 'Basmati Rice', 'Rice', 120, 'kg', 'Long grain rice with a delicate aroma.'],
  ['brown-rice', 'Brown Rice', 'Rice', 85, 'kg', 'Wholesome whole grain rice.'],
  ['toor-dal', 'Toor Dal', 'Pulses', 120, 'kg', 'A pantry staple for comforting dals.'],
  ['moong-dal', 'Moong Dal', 'Pulses', 110, 'kg', 'Mild, versatile yellow lentils.'],
  ['chana-dal', 'Chana Dal', 'Pulses', 90, 'kg', 'Split Bengal gram with a hearty bite.'],
  ['urad-dal', 'Urad Dal', 'Pulses', 115, 'kg', 'Perfect for idli, dosa and dal makhani.'],
  ['chilli-powder', 'Chilli Powder', 'Spices', 180, 'kg', 'Bright, flavourful ground red chilli.'],
  ['turmeric-powder', 'Turmeric Powder', 'Spices', 160, 'kg', 'Aromatic turmeric for everyday cooking.'],
  ['coriander-powder', 'Coriander Powder', 'Spices', 140, 'kg', 'Freshly ground coriander seeds.'],
  ['cumin-seeds', 'Cumin Seeds', 'Spices', 260, 'kg', 'Earthy whole cumin for tempering.'],
  ['groundnut-oil', 'Groundnut Oil', 'Oils', 180, 'litre', 'Rich cooking oil with a nutty aroma.'],
  ['sunflower-oil', 'Sunflower Oil', 'Oils', 150, 'litre', 'Light everyday cooking oil.'],
  ['coconut-oil', 'Coconut Oil', 'Oils', 210, 'litre', 'Pure coconut oil for kitchen and home.'],
  ['wheat-flour', 'Wheat Flour', 'Flour', 48, 'kg', 'Fine atta for soft rotis.'],
  ['ragi-flour', 'Ragi Flour', 'Flour', 70, 'kg', 'Nutritious finger millet flour.'],
  ['rice-flour', 'Rice Flour', 'Flour', 55, 'kg', 'Fine rice flour for traditional recipes.'],
  ['sugar', 'Sugar', 'Essentials', 45, 'kg', 'Clean, fine-grain everyday sugar.'],
  ['jaggery', 'Jaggery', 'Essentials', 75, 'kg', 'Traditional unrefined sweetness.'],
  ['salt', 'Salt', 'Essentials', 22, 'kg', 'Everyday cooking salt.'],
];

export const products = productRows.map(([id, name, category, price, sellingUnit, description]) => ({
  id, name, category, price, sellingUnit, description,
  image: `/assets/products/${category.toLowerCase()}/${id}.png`,
}));

export const categories = ['Rice', 'Pulses', 'Spices', 'Oils', 'Flour', 'Essentials'];
export const formatRupees = (amount) => `₹${Number(amount).toFixed(2).replace(/\.00$/, '')}`;

/* Products and recipes.
   Names, pack sizes and prices were read from traderjoes.com on 21 and 22 December 2026.
   kcal and protein come from the label on the product page. Where the page showed
   no label (marked ~) they are standard nutrition values for that food.
   Protein and calories of every meal are added up from these numbers. */

/* id: [name, size, per, unit, price, section, kcal per unit, protein per unit, icon, options]
   per = how many units one pack holds.
   options: st staple (lasts for weeks), fr fresh meat or fish (freeze if used late), bk freezer backup,
   lo keeps a good while once opened, or freezes, so a part-used pack is not waste */
const PRODUCTS = Object.fromEntries(Object.entries({
  // produce
  spinach: ['Organic baby spinach', '6 oz bag', 6, 'handful', 1.99, 'produce', 7, .8, 'leafpile'],
  arugula: ['Wild arugula', '7 oz bag', 7, 'handful', 2.49, 'produce', 7, .7, 'arugpile'],
  cucumber: ['Persian cucumbers', '1 lb bag', 6, '', 2.49, 'produce', 10, .5, 'cukes'],
  tomato: ['Campari tomatoes', '1 lb box', 10, '', 3.79, 'produce', 9, .4, 'toms'],
  readyveg: ['Ready Veggies', '12 oz bag', 4, 'cup', 2.99, 'produce', 35, 2, 'mixveg'],
  stirfry: ['Stir Fry Veggie Blend', '16 oz bag', 5, 'cup', 3.49, 'produce', 20, 2, 'stirveg'],
  peppers: ['Tri-color bell peppers', '3 pack', 3, '', 3.99, 'produce', 37, 1, 'peps'],
  sprouts: ['Organic Brussels sprouts', '14 oz bag', 4, 'cup', 3.69, 'produce', 38, 3, 'sprouts'],
  potato: ['Dutch yellow baby potatoes', '24 oz bag', 24, 'oz', 3.79, 'produce', 22, .6, 'pots'],
  avocado: ['Hass avocado', 'each', 1, '', 1.79, 'produce', 240, 3, 'avo'],
  banana: ['Bananas', 'each', 1, '', .23, 'produce', 105, 1.3, 'banana'],
  lemon: ['Meyer lemons', '1 lb bag', 4, '', 2.49, 'produce', 15, 0, 'lemon'],
  onion: ['Yellow onion', 'each', 1, '', .99, 'produce', 45, 1, 'onionbulb'],
  scallion: ['Green onions', '6 oz bunch', 7, 'stalk', 1.29, 'produce', 5, .3, 'scallion'],
  swkit: ['Southwestern Chopped Salad Kit', '13.6 oz', 1, 'kit', 3.99, 'produce', 616, 19, 'kit'],
  medkit: ['Organic Mediterranean Style Salad Kit', '12.95 oz', 1, 'kit', 3.99, 'produce', 385, 7, 'kit2'],
  mirepoix: ['Mirepoix', '14.5 oz tub', 3, 'cup', 3.49, 'produce', 45, 1, 'mire'], // ~
  lentils: ['Steamed lentils', '17.6 oz pack', 2.5, 'cup', 3.29, 'produce', 230, 18, 'lent'], // ~
  // meat and fish
  chbreast: ['Organic boneless skinless chicken breasts', 'about 1 lb', 16, 'oz', 7.99, 'meat', 30, 6.5, 'chbr', 'fr'], // ~
  shawarma: ['Shawarma Chicken Thighs', 'about 1 lb', 16, 'oz', 6.99, 'meat', 40, 5.25, 'shaw', 'fr'],
  pollo: ['Pollo Asado Chicken Thighs', 'about 1 lb', 16, 'oz', 6.99, 'meat', 40, 5.1, 'pollo', 'fr'], // ~
  grchicken: ['All natural ground chicken', '1 lb', 16, 'oz', 4.49, 'meat', 42.5, 5.5, 'grch', 'fr'],
  grbeef: ['Extra lean ground beef, 96/4', 'about 1 lb', 16, 'oz', 8.99, 'meat', 33, 6, 'beef', 'fr'], // ~
  salmon: ['Fresh Atlantic salmon, skinless', 'about 1 lb', 16, 'oz', 13.99, 'meat', 58, 5.8, 'salmon', 'fr'], // ~
  rotisserie: ['Seasoned & Shredded Rotisserie Chicken', '16 oz', 16, 'oz', 8.99, 'meat', 36.7, 7.7, 'rot'],
  meatballs: ['Chicken meatballs', '12 oz, 16 pieces', 16, 'meatball', 3.99, 'meat', 37.5, 4, 'ball', 'fr'],
  sausage: ['Organic Sweet Italian Chicken Sausage', '5 links', 5, 'link', 5.99, 'meat', 110, 12, 'saus', 'fr'],
  turkey: ['Organic hickory smoked turkey breast', '6 oz', 6, 'oz', 5.99, 'meat', 30, 6, 'turk'],
  lox: ['Everything but the Bagel smoked salmon', '4 oz', 4, 'oz', 6.49, 'meat', 40, 5.5, 'lox'],
  steak: ['New York strip steak', 'about 1 lb', 16, 'oz', 17.99, 'meat', 65, 5.75, 'steak', 'fr'],
  tips: ['Balsamic Rosemary Beef Steak Tips', 'about 1 lb', 16, 'oz', 11.99, 'meat', 55, 5.25, 'tips', 'fr'],
  carne: ['Carne Asada Ranchera', 'about 1 lb', 16, 'oz', 13.99, 'meat', 50, 5.2, 'carne', 'fr'], // ~
  bbqch: ['BBQ Pulled Chicken', '16 oz', 16, 'oz', 5.99, 'meat', 37.5, 3.4, 'bbqch'],
  nuggets: ['Spicy Chicken Nuggets', '12 oz, about 18', 18, 'nugget', 3.99, 'meat', 42.5, 2.25, 'nug'],
  bacon: ['Uncured apple smoked bacon', '12 oz, about 11 slices', 11, 'slice', 6.99, 'meat', 90, 5, 'bacon', 'lo'],
  maple: ['Maple chicken breakfast sausage', '12 links', 12, 'link', 4.99, 'meat', 45, 5, 'maple', 'lo'],
  ham: ['Sliced applewood smoked ham', '8 oz, about 8 slices', 8, 'slice', 4.99, 'meat', 35, 5, 'ham', 'lo'],
  bburrito: ['Beef, Bean & Cheese Burrito', 'each', 1, '', 4.49, 'meat', 540, 21, 'burr'],
  wrap: ['Chicken Caesar Wrap', 'each', 1, '', 5.49, 'meat', 660, 33, 'wrap'],
  tofu: ['High Protein Organic Tofu', '16 oz', 16, 'oz', 2.99, 'meat', 43, 4.7, 'tofu'],
  kettle: ['Kettle Cooked Chicken Soup', '24 oz tub', 3, 'cup', 4.99, 'meat', 100, 13, 'ksoup'],
  orzosoup: ['Lemony Chicken Orzo Soup', '20 oz tub', 2.5, 'cup', 4.99, 'meat', 120, 9, 'osoup'],
  brocsoup: ['Unexpected Broccoli Cheddar Soup', '20 oz tub', 2.5, 'cup', 4.99, 'meat', 310, 13, 'bsoup'],
  tortellini: ['Spinach Tortellini', '10 oz pack', 2.5, 'cup', 3.29, 'meat', 260, 11, 'tlni'],
  carnitas: ['Silver Birch Farms Traditional Carnitas', '12 oz', 12, 'oz', 6.49, 'meat', 55, 6, 'carnit'], // ~
  cod: ['Wild caught cod fillets', 'about 1 lb', 16, 'oz', 11.99, 'meat', 23, 5.1, 'cod', 'fr'], // ~
  // dairy and eggs
  eggs: ['Pasture raised large brown eggs', 'dozen', 12, '', 5.99, 'dairy', 70, 6, 'eggs'],
  yogurt: ['Greek nonfat yogurt, plain', '32 oz tub', 4, 'cup', 5.49, 'dairy', 147, 22.7, 'yog'],
  cottage: ['Small curd cottage cheese', '16 oz tub', 2, 'cup', 2.99, 'dairy', 220, 24, 'cot'],
  milk: ['Organic lactose free 2% milk', 'half gallon', 8, 'cup', 5.69, 'dairy', 120, 8, 'milk', 'lo'],
  cheddar: ['Sliced sharp cheddar', '12 slices', 12, 'slice', 4.79, 'dairy', 110, 7, 'ched', 'st'],
  butter: ['Salted butter', '1 lb, 4 sticks', 32, 'tbsp', 2.99, 'dairy', 100, 0, 'butter', 'st'], // ~
  pancakes: ['Protein Pancakes', '4 pancakes', 1, 'pack', 3.79, 'dairy', 220, 20, 'panc'],
  smoothie: ['Chocolate Almond Protein Smoothie', '16 oz bottle', 1, 'bottle', 3.49, 'dairy', 310, 23, 'smoo'],
  mozz: ['Fresh Mozzarella Pearls', '8 oz tub', 8, 'oz', 4.49, 'dairy', 70, 5, 'mozz'],
  feta: ['Crumbled feta', '6 oz tub', 12, 'tbsp', 3.29, 'dairy', 35, 3, 'feta'],
  hummus: ['Creamy Dreamy Hummus', '8 oz tub', 16, 'tbsp', 2.49, 'dairy', 38, 1, 'hum'], // ~
  pesto: ['Vegan Kale, Cashew & Basil Pesto', '8 oz tub', 16, 'tbsp', 3.99, 'dairy', 75, 1, 'pesto'], // ~
  mexblend: ['Shredded Mexican style cheese blend', '12 oz bag', 48, 'tbsp', 3.99, 'dairy', 27, 1.7, 'mex'], // ~
  parm: ['Shredded parmesan', '12 oz bag', 48, 'tbsp', 5.99, 'dairy', 27, 2.2, 'parm', 'st'], // ~
  // bread
  bagels: ['Everything bagels', '6 pack', 6, '', 2.99, 'bread', 230, 9, 'bagel'], // ~
  sourdough: ['Sourdough sandwich bread', '24 oz loaf', 16, 'slice', 3.69, 'bread', 100, 4, 'bread'],
  buns: ['Brioche buns', '4 pack', 4, '', 4.49, 'bread', 180, 5, 'bun'],
  muffins: ['English muffins', '6 pack', 6, '', 1.99, 'bread', 130, 5, 'muff'], // ~
  tortillas: ['Carb Savvy whole wheat tortillas', '10 pack', 10, '', 3.49, 'bread', 45, 3, 'tort'],
  naan: ['Garlic Indian style flatbread', '4 pack', 4, '', 3.99, 'bread', 330, 9, 'naan'], // ~
  // freezer
  rice: ['Frozen brown rice', '3 pouches, 30 oz', 6, 'cup', 3.99, 'freezer', 160, 3.5, 'rice'], // ~
  edamame: ['Shelled edamame with sea salt', '9 oz', 1.5, 'cup', 3.99, 'freezer', 200, 18, 'edam'],
  blueberries: ['Frozen organic wild blueberries', '12 oz bag', 2.5, 'cup', 4.49, 'freezer', 80, .5, 'blue'], // ~
  bulgogi: ['Beef Bulgogi', '16 oz', 16, 'oz', 11.99, 'freezer', 56, 4.2, 'bulg'],
  shrimp: ['Wild raw Argentinian red shrimp', '1 lb bag', 16, 'oz', 11.99, 'freezer', 15, 3.5, 'shr'],
  mandarin: ['Mandarin Orange Chicken', '22 oz bag', 4.4, 'cup', 5.49, 'freezer', 320, 21, 'mand'], // ~
  wontons: ['Chicken Cilantro Mini Wontons', '12 oz, about 36', 36, 'wonton', 3.49, 'freezer', 12.5, .75, 'wont'],
  tikka: ['Chicken Tikka Masala', '8.5 oz tray', 1, 'tray', 4.79, 'freezer', 360, 21, 'tikka'],
  paneer: ['Paneer Tikka Masala', '9 oz tray', 1, 'tray', 3.99, 'freezer', 390, 14, 'paneer'],
  padthai: ['Vegetable Pad Thai', '10.5 oz tray', 1, 'tray', 3.79, 'freezer', 360, 10, 'padth'],
  pizza: ['Uncured Pepperoni Pizza', '17.6 oz', 4, 'quarter', 5.99, 'freezer', 310, 16, 'pizza'],
  bsand: ['English Muffin Breakfast Sandwich', '2 pack', 2, 'sandwich', 4.99, 'freezer', 350, 18, 'bsand'],
  fries: ['Seasoned Waffle Cut Fries', '20 oz bag', 20, 'oz', 3.99, 'freezer', 47, .7, 'fries'],
  hash: ['Hashbrowns', '22.5 oz', 22.5, 'oz', 2.99, 'freezer', 53, .6, 'hash'], // ~
  mash: ['Mashed potatoes', '28 oz bag', 6, 'cup', 4.49, 'freezer', 150, 3, 'mash'],
  skewers: ['Grilled Chimichurri Chicken Thigh Skewers', '6 skewers', 6, 'skewer', 7.99, 'freezer', 70, 9.5, 'skew', 'bk'],
  shumai: ['Chicken Shu Mai', '18 pieces', 18, 'piece', 3.99, 'freezer', 21.7, 1.83, 'shu', 'bk'],
  burrito: ['Chicken Sausage Breakfast Burrito', 'each', 1, '', 4.49, 'freezer', 550, 25, 'burr', 'bk'],
  // pantry
  broth: ['Organic Free Range Chicken Broth', '32 oz carton', 4, 'cup', 2.19, 'pantry', 10, 1, 'broth'],
  tomsoup: ['Organic Tomato & Roasted Red Pepper Soup', '32 oz carton', 4, 'cup', 3.49, 'pantry', 120, 5, 'tsoup'],
  macbox: ['Cheddar Macaroni & Cheese', '7.25 oz box', 1, 'box', .99, 'pantry', 750, 24, 'macbox'],
  joes: ["Joe's O's cereal", '12 oz box', 8, 'bowl', 1.99, 'pantry', 160, 5, 'joes', 'st'],
  cinn: ['Crunchy Cinnamon Squares cereal', '12.2 oz box', 9, 'cup', 2.99, 'pantry', 160, 3, 'cinn', 'st'],
  cocoa: ['Peanut Butter Cocoa Crunch cereal', '10 oz box', 7, 'cup', 3.79, 'pantry', 160, 3, 'cocoa', 'st'],
  gnocchi: ['Gnocchi', '16 oz', 16, 'oz', 1.99, 'pantry', 48, 1.1, 'gnoc'], // ~
  pasta: ['Organic fusilli pasta', '1 lb', 16, 'oz', 1.99, 'pantry', 100, 3.5, 'pasta', 'st'], // ~
  granola: ['Peanut Butter Protein Granola', '12 oz bag', 4, 'cup', 3.99, 'pantry', 390, 16.5, 'gran', 'st'],
  oats: ['Rolled oats', '32 oz bag', 11, 'cup', 3.99, 'pantry', 300, 10, 'oats', 'st'], // ~
  tuna: ['Solid white albacore tuna in water', '4.5 oz can', 1, 'can', 1.99, 'pantry', 130, 29, 'tuna'],
  beans: ['Black beans', '15.5 oz can', 1, 'can', .99, 'pantry', 350, 22, 'beans'], // ~
  marinara: ['Roasted garlic marinara', '24 oz jar', 2.7, 'cup', 1.99, 'pantry', 180, 4, 'marin'],
  curry: ['Tikka Masala Curry Sauce', '8.8 oz pouch', 2, 'half pouch', 2.49, 'pantry', 180, 6, 'curry'],
  salsa: ['Salsa Autentica', '12 oz jar', 24, 'tbsp', 2.49, 'pantry', 5, 0, 'salsa'],
  pb: ['Creamy salted peanut butter', '16 oz jar', 28, 'tbsp', 2.49, 'pantry', 95, 4, 'pb', 'st'], // ~
  honey: ['Clover honey', '12 oz jar', 16, 'tbsp', 3.99, 'pantry', 60, 0, 'honey', 'st'],
  soyaki: ['Soyaki', '21 oz bottle', 34, 'tbsp', 3.99, 'pantry', 40, 1, 'soy', 'st'],
  oil: ['Extra virgin olive oil', '16.9 oz bottle', 33, 'tbsp', 8.99, 'pantry', 120, 0, 'oil', 'st'],
  bagelseas: ['Everything but the Bagel seasoning', '2.3 oz jar', 30, 'tsp', 1.99, 'pantry', 5, 0, 'ebtb', 'st'],
  bar: ['Barebells protein bar', 'each', 1, '', 2.49, 'pantry', 200, 20, 'bar'] // ~
}).map(([id, a]) => [id, { id, name: a[0], size: a[1], per: a[2], unit: a[3], price: a[4], sec: a[5], k: a[6], p: a[7], ico: a[8], st: a[9] === 'st', fr: a[9] === 'fr', bk: a[9] === 'bk', lo: a[9] === 'lo' || a[5] === 'bread' }]));

const SECTIONS = { produce: 'Produce', meat: 'Meat, fish and ready to eat', dairy: 'Dairy, eggs and dips', bread: 'Bread', freezer: 'Freezer', pantry: 'Shelves' };

/* What a meal tastes like. The planner matches these against each person's answers.
   A person rates each one: 2 love it, 1 like it, 0 fine, -1 less of it, -2 never plan it. */
const TASTES = { hearty: 'Big comfort plates', beef: 'Steak and beef', soup: 'Soup', fresh: 'Light and fresh', tom: 'Tomatoes', cot: 'Cottage cheese', sea: 'Fish and shrimp', meatless: 'Meatless meals', pasta: 'Pasta', mex: 'Tacos and salsa', asian: 'Rice bowls and stir fry', curry: 'Curry', egg: 'Eggs for breakfast', sweet: 'Cereal, oats and yogurt' };
/* the menu you get if you skip the taste test: steak, eggs and easy comfort food, no beans */
const HOUSE = { taste: { hearty: 2, beef: 2, soup: -1, fresh: 0, tom: -2, cot: -2, sea: 0, meatless: -2, pasta: 1, mex: 0, asian: 0, curry: -1, egg: 1, sweet: 0 }, avoid: ['beans'] };
const FLAVOR = Object.fromEntries(Object.entries({ l_hveg: 'fresh meatless', l_brice: 'mex fresh meatless', l_llem: 'fresh meatless', d_lbol: 'pasta tom meatless', d_ttac: 'mex fresh meatless', d_phash: 'mex hearty meatless', d_pbnd: 'asian pasta meatless', b_loxe: 'egg sea fresh', b_bacn: 'egg hearty', b_hamw: 'egg', b_aveg: 'egg fresh', b_hash: 'egg hearty', b_pbo: 'sweet', b_pbt: 'sweet', b_tscr: 'mex fresh meatless', l_tava: 'fresh hearty', l_ctav: 'fresh', l_tbow: 'asian meatless', l_bque: 'mex hearty meatless', l_hegg: 'fresh tom meatless',
  d_vtac: 'mex meatless', d_vgno: 'pasta tom meatless', d_vtor: 'pasta meatless', d_frit: 'asian meatless', d_pad: 'asian meatless', d_curc: 'curry', d_curt: 'curry meatless', d_tikk: 'curry hearty', d_pane: 'curry meatless', d_cod: 'sea mex fresh', d_codt: 'sea fresh tom', d_ctac: 'mex hearty', d_cbow: 'mex', d_spro: 'fresh', d_cavo: 'fresh',
  b_lox: 'fresh cot sea', b_yog: 'sweet', b_taco: 'egg mex hearty', b_stk: 'egg beef hearty', b_bec: 'egg hearty', b_sand: 'egg hearty', b_joes: 'sweet', b_cinn: 'sweet', b_coco: 'sweet', b_panc: 'sweet hearty', b_eggs: 'egg hearty', b_oats: 'sweet', b_cot: 'cot tom fresh', b_shak: 'egg tom', b_burr: 'egg mex', b_avo: 'cot fresh', b_cotf: 'cot sweet', b_omel: 'egg fresh', l_ham: 'hearty', l_burr: 'mex hearty', l_wrap: 'fresh', l_nug: 'hearty mex', l_tuna: 'sea fresh', l_naan: 'fresh', l_sw: 'fresh mex', l_med: 'fresh tom', l_soy: 'asian', l_len: 'fresh tom meatless', l_orzo: 'soup', l_broc: 'soup', l_tsou: 'soup tom cot', l_capr: 'tom fresh meatless', l_plat: 'cot fresh tom', d_stk: 'hearty beef', d_tips: 'hearty beef', d_smsh: 'hearty beef', d_mac: 'hearty beef pasta', d_carn: 'beef mex', d_shaw: 'fresh hearty', d_pollo: 'mex', d_salm: 'sea fresh', d_grch: 'asian', d_meat: 'pasta hearty', d_burg: 'beef hearty', d_chili: 'beef hearty', d_peps: 'hearty', d_pest: 'fresh tom', d_tofu: 'asian meatless', d_gnoc: 'pasta', d_steg: 'hearty beef egg', d_bmac: 'hearty pasta', d_bbq: 'hearty', d_pizz: 'hearty', d_nugg: 'hearty', d_ques: 'mex hearty', d_bulg: 'asian beef', d_shr: 'asian sea', r_mand: 'asian', r_skew: 'fresh', r_shu: 'asian', d_lsou: 'soup', d_tsou: 'soup mex', d_lent: 'soup', d_bsou: 'soup mex', d_capr: 'fresh tom', d_cotp: 'cot tom pasta meatless', d_shrp: 'sea tom pasta', d_wont: 'soup asian', d_ckns: 'soup', d_tgc: 'soup tom meatless', d_tort: 'soup tom pasta', d_grek: 'fresh tom', d_bbow: 'meatless mex', s_yog: 'sweet', s_smoo: '', s_bar: '', s_cot: 'cot' }).map(([id, t]) => [id, t ? t.split(' ') : []]));

/* Every food a person can refuse, in the groups the setup screen shows.
   words: other things people type for it */
const FOODS = {
  'Meat and fish': { beef: 'Beef', pork: 'Pork', chicken: 'Chicken', turkey: 'Turkey', fish: 'Fish', shellfish: 'Shrimp and shellfish' },
  'Eggs and dairy': { eggs: 'Eggs', dairy: 'All dairy', cheese: 'Cheese', cottage: 'Cottage cheese', yogurt: 'Yogurt', milk: 'Milk' },
  Vegetables: { tomato: 'Fresh tomatoes', tomsauce: 'Tomato sauce', onion: 'Onions', scallion: 'Green onions', peppers: 'Bell peppers', spinach: 'Spinach', greens: 'Salad greens', broccoli: 'Broccoli', sprouts: 'Brussels sprouts', kale: 'Kale', cabbage: 'Cabbage', carrots: 'Carrots', celery: 'Celery', peas: 'Snow peas', cucumber: 'Cucumber', avocado: 'Avocado', potato: 'Potatoes', mushroom: 'Mushrooms', corn: 'Corn', cilantro: 'Cilantro' },
  'Beans, tofu and nuts': { beans: 'Beans and lentils', hummus: 'Hummus and chickpeas', tofu: 'Tofu', soy: 'Soy', peanuts: 'Peanuts', nuts: 'Tree nuts' },
  Fruit: { banana: 'Bananas', blueberries: 'Blueberries', lemon: 'Lemon' },
  'Bread and grains': { bread: 'Bread', tortillas: 'Tortillas', pasta: 'Pasta and noodles', rice: 'Rice', oats: 'Oats', cereal: 'Cereal' },
  Flavors: { spicy: 'Spicy food', pesto: 'Pesto', bbq: 'BBQ sauce', honey: 'Honey' }
};
const AVOID = Object.assign({}, ...Object.values(FOODS));
const FOODWORDS = { beef: 'steak burger meat red', pork: 'bacon ham pepperoni sausage carnitas meat', chicken: 'poultry meat', turkey: 'poultry deli meat', fish: 'salmon tuna cod seafood anchovy lox', shellfish: 'seafood prawn crab lobster scallop', eggs: 'egg mayo', dairy: 'lactose cream butter', cheese: 'cheddar mozzarella feta parmesan', cottage: 'cheese', milk: 'cream', tomato: 'tomatoes', tomsauce: 'tomatoes marinara salsa ketchup', onion: 'shallot', scallion: 'chives spring onions', peppers: 'capsicum', greens: 'lettuce arugula romaine salad rocket', sprouts: 'brussel', peas: 'snap', cucumber: 'pickles', avocado: 'guacamole guac', potato: 'fries hash browns gnocchi', cilantro: 'coriander', beans: 'bean black pinto edamame legumes', hummus: 'garbanzo falafel', soy: 'soya sauce', peanuts: 'nuts butter', nuts: 'almond cashew walnut', lemon: 'citrus lime', bread: 'toast bagel bun gluten wheat', tortillas: 'tacos wraps gluten wheat', pasta: 'macaroni spaghetti gluten wheat', oats: 'oatmeal granola', spicy: 'hot chili heat', pesto: 'basil', bbq: 'barbecue' };

/* foods people often refuse that nothing here contains, so the search can say so */
const UNUSED = 'olives eggplant zucchini squash beets liver lamb duck veal venison asparagus cauliflower okra turnips artichokes capers sauerkraut kimchi raisins strawberries watermelon melon peaches pumpkin grapefruit licorice octopus squid blue-cheese goat-cheese sweet-potatoes green-beans'.split(' ').map(w => w.replace('-', ' '));

/* What is inside each product, read from the ingredient lists on traderjoes.com on 22 December 2026.
   Flavoring powders and soybean oil are left out. Where a page had no list (marked ?) the likely
   foods are all counted, so a refused food is never planned by mistake. */
const CONTAINS = Object.fromEntries(Object.entries({
  spinach: 'spinach', arugula: 'greens', cucumber: 'cucumber', tomato: 'tomato', readyveg: 'broccoli sprouts cabbage kale carrots peas', stirfry: 'broccoli cabbage peas', peppers: 'peppers', sprouts: 'sprouts', potato: 'potato', avocado: 'avocado', banana: 'banana', lemon: 'lemon', onion: 'onion', scallion: 'scallion',
  swkit: 'cabbage greens carrots cheese dairy scallion corn cilantro avocado peppers spicy', medkit: 'greens broccoli celery cheese dairy tomato hummus onion bread', mirepoix: 'onion carrots celery', lentils: 'beans',
  chbreast: 'chicken', shawarma: 'chicken', pollo: 'chicken', grchicken: 'chicken', grbeef: 'beef', salmon: 'fish', rotisserie: 'chicken', meatballs: 'chicken', sausage: 'chicken', turkey: 'turkey', lox: 'fish', steak: 'beef', tips: 'beef soy mushroom', carne: 'beef', bbqch: 'chicken bbq tomsauce', nuggets: 'chicken spicy', bacon: 'pork', maple: 'chicken', ham: 'pork',
  bburrito: 'beef beans cheese dairy onion peppers tomsauce tortillas spicy', wrap: 'chicken greens cheese dairy eggs fish soy tortillas lemon', tofu: 'tofu soy', kettle: 'chicken onion carrots celery', orzosoup: 'chicken onion carrots celery scallion lemon pasta', brocsoup: 'broccoli cheese milk dairy carrots onion soy', tortellini: 'pasta spinach cheese dairy eggs', carnitas: 'pork', /* ? */ cod: 'fish',
  eggs: 'eggs', yogurt: 'yogurt dairy', cottage: 'cottage cheese dairy', milk: 'milk dairy', cheddar: 'cheese dairy', butter: 'dairy', pancakes: 'eggs cottage cheese dairy milk oats', smoothie: 'milk dairy nuts soy', /* ? */ mozz: 'cheese dairy', feta: 'cheese dairy', hummus: 'hummus', pesto: 'pesto kale nuts lemon', mexblend: 'cheese dairy', parm: 'cheese dairy',
  bagels: 'bread', sourdough: 'bread', buns: 'bread eggs dairy', muffins: 'bread', tortillas: 'tortillas', naan: 'bread dairy', /* ? */
  rice: 'rice', edamame: 'soy beans', blueberries: 'blueberries', bulgogi: 'beef soy onion', shrimp: 'shellfish', mandarin: 'chicken eggs soy scallion', wontons: 'chicken cabbage onion scallion cilantro soy', pizza: 'pork cheese dairy tomsauce bread', bsand: 'pork eggs cheese milk dairy bread', fries: 'potato', hash: 'potato', mash: 'potato milk dairy', skewers: 'chicken peppers', shumai: 'chicken onion carrots scallion soy', burrito: 'chicken eggs cheese dairy potato onion tortillas',
  tikka: 'chicken onion tomsauce milk dairy nuts spicy rice cilantro', paneer: 'onion tomsauce cheese milk dairy nuts spicy rice spinach carrots cilantro', padthai: 'pasta tofu soy nuts onion scallion tomsauce spicy',
  broth: 'chicken', tomsoup: 'tomsauce peppers milk dairy', macbox: 'pasta cheese dairy', joes: 'cereal oats', cinn: 'cereal', cocoa: 'cereal peanuts', gnocchi: 'pasta potato', pasta: 'pasta', granola: 'oats peanuts cereal', oats: 'oats', tuna: 'fish', beans: 'beans', marinara: 'tomsauce', curry: 'onion tomsauce peppers spicy cilantro', salsa: 'tomsauce spicy', pb: 'peanuts', honey: 'honey', soyaki: 'soy', oil: '', bagelseas: '', bar: 'milk dairy nuts soy' /* ? */
}).map(([k, v]) => [k, v.split(' ').filter(Boolean)]));

/* Recipes. ing is for ONE serving. slot: b breakfast, l lunch, d dinner, r freezer rescue, s snack.
   left: true  a second serving makes a good lunch tomorrow
   early: 1    fresh fish, cook in the first two days
   easy: 1     a night off: heat it up, or one pan and about 15 minutes
   tags, the foods a person can refuse, are worked out from CONTAINS. Steps can carry a timer in minutes. */
const MEALS = Object.fromEntries([
  /* breakfast */
  { id: 'b_lox', slot: 'b', name: 'Smoked salmon bagel', min: 6, ing: { bagels: 1, cottage: .5, lox: 2, cucumber: .5, bagelseas: 1 },
    steps: [['Split the bagel and toast it.', 3], ['Spread the cottage cheese over both halves. It does the job of cream cheese with far more protein.'], ['Slice the cucumber thin. Lay on the salmon, then the cucumber, then a pinch of seasoning.']] },
  { id: 'b_aveg', slot: 'b', name: "Avocado egg toast", min: 8, ing: { sourdough: 2, avocado: .5, eggs: 2, bagelseas: .5, oil: .25 },
    steps: [["Toast the bread. Mash the avocado on it with a pinch of salt."], ["Fry the eggs in the oil until the whites are set.",3], ["Eggs on top. Shake on the seasoning."]] },
  { id: 'b_hash', slot: 'b', name: "Sausage and hash brown plate", min: 13, ing: { hash: 4.5, maple: 3, eggs: 2, oil: .5 },
    steps: [["Put the hash browns in the toaster or a hot pan.",8], ["Brown the sausages in the oil until hot in the middle.",5], ["Push them aside and fry the eggs in the same pan.",3]] },
  { id: 'b_pbo', slot: 'b', name: "Warm peanut butter oats", min: 5, ing: { oats: .75, pb: 2, banana: 1, honey: .5 },
    steps: [["Put the oats in a deep bowl with a cup and a half of water. Microwave, watching that it does not boil over.",3], ["Stir in the peanut butter and honey."], ["Slice the banana on top."]] },
  { id: 'b_pbt', slot: 'b', name: "Peanut butter banana toast", min: 3, ing: { sourdough: 2, pb: 2, banana: 1, honey: .5 },
    steps: [["Toast the bread."], ["Spread the peanut butter. Lay on the sliced banana and drizzle the honey."]] },
  { id: 'b_tscr', slot: 'b', name: "Tofu scramble tacos", min: 12, ing: { tofu: 5, peppers: .5, tortillas: 2, salsa: 3, avocado: .5, oil: .5 },
    steps: [["Pat the tofu dry and crumble it with your hands. Chop the pepper."], ["Fry both in the oil with a good pinch of salt until the tofu has golden edges.",7], ["Warm the tortillas. Fill, then add salsa and avocado."]] },
  { id: 'b_loxe', slot: 'b', name: "Smoked salmon and egg toast", min: 7, ing: { sourdough: 2, lox: 2, eggs: 2, lemon: .25, oil: .25 },
    steps: [["Toast the bread."],["Scramble the eggs softly in the oil.",2],["Pile the eggs on the toast. Lay the salmon over them and squeeze on some lemon."]] },
  { id: 'b_bacn', slot: 'b', name: "Bacon, eggs and hash browns", min: 13, ing: { bacon: 3, eggs: 2, hash: 4.5 },
    steps: [["Put the hash browns in the toaster or a hot pan.",8],["Lay the bacon in a cold pan. Cook it until crisp, then lift it out.",8],["Fry the eggs in a little of the bacon fat.",3]] },
  { id: 'b_hamw', slot: 'b', name: "Ham and egg wrap", min: 6, ing: { ham: 2, eggs: 2, tortillas: 2, arugula: 1, oil: .25 },
    steps: [["Warm the ham in the oil, then scramble the eggs around it.",3],["Warm the tortillas. Add the eggs, ham and arugula and roll them up."]] },
  { id: 'b_yog', slot: 'b', name: 'Blueberry granola bowl', min: 2, ing: { yogurt: 1.25, blueberries: .5, granola: .33, honey: .5 },
    steps: [['Microwave the blueberries for 30 seconds so they turn syrupy.'], ['Spoon the yogurt into a bowl. Add the berries, granola and honey.']] },
  { id: 'b_taco', slot: 'b', name: 'Egg and sausage tacos', min: 10, ing: { eggs: 3, sausage: 1, tortillas: 2, mexblend: 2, salsa: 2, avocado: .25 },
    steps: [['Slice the sausage. Cook it in a hot pan until browned and 165°F inside.', 7], ['Beat the eggs with a pinch of salt. Pour them in and stir until just set, about a minute.'], ['Warm the tortillas for 20 seconds in the microwave. Fill with eggs and sausage, then cheese, salsa and avocado.']] },
  { id: 'b_stk', slot: 'b', wk: 1, name: 'Steak and eggs', min: 14, ing: { steak: 6, eggs: 3, hash: 4.5, butter: .5 },
    steps: [['Put the hash browns in the toaster or a hot pan, about two patties each.', 8], ['Pat the steak dry and salt it. Lay it in a very hot pan and leave it alone.', 4], ['Flip. For medium rare pull it at 130°F, for medium 140°F. USDA says 145°F.', 3], ['Rest the steak on a plate. Turn the pan down, melt the butter and fry the eggs in it.', 3], ['Slice the steak against the grain. Eggs on top.']] },
  { id: 'b_bec', slot: 'b', name: 'Bacon, egg and cheese', min: 9, ing: { muffins: 1, eggs: 2, bacon: 2, cheddar: 1 },
    steps: [['Start the bacon in a cold pan on medium. Turn it once.', 7], ['Toast the English muffin.'], ['Crack the eggs into the bacon pan. Break the yolks, fold them over and lay the cheddar on top.', 2], ['Stack it all in the muffin.']] },
  { id: 'b_sand', slot: 'b', name: 'Freezer breakfast sandwich', min: 3, ing: { bsand: 1, milk: 1.5, banana: 1 },
    steps: [['Microwave the sandwich the way the box says. The middle is very hot.', 2], ['Pour a big glass of milk, grab a banana, go.']] },
  { id: 'b_joes', slot: 'b', name: "Joe's O's with protein granola", min: 1, ing: { joes: 1.5, granola: .25, milk: 1.25, banana: 1 },
    steps: [['Cereal in the bowl, granola on top, sliced banana, milk. That is the whole recipe.']] },
  { id: 'b_cinn', slot: 'b', name: 'Cinnamon cereal and a smoothie', min: 1, ing: { cinn: 1, milk: .75, smoothie: 1 },
    steps: [['Pour the cereal, pour the milk. The smoothie on the side carries the protein.']] },
  { id: 'b_coco', slot: 'b', name: 'Cocoa crunch yogurt bowl', min: 1, ing: { yogurt: 1, cocoa: 1, banana: 1, honey: .5 },
    steps: [['Spoon the yogurt into a bowl and stir in the honey.'], ['Pour the cereal over so it stays crunchy. Slice on the banana.']] },
  { id: 'b_panc', slot: 'b', name: 'Protein pancakes and sausage', min: 4, ing: { pancakes: 1, maple: 4, honey: .5 },
    steps: [['Brown the sausage links in a pan, or microwave them as the pack says.', 3], ['Microwave the pancakes for 30 seconds.'], ['Honey or syrup over everything.']] },
  { id: 'b_eggs', slot: 'b', name: 'Cheesy eggs on toast', min: 6, ing: { eggs: 3, cheddar: 1, sourdough: 2, butter: .5 },
    steps: [['Put the bread in the toaster. Beat the eggs with a pinch of salt.'], ['Melt the butter on medium-low. Pour in the eggs and stir slowly.', 2], ['Tear in the cheddar while they are still a little wet. Pile it on the toast.']] },
  { id: 'b_oats', slot: 'b', name: 'Peanut butter banana oats', min: 4, ing: { oats: .5, yogurt: 1, pb: 1, banana: 1, blueberries: .25 },
    steps: [['Microwave the oats with 1 cup of water.', 2], ['Stir in the yogurt until creamy.'], ['Slice the banana on top. Add the peanut butter and blueberries.']] },
  { id: 'b_cot', slot: 'b', name: 'Tomato cottage cheese bowl', min: 4, ing: { cottage: 1, tomato: 2, cucumber: 1, sourdough: 1, bagelseas: 1, oil: .5 },
    steps: [['Toast the sourdough. Chop the tomatoes and cucumber.'], ['Spoon the cottage cheese into a bowl and pile the vegetables on top.'], ['Finish with the oil and seasoning. Scoop it up with the toast.']] },
  { id: 'b_shak', slot: 'b', also: ['spicy'], name: 'Eggs in spicy tomato', min: 14, wk: 1, ing: { marinara: .75, eggs: 3, feta: 2, spinach: 1, sourdough: 1 },
    steps: [['Simmer the marinara in a small pan. Stir in the spinach and a pinch of chili flakes if you have some.', 3], ['Make three dents with a spoon and crack an egg into each. Cover with a lid.', 6], ['Toast the sourdough while the whites set.'], ['Scatter over the feta and eat it from the pan.']] },
  { id: 'b_avo', slot: 'b', name: 'Avocado and cottage cheese toast', min: 5, ing: { sourdough: 2, avocado: .5, cottage: .75, bagelseas: 1, lemon: .25 },
    steps: [['Toast the sourdough. Mash the avocado with lemon and salt.'], ['Spread the avocado on the toast and spoon the cottage cheese over it.'], ['Shake on the seasoning.']] },
  { id: 'b_cotf', slot: 'b', name: 'Cottage cheese with berries', min: 2, ing: { cottage: 1, blueberries: .5, granola: .25, honey: .5 },
    steps: [['Microwave the blueberries for 40 seconds so they go jammy.'], ['Spoon the cottage cheese into a bowl. Top with berries, granola and honey.']] },
  { id: 'b_omel', slot: 'b', name: 'Spinach and feta scramble', min: 7, ing: { eggs: 3, spinach: 2, feta: 2, sourdough: 1, oil: .5 },
    steps: [['Warm the oil in a pan. Wilt the spinach.', 1], ['Pour in the beaten eggs. Stir slowly until just set.', 3], ['Fold in the feta. Serve with toast.']] },
  { id: 'b_burr', slot: 'b', rescue: 1, name: 'Freezer breakfast burrito', min: 4, ing: { burrito: 1 },
    steps: [['Unwrap the burrito, wrap it in a damp paper towel and microwave. Check the pack for your wattage.', 3], ['Let it stand for a minute. The middle is very hot.']] },

  /* lunch */
  { id: 'l_ham', slot: 'l', name: 'Ham and cheddar sandwich', min: 4, ing: { sourdough: 2, ham: 4, cheddar: 1 },
    steps: [['Bread, ham, cheddar, bread. Mustard or mayo if you have it.'], ['Good cold. Better pressed in a hot pan until the cheese melts.', 4]] },
  { id: 'l_burr', slot: 'l', name: 'Beef and bean burrito', min: 3, ing: { bburrito: 1, salsa: 3, yogurt: .25 },
    steps: [['Microwave the burrito the way the pack says.', 3], ['Dip it in salsa and a spoon of the yogurt, which passes for sour cream.']] },
  { id: 'l_wrap', slot: 'l', name: 'Chicken Caesar wrap', min: 0, ing: { wrap: 1 },
    steps: [['Open it. Pour the dressing in. Eat it.']] },
  { id: 'l_nug', slot: 'l', name: 'Spicy chicken wraps', min: 12, hands: 3, ing: { nuggets: 9, tortillas: 2, mexblend: 2, arugula: 1, yogurt: .13 },
    steps: [['Heat the nuggets in the oven or air fryer until crisp, as the pack says.', 10], ['Warm the tortillas for 20 seconds in the microwave.'], ['Chop the nuggets. Roll them up with the cheese, greens and a spoon of yogurt.']] },
  { id: 'l_tuna', slot: 'l', name: 'Tuna avocado toast', min: 6, ing: { tuna: 1, sourdough: 2, avocado: .5, lemon: .25, arugula: 1, bagelseas: 1 },
    steps: [['Toast the sourdough. Drain the tuna.'], ['Mash the avocado with lemon juice and salt. Fold in the tuna.'], ['Pile it on the toast with the seasoning and arugula.']] },
  { id: 'l_naan', slot: 'l', name: 'Turkey hummus flatbread', min: 5, ing: { naan: 1, turkey: 3, hummus: 2, cucumber: .5, arugula: 1, feta: 2 },
    steps: [['Warm the flatbread in a dry pan or the toaster.', 2], ['Spread on the hummus. Add the turkey, sliced cucumber, arugula and feta.'], ['Fold it and eat.']] },
  { id: 'l_sw', slot: 'l', name: 'Southwest chicken salad', min: 4, ing: { swkit: .5, rotisserie: 5, avocado: .5 },
    steps: [['Put half the salad kit in a bowl with half its dressing. Clip the bag shut for next time.'], ['Slice the avocado. Add it with the chicken and toss.']] },
  { id: 'l_med', slot: 'l', name: 'Mediterranean chicken salad', min: 4, ing: { medkit: .5, rotisserie: 5, hummus: 2, tomato: 2 },
    steps: [['Put half the salad kit in a bowl with half its dressing. Clip the bag shut for next time.'], ['Top with the chicken, chopped tomatoes and a spoon of hummus.']] },
  { id: 'l_soy', slot: 'l', name: 'Soyaki chicken rice bowl', min: 5, ing: { rice: 1, rotisserie: 5, readyveg: 1, cucumber: 1, soyaki: 1, scallion: 1 },
    steps: [['Microwave the rice and vegetables together.', 3], ['Add the chicken and Soyaki. Microwave for 45 seconds more.'], ['Top with sliced cucumber and green onion.']] },
  { id: 'l_orzo', slot: 'l', name: 'Lemon chicken orzo soup', min: 5, ing: { orzosoup: 2.5, sourdough: 1 },
    steps: [['Pour the soup into a pan or a microwave bowl. Heat until it steams all the way through.', 5], ['Toast the bread and dunk it.']] },
  { id: 'l_broc', slot: 'l', name: 'Broccoli cheddar soup and turkey toast', min: 6, ing: { brocsoup: 1.25, turkey: 3, sourdough: 1 },
    steps: [['Heat half the tub of soup gently, stirring. Keep the rest for another lunch.', 5], ['Toast the bread and pile the turkey on top.']] },
  { id: 'l_tsou', slot: 'l', name: 'Tomato soup and cottage cheese toast', min: 6, ing: { tomsoup: 1.5, cottage: .5, sourdough: 2, bagelseas: .5 },
    steps: [['Heat the soup until it steams.', 4], ['Toast the bread. Spoon on the cottage cheese and the seasoning.'], ['Dunk.']] },
  { id: 'l_capr', slot: 'l', name: 'Tomato mozzarella sandwich', min: 5, ing: { sourdough: 2, mozz: 2.5, tomato: 2, pesto: 1, arugula: 1 },
    steps: [['Spread the pesto on the bread.'], ['Halve the mozzarella pearls and slice the tomatoes. Layer them with the arugula.'], ['Eat it cold, or press it in a hot pan for 2 minutes a side.']] },
  { id: 'l_tava', slot: 'l', name: "Turkey avocado sandwich", min: 4, ing: { sourdough: 2, turkey: 4, avocado: .5, arugula: 1, cucumber: .5 },
    steps: [["Mash the avocado onto the bread with a pinch of salt."], ["Pile on the turkey, sliced cucumber and arugula. Cut it in half."]] },
  { id: 'l_ctav', slot: 'l', name: "Lemon chicken avocado salad", min: 5, ing: { rotisserie: 5, arugula: 2, avocado: .5, cucumber: 1, lemon: .5, oil: .5 },
    steps: [["Slice the cucumber and avocado."], ["Toss the arugula with the oil, lemon juice and a pinch of salt."], ["Pile the chicken, cucumber and avocado on top."]] },
  { id: 'l_tbow', slot: 'l', name: "Soyaki tofu rice bowl", min: 9, ing: { tofu: 6, rice: 1, readyveg: 1, soyaki: 1.5, scallion: 1 },
    steps: [["Cut the tofu into cubes and pat it dry. Brown it in a nonstick pan.",6], ["Microwave the rice and veggies.",3], ["Pour the Soyaki over the tofu for the last few seconds. Pile it all in a bowl and top with green onion."]] },
  { id: 'l_bque', slot: 'l', name: "Black bean quesadilla", min: 7, ing: { beans: .5, tortillas: 2, mexblend: 4, salsa: 3, yogurt: .25 },
    steps: [["Rinse the beans and mash them roughly on one tortilla. Add the cheese and the second tortilla."], ["Crisp it in a dry pan, both sides.",5], ["Cut in wedges. Dip in salsa and yogurt."]] },
  { id: 'l_hegg', slot: 'l', name: "Hummus and egg flatbread", min: 11, ing: { naan: 1, hummus: 3, eggs: 2, cucumber: 1, tomato: 1 },
    steps: [["Boil the eggs. Cool them under the tap and peel.",8], ["Warm the flatbread and spread on the hummus."], ["Slice the eggs, cucumber and tomato over the top."]] },
  { id: 'l_hveg', slot: 'l', name: "Hummus and avocado sandwich", min: 5, ing: { sourdough: 2, hummus: 3, avocado: .5, cucumber: 1, arugula: 1 },
    steps: [["Spread the hummus on one slice of bread and mash the avocado on the other."], ["Add the sliced cucumber and arugula with a pinch of salt. Close it up and cut it in half."]] },
  { id: 'l_brice', slot: 'l', name: "Black bean rice bowl", min: 6, ing: { beans: .75, rice: 1, salsa: 4, avocado: .5, lemon: .25 },
    steps: [["Rinse the beans. Microwave them with the rice until hot.",3], ["Top with salsa and avocado. Squeeze over the lemon."]] },
  { id: 'l_llem', slot: 'l', name: "Lemon lentil salad", min: 5, ing: { lentils: 1, cucumber: 1, arugula: 2, avocado: .5, lemon: .5, oil: .5 },
    steps: [["Crumble the lentils into a bowl. They come cooked."], ["Chop the cucumber and avocado and add them with the arugula."], ["Dress it with the oil, lemon and a good pinch of salt."]] },
  { id: 'l_plat', slot: 'l', name: 'Cottage cheese snack plate', min: 4, ing: { cottage: 1, turkey: 2, cucumber: 1, tomato: 2, naan: .5, bagelseas: .5 },
    steps: [['Slice the cucumber and tomatoes. Warm the flatbread.'], ['Put the cottage cheese in the middle, shake on the seasoning, and scoop.']] },
  { id: 'l_len', slot: 'l', name: 'Lentil, egg and feta bowl', min: 11, ing: { lentils: 1.25, eggs: 2, feta: 3, tomato: 2, arugula: 1, oil: .5, lemon: .25 },
    steps: [['Boil the eggs for 8 minutes, then cool them under cold water.', 8], ['Tip the lentils into a bowl. Dress with oil, lemon and salt.'], ['Add the arugula, chopped tomatoes, feta and halved eggs.']] },

  /* dinner */
  { id: 'd_stk', slot: 'd', left: 1, name: 'Strip steak and crispy potatoes', min: 32, hands: 12, ing: { steak: 8, potato: 8, readyveg: 1, butter: 1 }, reheat: 'Heat the potatoes for 90 seconds. Slice the steak cold over the top so it does not overcook.',
    steps: [['Heat the oven to 425°F. Halve the potatoes, toss with half the butter, melted, and plenty of salt. Roast.', 28], ['With 12 minutes left, pat the steak dry and salt it. Lay it in a very hot pan and leave it alone.', 4], ['Flip. For medium rare pull it at 130°F, for medium 140°F. USDA says 145°F.', 4], ['Rest the steak with the rest of the butter on top. Microwave the vegetables.', 4], ['Slice against the grain and pour the pan juices over.']] },
  { id: 'd_tips', slot: 'd', left: 1, name: 'Steak tips and mashed potatoes', min: 15, ing: { tips: 8, mash: 1.5, readyveg: 1 }, reheat: 'Microwave for 2 minutes. Stir the potatoes halfway.',
    steps: [['Get a pan very hot. Add the steak tips in one layer and leave them until they brown.', 4], ['Turn them and cook until they are done how you like. USDA says 145°F.', 4], ['Microwave the mashed potatoes as the bag says, then the vegetables.', 5], ['Mash down, steak on top, pan juices over it all.']] },
  { id: 'd_smsh', slot: 'd', left: 1, name: 'Smash burger and waffle fries', min: 25, hands: 10, ing: { grbeef: 6, buns: 1, cheddar: 1, fries: 4, onion: .25, butter: .5 }, reheat: 'Microwave the patties for 60 seconds and build it on a fresh bun.',
    steps: [['Heat the oven to 425°F. Bake the fries on a tray, as the bag says.', 20], ['Slice the onion thin. Split the beef into two loose balls per person.'], ['Toast the buns in the butter in a very hot pan. Take them out.', 1], ['Put the beef in the pan and smash it flat with a spatula. Press the onion in, salt it, leave it to crust.', 3], ['Flip, add the cheddar and cook to 160°F.', 2], ['Stack both patties in the bun.']] },
  { id: 'd_mac', slot: 'd', left: 1, name: 'Cheeseburger mac and cheese', min: 18, ing: { macbox: .5, grbeef: 6, mexblend: 2, milk: .13, butter: 1, readyveg: 1 }, reheat: 'Add a splash of milk and microwave for 2 minutes, stirring once.',
    steps: [['Boil the macaroni from the box.', 8], ['Brown the beef in a pan with salt and pepper until cooked through, 160°F.', 7], ['Drain the pasta. Stir in the butter, milk and cheese packet.'], ['Fold in the beef and the shredded cheese. Microwave the vegetables and stir them in, or hide them on the side.', 2]] },
  { id: 'd_carn', slot: 'd', left: 1, name: 'Carne asada tacos', min: 16, ing: { carne: 8, tortillas: 3, mexblend: 2, avocado: .5, onion: .25, salsa: 2 }, reheat: 'Microwave the steak for 60 seconds, then fill fresh tortillas.',
    steps: [['Get a pan very hot. Lay the steak in flat.', 4], ['Flip and cook until charred at the edges, 145°F inside.', 3], ['Chop the onion fine and slice the avocado while the steak rests.', 3], ['Slice it thin against the grain, then chop it.'], ['Warm the tortillas. Steak, cheese, onion, avocado, salsa.']] },
  { id: 'd_shaw', slot: 'd', left: 1, name: 'Shawarma chicken bowl', min: 25, ing: { shawarma: 8, rice: 1, cucumber: 1.5, hummus: 2, yogurt: .25, arugula: 1, lemon: .25 }, reheat: 'Microwave the chicken and rice for 2 minutes. Add the salad and hummus cold.',
    steps: [['Heat the oven to 425°F. Lay the thighs flat on a foil-lined tray.'], ['Roast until charred at the edges and 165°F inside.', 20], ['Chop the cucumber. Stir the lemon juice and a pinch of salt into the yogurt.'], ['Microwave the rice.', 3], ['Rest the chicken for 3 minutes, then slice it. Build the bowl: rice, arugula, chicken, salad, hummus, lemon yogurt.']] },
  { id: 'd_pollo', slot: 'd', left: 1, name: 'Pollo asado tacos', min: 20, ing: { pollo: 8, tortillas: 3, avocado: .5, salsa: 3, onion: .25, lemon: .25, arugula: 1 }, reheat: 'Microwave the chicken for 90 seconds, then fill fresh tortillas.',
    steps: [['Get a pan very hot. Lay in the thighs and leave them alone.', 7], ['Flip and cook until 165°F inside.', 6], ['Slice the avocado and finely chop the onion.'], ['Rest the chicken for 3 minutes, then chop it small.'], ['Warm the tortillas. Fill with chicken, avocado, onion, salsa, arugula and a squeeze of lemon.']] },
  { id: 'd_salm', slot: 'd', left: 1, early: 1, name: 'Salmon, potatoes and sprouts', min: 35, hands: 8, ing: { salmon: 8, potato: 6, sprouts: 2, lemon: .25, oil: .5 }, reheat: 'Good cold. Flake the salmon over the vegetables with extra lemon.',
    steps: [['Heat the oven to 425°F. Halve the potatoes and sprouts.'], ['Toss them on a tray with the oil and plenty of salt. Roast.', 18], ['Push the vegetables aside and add the salmon. Roast until it flakes, 145°F inside.', 11], ['Squeeze the lemon over everything.']] },
  { id: 'd_grch', slot: 'd', left: 1, name: 'Sticky ground chicken bowl', min: 14, ing: { grchicken: 8, readyveg: 1.5, rice: 1, soyaki: 2, scallion: 2 }, reheat: 'Microwave for 2 minutes with a splash of water.',
    steps: [['Brown the chicken in a hot pan, breaking it up. Let it get crisp in places and cook to 165°F.', 7], ['Add the vegetables and a splash of water. Cover.', 3], ['Pour in the Soyaki and let it bubble until sticky. Microwave the rice meanwhile.', 2], ['Spoon it over the rice and scatter with green onion.']] },
  { id: 'd_meat', slot: 'd', left: 1, name: 'Meatball pasta', min: 18, ing: { meatballs: 8, pasta: 2.5, marinara: .75, spinach: 1, parm: 2 }, reheat: 'Microwave for 2 minutes, stir, then 30 seconds more.',
    steps: [['Boil a pot of salted water. Cook the pasta to the time on the bag.', 9], ['Brown the meatballs in a wide pan.', 5], ['Add the marinara, cover and simmer until the meatballs are 165°F inside.', 5], ['Stir in the spinach and drained pasta. Finish with parmesan.']] },
  { id: 'd_burg', slot: 'd', left: 1, name: 'Burger bowl with crispy potatoes', min: 30, hands: 12, ing: { grbeef: 8, potato: 6, arugula: 2, mexblend: 3, onion: .25, oil: .5 }, reheat: 'Microwave the beef and potatoes for 90 seconds, then add fresh greens.',
    steps: [['Heat the oven to 425°F. Quarter the potatoes, toss with oil and salt, and roast until golden.', 25], ['With 10 minutes to go, press the beef flat in a hot pan. Leave it to crust, then break it up and cook to 160°F.', 7], ['Melt the cheese over the beef. Chop the onion.'], ['Build the bowl on arugula: beef, potatoes, onion. Ketchup and mustard are welcome.']] },
  { id: 'd_chili', slot: 'd', left: 1, name: 'Beef chili', min: 25, hands: 10, ing: { grbeef: 8, peppers: .5, salsa: 6, marinara: .5, onion: .5, mexblend: 2, yogurt: .13 }, reheat: 'Microwave for 2 minutes and stir. It tastes better the second day.',
    steps: [['Chop the onion and pepper. Brown them with the beef in a deep pan until the beef is cooked through.', 8], ['Add the salsa, marinara and a splash of water.'], ['Simmer until thick.', 14], ['Top with cheese and a spoon of yogurt.']] },
  { id: 'd_peps', slot: 'd', left: 1, name: 'Sheet pan sausage and peppers', min: 35, hands: 8, ing: { sausage: 2.5, peppers: 1.5, potato: 6, onion: .5, oil: .5 }, reheat: 'Microwave for 2 minutes, or crisp it up in a hot pan.',
    steps: [['Heat the oven to 425°F. Halve the potatoes and slice the peppers and onion.'], ['Toss it all on a tray with the oil and salt. Lay the sausages on top.'], ['Roast, turning once, until the sausages are 165°F inside.', 28], ['Slice the sausages and eat straight from the tray.']] },
  { id: 'd_pest', slot: 'd', left: 1, name: 'Pesto chicken and lentils', min: 20, ing: { chbreast: 8, lentils: 1, pesto: 2, tomato: 3, arugula: 1, oil: .5 }, reheat: 'Good cold, or microwave for 90 seconds.',
    steps: [['Slice each breast through the middle into two thin pieces. Salt both sides.'], ['Cook in the oil on medium-high.', 5], ['Flip and cook until 165°F inside.', 5], ['Warm the lentils in the same pan with the chopped tomatoes.', 2], ['Slice the chicken over the lentils and arugula. Spoon on the pesto.']] },
  { id: 'd_curc', slot: 'd', left: 1, name: "Chicken curry bowl", min: 18, ing: { chbreast: 7, curry: 1, rice: 1, spinach: 1, oil: .5 }, reheat: "Microwave for 2 minutes and stir.",
    steps: [["Cut the chicken into bite-size pieces. Brown it in the oil until 165°F inside.",8], ["Pour in the curry sauce. Simmer.",5], ["Stir in the spinach until it wilts.",1], ["Microwave the rice and spoon the curry over it.",3]] },
  { id: 'd_curt', slot: 'd', left: 1, name: "Tofu curry bowl", min: 18, ing: { tofu: 8, curry: 1, rice: 1, spinach: 1, oil: .5 }, reheat: "Microwave for 2 minutes and stir.",
    steps: [["Cube the tofu and pat it dry. Fry it in the oil until golden.",8], ["Pour in the curry sauce. Simmer.",5], ["Stir in the spinach until it wilts.",1], ["Microwave the rice and spoon the curry over it.",3]] },
  { id: 'd_vgno', slot: 'd', left: 1, name: "Gnocchi with tomatoes and mozzarella", min: 16, ing: { gnocchi: 7, tomato: 4, mozz: 2.5, spinach: 1, parm: 1, oil: .5 }, reheat: "Microwave for 90 seconds.",
    steps: [["Fry the gnocchi straight from the pack in the oil until crisp.",8], ["Add the halved tomatoes. Cook until they burst.",5], ["Stir in the spinach. Scatter the mozzarella on top and cover until it softens.",2], ["Finish with parmesan."]] },
  { id: 'd_cod', slot: 'd', early: 1, name: "Fish tacos", min: 15, ing: { cod: 7, tortillas: 2, avocado: .5, salsa: 2, arugula: 1, lemon: .5, oil: .5 },
    steps: [["Pat the cod dry. Season it with salt and pepper."], ["Cook it in the oil until it flakes and reads 145°F inside.",8], ["Warm the tortillas. Fill with cod, arugula, avocado and salsa. Squeeze over the lemon."]] },
  { id: 'd_codt', slot: 'd', early: 1, name: "Cod with burst tomatoes and potatoes", min: 25, ing: { cod: 8, tomato: 4, potato: 7, lemon: .5, oil: 1 },
    steps: [["Halve the potatoes. Microwave them covered until almost tender.",6], ["Crisp them in half the oil.",7], ["Push them aside. Add the rest of the oil, the tomatoes and the cod. Cook until the fish reads 145°F inside.",9], ["Squeeze over the lemon."]] },
  { id: 'd_spro', slot: 'd', left: 1, name: "Lemon chicken and Brussels sprouts", min: 24, hands: 6, ing: { chbreast: 8, sprouts: 2, lemon: .5, oil: 1 }, reheat: "Microwave for 90 seconds, or eat it cold.",
    steps: [["Heat the oven to 425°F. Halve the sprouts."], ["Toss the sprouts and the chicken in the oil with salt and pepper on a sheet pan. Roast until the chicken reads 165°F inside.",20], ["Slice the chicken. Squeeze the lemon over everything."]] },
  { id: 'd_phash', slot: 'd', left: 1, name: "Black bean and potato skillet", min: 22, ing: { potato: 8, beans: .75, peppers: .5, salsa: 3, avocado: .5, oil: 1 }, reheat: "Microwave for 2 minutes. Add the avocado cold.",
    steps: [["Halve the potatoes. Microwave them covered until almost tender.",6], ["Crisp them in the oil with the chopped pepper.",9], ["Add the beans and salsa. Cook until hot.",3], ["Top with avocado."]] },
  { id: 'd_pbnd', slot: 'd', left: 1, name: "Peanut noodles with tofu", min: 18, ing: { pasta: 2.5, tofu: 6, pb: 2, soyaki: 2, readyveg: 1, scallion: 1, oil: .5 }, reheat: "Add a splash of water and microwave for 90 seconds.",
    steps: [["Boil the pasta. Drop in the veggies for the last 3 minutes. Save a splash of the water.",10], ["Brown the cubed tofu in the oil.",8], ["Stir the peanut butter, Soyaki and pasta water into a sauce. Toss everything in it and top with green onion."]] },
  { id: 'd_tofu', slot: 'd', left: 1, name: 'Crispy peanut tofu', min: 20, ing: { tofu: 8, stirfry: 2, rice: 1, soyaki: 2, pb: 1, scallion: 1, oil: .5 }, reheat: 'Microwave for 2 minutes with a splash of water.',
    steps: [['Pat the tofu dry and tear it into chunks. Rough edges get crispier.'], ['Fry in the oil on medium-high, turning now and then, until golden.', 10], ['Add the vegetables and toss.', 4], ['Stir the Soyaki, peanut butter and a splash of hot water together. Pour it over. Microwave the rice.'], ['Serve over the rice with green onion.']] },
  { id: 'd_lsou', slot: 'd', left: 1, name: 'Lemon chicken noodle soup', min: 22, hands: 6, ing: { mirepoix: 1, broth: 2, pasta: 1.5, rotisserie: 5, spinach: 1, lemon: .5, oil: .5 }, reheat: 'Microwave for 2 minutes and stir. Add a splash of water, the pasta drinks the broth.',
    steps: [['Soften the mirepoix in the oil with a pinch of salt.', 6], ['Pour in the broth and bring it to a boil. Add the pasta.', 9], ['Stir in the chicken and spinach. Simmer until hot.', 3], ['Squeeze in the lemon. Taste it, then add salt and pepper.']] },
  { id: 'd_tsou', slot: 'd', left: 1, name: 'Chicken tortilla soup', min: 20, hands: 8, ing: { onion: .5, peppers: .5, broth: 2, salsa: 5, rotisserie: 5, tortillas: 1, avocado: .5, mexblend: 2, oil: .5 }, reheat: 'Microwave for 2 minutes. Keep the tortilla strips and avocado aside until it is hot.',
    steps: [['Cut the tortillas into strips. Crisp them in the oil, then lift them out.', 3], ['Chop the onion and pepper. Soften them in the same pot.', 5], ['Add the broth, salsa and chicken. Simmer.', 8], ['Top with tortilla strips, avocado and cheese.']] },
  { id: 'd_lent', slot: 'd', left: 1, name: 'Lentil and sausage soup', min: 22, hands: 6, ing: { sausage: 1.5, mirepoix: 1, lentils: 1, broth: 2, spinach: 1, parm: 1, oil: .5 }, reheat: 'Microwave for 2 minutes and stir.',
    steps: [['Slice the sausage. Brown it in the oil until it is 165°F inside.', 7], ['Add the mirepoix and soften it.', 5], ['Add the lentils and broth. Simmer.', 7], ['Stir in the spinach. Top with parmesan.']] },
  { id: 'd_bsou', slot: 'd', left: 1, name: 'Black bean soup', min: 18, hands: 6, ing: { mirepoix: .75, beans: 1, broth: 1, salsa: 4, yogurt: .25, avocado: .5, mexblend: 2, oil: .5 }, reheat: 'Microwave for 2 minutes and stir. Add the avocado cold.',
    steps: [['Soften the mirepoix in the oil.', 5], ['Add the beans with their liquid, the broth and the salsa. Simmer.', 9], ['Mash about half with a fork so it thickens.'], ['Top with yogurt, avocado and cheese.']] },
  { id: 'd_capr', slot: 'd', left: 1, name: 'Caprese chicken', min: 20, ing: { chbreast: 8, tomato: 4, mozz: 2, pesto: 1.5, arugula: 2, oil: .5 }, reheat: 'Good cold, sliced over fresh greens.',
    steps: [['Cut the chicken into thin cutlets. Season, then sear in the oil until 165°F inside.', 9], ['Halve the tomatoes. Add them to the pan until they burst.', 4], ['Lay the mozzarella over the chicken. Cover until it melts.', 2], ['Serve on the arugula with the pesto spooned over.']] },
  { id: 'd_cotp', slot: 'd', left: 1, name: 'Creamy tomato cottage cheese pasta', min: 18, ing: { pasta: 3, cottage: .75, tomato: 4, marinara: .33, spinach: 1, parm: 2, oil: .5 }, reheat: 'Add a splash of milk or water and microwave for 90 seconds, stirring once.',
    steps: [['Boil the pasta to the time on the bag. Save a cup of the water.', 9], ['Halve the tomatoes. Cook them in the oil until they burst.', 5], ['Mash or blend the cottage cheese with the marinara until smooth.'], ['Off the heat, toss everything with the spinach and a splash of pasta water. Finish with parmesan.']] },
  { id: 'd_shrp', slot: 'd', left: 1, name: 'Garlic shrimp and tomato pasta', min: 18, ing: { shrimp: 8, pasta: 2.5, tomato: 4, spinach: 1, butter: 1, lemon: .5, parm: 1 }, reheat: 'Microwave gently for 90 seconds so the shrimp stay tender.',
    steps: [['Put the shrimp in a bowl of cold water to thaw. Drain and pat dry.', 5], ['Boil the pasta to the time on the bag.', 9], ['Burst the halved tomatoes in the butter, then add the shrimp until opaque.', 6], ['Toss with the pasta, spinach and lemon. Top with parmesan.']] },
  { id: 'd_gnoc', slot: 'd', left: 1, easy: 1, name: 'Sausage gnocchi skillet', min: 15, ing: { sausage: 2.5, gnocchi: 6, spinach: 2, parm: 3, oil: .5 }, reheat: 'Microwave for 2 minutes with a splash of water.',
    steps: [['Slice the sausage. Brown it in the oil until 165°F inside.', 7], ['Add the gnocchi straight from the pack with a splash of water. Cover.', 3], ['Take off the lid and let everything turn golden.', 3], ['Wilt in the spinach and finish with parmesan.']] },
  { id: 'd_steg', slot: 'd', easy: 1, name: 'Steak and eggs', min: 14, ing: { steak: 8, eggs: 2, hash: 4.5, butter: .5 },
    steps: [['Put the hash browns in the toaster or a hot pan, about two patties each.', 8], ['Pat the steak dry and salt it. Lay it in a very hot pan and leave it alone.', 4], ['Flip. For medium rare pull it at 130°F, for medium 140°F. USDA says 145°F.', 4], ['Rest the steak. Turn the pan down, melt the butter and fry the eggs in it.', 3], ['Slice the steak, eggs on top, done.']] },
  { id: 'd_bmac', slot: 'd', left: 1, easy: 1, name: 'BBQ chicken mac and cheese', min: 12, ing: { macbox: .5, bbqch: 8, butter: 1, milk: .13, scallion: 1 }, reheat: 'Add a splash of milk and microwave for 2 minutes, stirring once.',
    steps: [['Boil the macaroni from the box.', 8], ['Microwave the pulled chicken until steaming hot.', 3], ['Drain the pasta. Stir in the butter, milk and cheese packet.'], ['Pile the chicken on top. Green onion if you feel fancy.']] },
  { id: 'd_bbq', slot: 'd', left: 1, easy: 1, name: 'BBQ chicken sandwich and fries', min: 22, hands: 4, ing: { bbqch: 8, buns: 1, cheddar: 1, fries: 4 }, reheat: 'Microwave the chicken for 90 seconds and build a fresh sandwich.',
    steps: [['Heat the oven to 425°F. Bake the fries on a tray, as the bag says.', 20], ['Microwave the pulled chicken until steaming hot. Toast the buns.', 3], ['Chicken and cheddar in the bun, fries on the side.']] },
  { id: 'd_pizz', slot: 'd', left: 1, easy: 1, name: 'Pepperoni pizza night', min: 14, hands: 2, ing: { pizza: 2, arugula: 1.5, parm: 1, oil: .5 }, reheat: 'Crisp the slices in a dry pan with a lid on.',
    steps: [['Heat the oven as hot as the box says. Bake the pizza straight from the freezer.', 12], ['Toss the greens with the oil, parmesan and salt.'], ['Cut it in four. Two quarters is one serving. Pile the greens on top or beside it.']] },
  { id: 'd_nugg', slot: 'd', left: 1, easy: 1, name: 'Spicy nuggets and waffle fries', min: 22, hands: 3, ing: { nuggets: 9, fries: 4, readyveg: 1, yogurt: .5 }, reheat: 'Back in the oven or air fryer for 5 minutes. The microwave makes them soft.',
    steps: [['Heat the oven to 425°F. Bake the fries on a tray, as the bag says.', 20], ['Add the nuggets to the tray for the last 10 minutes.', 10], ['Microwave the vegetables. Stir salt and pepper into the yogurt for a dip.', 3]] },
  { id: 'd_ques', slot: 'd', left: 1, easy: 1, name: 'Chicken quesadillas', min: 10, ing: { rotisserie: 5, tortillas: 3, mexblend: 5, salsa: 3, avocado: .5 }, reheat: 'Crisp them in a dry pan for 2 minutes a side.',
    steps: [['Scatter cheese and chicken over half of each tortilla. Fold.'], ['Cook in a dry pan on medium until crisp and melted.', 3], ['Flip.', 2], ['Cut into wedges. Salsa and avocado on the side.']] },
  { id: 'd_bulg', slot: 'd', left: 1, easy: 1, name: 'Beef bulgogi rice bowl', min: 12, ing: { bulgogi: 8, rice: 1, readyveg: 1, eggs: 1, scallion: 2 }, reheat: 'Microwave for 2 minutes. Skip the egg or fry a fresh one.',
    steps: [['Cook the bulgogi in a hot pan, breaking it up as it thaws, until browned and cooked through.', 7], ['Push it aside, add the vegetables and a splash of water.', 3], ['Microwave the rice. Fry the egg in a corner of the pan.', 3], ['Rice first, then beef and vegetables, egg on top, green onion over it all.']] },
  { id: 'd_shr', slot: 'd', easy: 1, name: 'Soyaki shrimp stir fry', min: 12, ing: { shrimp: 8, stirfry: 2.5, rice: 1, soyaki: 2, oil: .5 },
    steps: [['Put the shrimp in a bowl of cold water to thaw. Drain and pat dry.', 5], ['Fry the vegetables in the oil on high heat.', 3], ['Add the shrimp. Cook until the shrimp turn opaque and curl.', 3], ['Pour in the Soyaki and toss. Serve over microwaved rice.']] },
  { id: 'r_mand', slot: 'd', easy: 1, name: 'Mandarin orange chicken', min: 20, hands: 5, ing: { mandarin: 1.5, readyveg: 1.5, rice: .75 },
    steps: [['Heat the oven to 400°F. Spread the frozen chicken on a tray, keeping the sauce packets out.'], ['Bake until crisp, shaking halfway. Check the bag for the full time.', 18], ['Microwave the vegetables and rice with a splash of water.', 3], ['Warm the sauce, toss the chicken in half of it, and serve.']] },
  { id: 'd_wont', slot: 'd', left: 1, easy: 1, name: 'Chicken wonton soup', min: 9, ing: { wontons: 14, broth: 2, rotisserie: 4, spinach: 2, scallion: 1, soyaki: .5 }, reheat: 'Microwave for 2 minutes and stir.',
    steps: [['Bring the broth to a simmer with the Soyaki.', 4], ['Drop in the frozen wontons. Cook until they float and are hot in the middle.', 4], ['Stir in the chicken and spinach for a minute. Top with green onion.']] },
  { id: 'd_ckns', slot: 'd', left: 1, easy: 1, name: 'Chicken soup and cheese toast', min: 8, ing: { kettle: 1.5, sourdough: 2, cheddar: 2 }, reheat: 'Microwave the soup for 2 minutes. Make the toast fresh.',
    steps: [['Heat the soup in a pan until it bubbles.', 6], ['Lay the cheese on the bread and toast it until it melts.', 4], ['Dunk.']] },
  { id: 'd_tgc', slot: 'd', easy: 1, name: 'Tomato soup and grilled cheese', min: 12, ing: { tomsoup: 1.5, sourdough: 2, cheddar: 3, butter: 1 },
    steps: [['Butter the outside of the bread. Put the cheese in the middle.'], ['Cook in a pan on medium heat until golden on both sides.', 7], ['Heat the soup until it steams.', 4], ['Cut the sandwich in half and dunk it.']] },
  { id: 'd_tort', slot: 'd', left: 1, easy: 1, name: 'Tomato tortellini soup', min: 14, ing: { sausage: 1, tomsoup: 1.5, tortellini: 1.25, spinach: 1, parm: 1 }, reheat: 'Add a splash of water and microwave for 2 minutes.',
    steps: [['Slice the sausage. Brown it in a pot until it is 165°F inside.', 7], ['Pour in the soup and half a cup of water. Bring it to a simmer.', 3], ['Add the tortellini and cook to the time on the pack.', 4], ['Stir in the spinach. Top with parmesan.']] },
  { id: 'd_vtac', slot: 'd', left: 1, easy: 1, name: "Black bean tacos", min: 11, ing: { beans: .75, tortillas: 3, avocado: .5, onion: .25, salsa: 3, lemon: .25, arugula: 1, oil: .25 }, reheat: "Microwave the beans for a minute. Build the tacos fresh.",
    steps: [["Rinse the beans. Warm them in the oil with half the salsa until thick.",5], ["Chop the onion fine. Squeeze the lemon over it."], ["Warm the tortillas. Fill with beans, avocado, onion, arugula and the rest of the salsa."]] },
  { id: 'd_vtor', slot: 'd', left: 1, easy: 1, name: "Pesto tortellini", min: 10, ing: { tortellini: 1.5, pesto: 2, spinach: 2, parm: 1.5 }, reheat: "Add a splash of water and microwave for 90 seconds.",
    steps: [["Boil the tortellini to the time on the pack.",7], ["Drop in the spinach for the last 30 seconds. Drain."], ["Stir in the pesto. Top with parmesan."]] },
  { id: 'd_frit', slot: 'd', left: 1, easy: 1, name: "Egg fried rice", min: 12, ing: { rice: 1, eggs: 3, readyveg: 1, soyaki: 1.5, scallion: 1, oil: .5 }, reheat: "Microwave for 2 minutes with a splash of water.",
    steps: [["Microwave the rice.",3], ["Stir fry the veggies in the oil until tender.",5], ["Push them aside, scramble the eggs in the gap, then stir in the rice and Soyaki.",2], ["Top with green onion."]] },
  { id: 'd_pad', slot: 'd', easy: 1, name: "Pad thai with egg", min: 9, ing: { padthai: 1, eggs: 2, scallion: 1, oil: .25 },
    steps: [["Cook the pad thai the way the box says.",6], ["Scramble the eggs in the oil.",2], ["Fold the eggs through. Top with green onion."]] },
  { id: 'd_tikk', slot: 'd', easy: 1, name: "Chicken tikka masala and garlic bread", min: 9, ing: { tikka: 1, naan: .5, yogurt: .33 },
    steps: [["Cook the tikka masala the way the box says.",6], ["Warm the flatbread.",1], ["Spoon the yogurt on the side and scoop it all up."]] },
  { id: 'd_pane', slot: 'd', easy: 1, name: "Paneer tikka and garlic bread", min: 9, ing: { paneer: 1, naan: .5, yogurt: .33 },
    steps: [["Cook the paneer the way the box says.",6], ["Warm the flatbread.",1], ["Spoon the yogurt on the side and scoop it all up."]] },
  { id: 'd_ctac', slot: 'd', left: 1, easy: 1, name: "Carnitas tacos", min: 12, ing: { carnitas: 6, tortillas: 3, avocado: .5, onion: .25, salsa: 3, lemon: .25 }, reheat: "Microwave the pork for a minute. Build the tacos fresh.",
    steps: [["Break up the carnitas in a hot dry pan. Leave it alone so the edges crisp, then stir.",8], ["Chop the onion fine. Warm the tortillas."], ["Fill with pork, onion, avocado and salsa. Squeeze over the lemon."]] },
  { id: 'd_cbow', slot: 'd', left: 1, easy: 1, name: "Carnitas rice bowl", min: 12, ing: { carnitas: 6, rice: 1, peppers: .5, salsa: 3, avocado: .5 }, reheat: "Microwave for 2 minutes. Add the avocado cold.",
    steps: [["Slice the pepper. Fry it in a hot pan with the carnitas until the pork is crisp.",8], ["Microwave the rice.",3], ["Pile it up. Top with salsa and avocado."]] },
  { id: 'd_cavo', slot: 'd', left: 1, easy: 1, name: "Chicken, rice and avocado bowl", min: 7, ing: { rotisserie: 6, rice: 1, avocado: .5, cucumber: 1, lemon: .5, oil: .5 }, reheat: "Microwave the chicken and rice for 90 seconds. Add the rest cold.",
    steps: [["Microwave the rice, then the chicken.",4], ["Slice the cucumber and avocado."], ["Pile it all in a bowl. Dress it with the oil, lemon and a pinch of salt."]] },
  { id: 'd_lbol', slot: 'd', left: 1, easy: 1, name: "Lentil bolognese", min: 14, ing: { pasta: 3, lentils: 1, marinara: 1, spinach: 1, oil: .5 }, reheat: "Add a splash of water and microwave for 2 minutes.",
    steps: [["Boil the pasta to the time on the box.",10], ["Warm the lentils in the oil, then add the marinara and simmer.",5], ["Stir in the spinach until it wilts. Toss with the pasta.",1]] },
  { id: 'd_ttac', slot: 'd', left: 1, easy: 1, name: "Crispy tofu tacos", min: 14, ing: { tofu: 7, tortillas: 3, avocado: .5, salsa: 3, arugula: 1, lemon: .25, oil: .5 }, reheat: "Microwave the tofu for a minute. Build the tacos fresh.",
    steps: [["Pat the tofu dry, crumble it and salt it."], ["Fry it in the oil. Leave it alone so it crisps, then stir.",9], ["Warm the tortillas. Fill with tofu, arugula, avocado and salsa. Squeeze over the lemon."]] },
  { id: 'd_grek', slot: 'd', left: 1, easy: 1, name: 'Greek chicken plate', min: 8, ing: { rotisserie: 5, tomato: 3, cucumber: 1.5, feta: 3, hummus: 2, naan: .5, lemon: .25, oil: .5 }, reheat: 'Eat it cold. It packs well.',
    steps: [['Chop the tomatoes and cucumber. Dress them with the oil, lemon and salt.'], ['Warm the chicken and the flatbread.', 2], ['Spread the hummus on a plate. Pile everything on and crumble over the feta.']] },
  { id: 'd_bbow', slot: 'd', left: 1, easy: 1, name: 'Black bean avocado bowl', min: 7, ing: { beans: .5, rice: 1, avocado: .5, salsa: 3, mexblend: 3, yogurt: .25, arugula: 1 }, reheat: 'Microwave the rice and beans for 90 seconds. Add the rest cold.',
    steps: [['Rinse the beans. Microwave them with the rice.', 3], ['Top with cheese while it is hot, then the salsa, avocado and arugula.'], ['Finish with the yogurt.']] },
  /* freezer rescue */
  { id: 'r_skew', slot: 'd', rescue: 1, name: 'Chimichurri chicken skewers', min: 8, ing: { skewers: 4, rice: 1, readyveg: 1 },
    steps: [['Heat the skewers from frozen in a hot pan, turning, or microwave them as the box says.', 6], ['Microwave the rice and vegetables.', 3], ['Put it all on a plate. Done, and faster than delivery.']] },
  { id: 'r_shu', slot: 'd', rescue: 1, name: 'Shu mai and edamame', min: 6, ing: { shumai: 12, edamame: .5 },
    steps: [['Microwave the shu mai under a damp paper towel, as the box says.', 3], ['Microwave the edamame.', 2], ['Dip in the sauce that comes in the box.']] },
  /* gym snack */
  { id: 's_yog', slot: 's', name: 'Yogurt, blueberries and honey', min: 1, ing: { yogurt: 1, blueberries: .25, honey: .5 }, steps: [['Spoon it all into a bowl.']] },
  { id: 's_smoo', slot: 's', name: 'Chocolate protein smoothie', min: 0, ing: { smoothie: 1 }, steps: [['Shake it and drink it.']] },
  { id: 's_bar', slot: 's', name: 'Barebells protein bar', min: 0, ing: { bar: 1 }, steps: [['Keep one in your gym bag.']] },
  { id: 's_cot', slot: 's', name: 'Cottage cheese and banana', min: 1, ing: { cottage: 1, banana: 1, honey: .5 }, steps: [['Slice the banana over the cottage cheese. Add the honey.']] }
].map(m => {
  let k = 0, p = 0;
  for (const [id, q] of Object.entries(m.ing)) { k += PRODUCTS[id].k * q; p += PRODUCTS[id].p * q; }
  return [m.id, { ...m, t: FLAVOR[m.id], tags: [...new Set([...Object.keys(m.ing).flatMap(id => CONTAINS[id]), ...(m.also || [])])], kcal: Math.round(k / 10) * 10, pro: Math.round(p) }];
}));

/* Dishes people name when you ask what they love. Each has the tastes it points to, the closest meals
   here, and other words for it. The planner makes sure the closest ones turn up. */
const DISHES = Object.fromEntries(`
Steak|hearty beef|d_stk d_tips d_steg|ribeye filet sirloin
Steak and eggs|hearty beef egg|d_steg b_stk|
Burgers|hearty beef|d_smsh d_burg|cheeseburger hamburger smash
Meatloaf|hearty beef|d_burg d_tips|
Pot roast|hearty beef|d_tips d_stk|roast beef brisket
Chili|hearty beef|d_chili|
Tacos|mex|d_carn d_pollo d_ctac d_vtac d_ttac|taco
Fish tacos|mex sea fresh|d_cod|
Burritos|mex hearty|l_burr d_cbow d_bbow|burrito chipotle
Burrito bowl|mex|d_cbow d_bbow l_brice|chipotle
Quesadillas|mex hearty|d_ques l_bque|quesadilla
Nachos|mex hearty|d_ques d_chili|
Enchiladas|mex hearty|d_ques d_tsou|
Fajitas|mex|d_pollo d_carn d_cbow|fajita
Carnitas|mex hearty|d_ctac d_cbow|pulled pork
Tortilla soup|soup mex|d_tsou|
Pizza|hearty|d_pizz|pepperoni
Lasagna|pasta tom hearty|d_meat d_vtor d_vgno d_lbol|ziti
Spaghetti and meatballs|pasta hearty|d_meat d_lbol|spaghetti bolognese
Alfredo|pasta hearty|d_gnoc d_vtor|carbonara fettuccine
Mac and cheese|pasta hearty|d_mac d_bmac|macaroni
Ravioli|pasta|d_vtor d_tort|tortellini
Gnocchi|pasta|d_gnoc d_vgno|
Pesto pasta|pasta|d_vtor|pesto
Shrimp scampi|pasta sea|d_shrp|
Chicken parmesan|tom hearty|d_capr d_meat|chicken parm
Eggplant parmesan|tom meatless|d_vgno d_capr|eggplant
Risotto|pasta|d_vgno d_gnoc|
Fried chicken|hearty|d_nugg l_nug|chicken tenders
Chicken nuggets|hearty|d_nugg l_nug|nuggets strips
Wings|hearty|d_nugg d_bbq|buffalo
BBQ|hearty|d_bbq d_bmac|barbecue ribs pulled
Hot dogs|hearty|d_peps|bratwurst sausage
Roast chicken|fresh|d_spro d_capr d_cavo|rotisserie grilled baked
Mashed potatoes|hearty|d_tips|
Grilled cheese|hearty|d_tgc|
Sandwiches|hearty|l_ham l_tava l_capr|sandwich deli sub hoagie blt club
Philly cheesesteak|hearty beef|d_smsh l_ham|cheesesteak
Wraps|fresh|l_wrap l_nug|wrap
Sushi|sea asian fresh|d_shr l_tuna|poke sashimi
Ramen|soup asian|d_wont|pho noodle udon
Pho|soup asian|d_wont|vietnamese
Wonton soup|soup asian|d_wont|dumpling
Dumplings|asian|d_wont|potstickers gyoza dim sum
Pad thai|asian|d_pad d_pbnd|thai noodles
Fried rice|asian|d_frit|
Stir fry|asian|d_shr d_tofu d_bulg d_pbnd l_soy|chinese stirfry
Orange chicken|asian|r_mand|general tso sesame chinese
Teriyaki|asian|d_grch l_soy r_mand|
Beef and broccoli|asian beef|d_bulg|
Korean BBQ|asian beef|d_bulg|bulgogi bibimbap korean
Lo mein|asian|d_pbnd d_pad d_frit|chow mein noodles chinese
Tofu|asian meatless|d_tofu l_tbow d_curt|
Curry|curry|d_curc d_curt d_tikk|indian
Tikka masala|curry|d_tikk d_curc d_pane|indian butter chicken
Butter chicken|curry hearty|d_tikk d_curc|indian
Saag paneer|curry meatless|d_pane|palak indian
Dal|curry meatless|d_curt d_pane|indian
Shawarma|fresh|d_shaw|kebab gyro doner
Gyros|fresh|d_shaw d_grek|gyro greek
Falafel|fresh meatless|l_hveg l_hegg d_bbow|
Hummus and pita|fresh|l_naan l_hegg l_hveg d_grek|mediterranean
Greek salad|fresh tom|d_grek l_med|mediterranean
Caesar salad|fresh|l_wrap l_sw|
Cobb salad|fresh|l_sw l_ctav d_cavo|chopped
Salads|fresh|l_sw l_med l_ctav d_grek d_cavo|salad
Caprese|tom fresh|d_capr l_capr|mozzarella
Poke bowl|sea asian fresh|d_shr l_tuna|
Grain bowls|fresh|d_cavo d_shaw d_bbow|sweetgreen cava bowl
Salmon|sea fresh|d_salm b_lox|
Fish and chips|sea hearty|d_cod d_codt|
White fish|sea fresh|d_codt d_cod|cod tilapia halibut baked
Shrimp|sea|d_shr d_shrp|prawns
Tuna salad|sea fresh|l_tuna|tuna melt
Chicken noodle soup|soup|d_lsou d_ckns l_orzo|chicken soup
Tomato soup|soup tom|d_tgc l_tsou d_tort|
Broccoli cheddar soup|soup|l_broc|panera
Lentil soup|soup|d_lent|lentils
Minestrone|soup tom|d_tort d_lent|vegetable
Black bean soup|soup mex|d_bsou|beans
Beef stew|soup beef hearty|d_chili d_lent|stew
Clam chowder|soup sea|l_broc d_lsou|chowder
French onion soup|soup|d_ckns|
Bacon and eggs|egg hearty|b_bacn b_bec b_eggs|bacon
Breakfast sandwich|egg hearty|b_sand b_bec|mcmuffin
Breakfast burrito|egg mex hearty|b_taco|breakfast tacos
Omelets|egg|b_omel b_eggs|omelette scrambled eggs frittata
Shakshuka|egg tom|b_shak|
Hash browns|egg hearty|b_hash b_bacn b_stk|breakfast potatoes
Avocado toast|fresh|b_aveg b_avo|
Bagels and lox|fresh sea|b_lox b_loxe|bagel cream cheese
Pancakes|sweet hearty|b_panc|waffles french toast
Cereal|sweet|b_joes b_cinn b_coco|
Oatmeal|sweet|b_oats b_pbo|porridge oats overnight
Yogurt and granola|sweet|b_yog b_coco|parfait yogurt
Smoothies|sweet|b_cinn s_smoo|smoothie shake
Peanut butter toast|sweet|b_pbt b_pbo|pbj peanut jelly
Cottage cheese|cot|b_cotf b_cot l_plat|
`.trim().split('\n').map(r => { const [name, t, near, w] = r.split('|'); return [name, { name, t: t.split(' '), near: near.split(' '), words: w }]; }));
/* tapped most often, shown before anyone types */
const POPULAR = ['Tacos', 'Pizza', 'Burgers', 'Steak', 'Sushi', 'Curry', 'Lasagna', 'Chicken noodle soup', 'Fried chicken', 'Stir fry', 'Salads', 'Salmon', 'Mac and cheese', 'Ramen', 'Greek salad', 'BBQ', 'Pad thai', 'Omelets', 'Avocado toast', 'Pancakes'];

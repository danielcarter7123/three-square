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
  // dairy and eggs
  eggs: ['Pasture raised large brown eggs', 'dozen', 12, '', 5.99, 'dairy', 70, 6, 'eggs'],
  yogurt: ['Greek nonfat yogurt, plain', '32 oz tub', 4, 'cup', 5.49, 'dairy', 147, 22.7, 'yog'],
  cottage: ['Small curd cottage cheese', '16 oz tub', 2, 'cup', 2.99, 'dairy', 220, 24, 'cot'],
  milk: ['Organic lactose free 2% milk', 'half gallon', 8, 'cup', 5.69, 'dairy', 120, 8, 'milk', 'lo'],
  cheddar: ['Sliced sharp cheddar', '12 slices', 12, 'slice', 4.79, 'dairy', 110, 7, 'ched', 'st'],
  butter: ['Salted butter', '1 lb, 4 sticks', 32, 'tbsp', 2.99, 'dairy', 100, 0, 'butter', 'st'], // ~
  pancakes: ['Protein Pancakes', '4 pancakes', 1, 'pack', 3.79, 'dairy', 220, 20, 'panc'],
  smoothie: ['Chocolate Almond Protein Smoothie', '16 oz bottle', 1, 'bottle', 3.49, 'dairy', 310, 23, 'smoo'],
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
  pizza: ['Uncured Pepperoni Pizza', '17.6 oz', 4, 'quarter', 5.99, 'freezer', 310, 16, 'pizza'],
  bsand: ['English Muffin Breakfast Sandwich', '2 pack', 2, 'sandwich', 4.99, 'freezer', 350, 18, 'bsand'],
  fries: ['Seasoned Waffle Cut Fries', '20 oz bag', 20, 'oz', 3.99, 'freezer', 47, .7, 'fries'],
  hash: ['Hashbrowns', '22.5 oz', 22.5, 'oz', 2.99, 'freezer', 53, .6, 'hash'], // ~
  mash: ['Mashed potatoes', '28 oz bag', 6, 'cup', 4.49, 'freezer', 150, 3, 'mash'],
  skewers: ['Grilled Chimichurri Chicken Thigh Skewers', '6 skewers', 6, 'skewer', 7.99, 'freezer', 70, 9.5, 'skew', 'bk'],
  shumai: ['Chicken Shu Mai', '18 pieces', 18, 'piece', 3.99, 'freezer', 21.7, 1.83, 'shu', 'bk'],
  burrito: ['Chicken Sausage Breakfast Burrito', 'each', 1, '', 4.49, 'freezer', 550, 25, 'burr', 'bk'],
  // pantry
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
  salsa: ['Salsa Autentica', '12 oz jar', 24, 'tbsp', 2.49, 'pantry', 5, 0, 'salsa'],
  pb: ['Creamy salted peanut butter', '16 oz jar', 28, 'tbsp', 2.49, 'pantry', 95, 4, 'pb', 'st'], // ~
  honey: ['Clover honey', '12 oz jar', 16, 'tbsp', 3.99, 'pantry', 60, 0, 'honey', 'st'],
  soyaki: ['Soyaki', '21 oz bottle', 34, 'tbsp', 3.99, 'pantry', 40, 1, 'soy', 'st'],
  oil: ['Extra virgin olive oil', '16.9 oz bottle', 33, 'tbsp', 8.99, 'pantry', 120, 0, 'oil', 'st'],
  bagelseas: ['Everything but the Bagel seasoning', '2.3 oz jar', 30, 'tsp', 1.99, 'pantry', 5, 0, 'ebtb', 'st'],
  bar: ['Barebells protein bar', 'each', 1, '', 2.49, 'pantry', 200, 20, 'bar'] // ~
}).map(([id, a]) => [id, { id, name: a[0], size: a[1], per: a[2], unit: a[3], price: a[4], sec: a[5], k: a[6], p: a[7], ico: a[8], st: a[9] === 'st', fr: a[9] === 'fr', bk: a[9] === 'bk', lo: a[9] === 'lo' || a[5] === 'bread' }]));

const SECTIONS = { produce: 'Produce', meat: 'Meat, fish and ready to eat', dairy: 'Dairy, eggs and dips', bread: 'Bread', freezer: 'Freezer', pantry: 'Shelves' };

/* Recipes. ing is for ONE serving. slot: b breakfast, l lunch, d dinner, r freezer rescue, s snack.
   left: true  a second serving makes a good lunch tomorrow
   early: 1    fresh fish, cook in the first two days
   easy: 1     a night off: heat it up, or one pan and about 15 minutes
   h: 1 or 2   hearty, the planner leans toward these, 2 most of all
   rare: 1     only when you pick it yourself. Tomato, cottage cheese and lighter plates live here
   tags are what the "I don't eat" setting removes. Steps can carry a timer in minutes. */
const MEALS = Object.fromEntries([
  /* breakfast */
  { id: 'b_lox', slot: 'b', rare: 1, name: 'Smoked salmon bagel', min: 6, ing: { bagels: 1, cottage: .5, lox: 2, cucumber: .5, bagelseas: 1 }, tags: ['fish'],
    steps: [['Split the bagel and toast it.', 3], ['Spread the cottage cheese over both halves. It does the job of cream cheese with far more protein.'], ['Slice the cucumber thin. Lay on the salmon, then the cucumber, then a pinch of seasoning.']] },
  { id: 'b_yog', slot: 'b', name: 'Blueberry granola bowl', min: 2, ing: { yogurt: 1.25, blueberries: .5, granola: .33, honey: .5 }, tags: [],
    steps: [['Microwave the blueberries for 30 seconds so they turn syrupy.'], ['Spoon the yogurt into a bowl. Add the berries, granola and honey.']] },
  { id: 'b_taco', slot: 'b', h: 1, name: 'Egg and sausage tacos', min: 10, ing: { eggs: 3, sausage: 1, tortillas: 2, mexblend: 2, salsa: 2, avocado: .25 }, tags: ['eggs'],
    steps: [['Slice the sausage. Cook it in a hot pan until browned and 165°F inside.', 7], ['Beat the eggs with a pinch of salt. Pour them in and stir until just set, about a minute.'], ['Warm the tortillas for 20 seconds in the microwave. Fill with eggs and sausage, then cheese, salsa and avocado.']] },
  { id: 'b_stk', slot: 'b', wk: 1, h: 2, name: 'Steak and eggs', min: 14, ing: { steak: 6, eggs: 3, hash: 4.5, butter: .5 }, tags: ['beef', 'eggs'],
    steps: [['Put the hash browns in the toaster or a hot pan, about two patties each.', 8], ['Pat the steak dry and salt it. Lay it in a very hot pan and leave it alone.', 4], ['Flip. For medium rare pull it at 130°F, for medium 140°F. USDA says 145°F.', 3], ['Rest the steak on a plate. Turn the pan down, melt the butter and fry the eggs in it.', 3], ['Slice the steak against the grain. Eggs on top.']] },
  { id: 'b_bec', slot: 'b', h: 1, name: 'Bacon, egg and cheese', min: 9, ing: { muffins: 1, eggs: 2, bacon: 2, cheddar: 1 }, tags: ['eggs', 'pork'],
    steps: [['Start the bacon in a cold pan on medium. Turn it once.', 7], ['Toast the English muffin.'], ['Crack the eggs into the bacon pan. Break the yolks, fold them over and lay the cheddar on top.', 2], ['Stack it all in the muffin.']] },
  { id: 'b_sand', slot: 'b', h: 1, name: 'Freezer breakfast sandwich', min: 3, ing: { bsand: 1, milk: 1.5, banana: 1 }, tags: ['eggs', 'pork'],
    steps: [['Microwave the sandwich the way the box says. The middle is very hot.', 2], ['Pour a big glass of milk, grab a banana, go.']] },
  { id: 'b_joes', slot: 'b', name: "Joe's O's with protein granola", min: 1, ing: { joes: 1.5, granola: .25, milk: 1.25, banana: 1 }, tags: [],
    steps: [['Cereal in the bowl, granola on top, sliced banana, milk. That is the whole recipe.']] },
  { id: 'b_cinn', slot: 'b', name: 'Cinnamon cereal and a smoothie', min: 1, ing: { cinn: 1, milk: .75, smoothie: 1 }, tags: [],
    steps: [['Pour the cereal, pour the milk. The smoothie on the side carries the protein.']] },
  { id: 'b_coco', slot: 'b', name: 'Cocoa crunch yogurt bowl', min: 1, ing: { yogurt: 1, cocoa: 1, banana: 1, honey: .5 }, tags: [],
    steps: [['Spoon the yogurt into a bowl and stir in the honey.'], ['Pour the cereal over so it stays crunchy. Slice on the banana.']] },
  { id: 'b_panc', slot: 'b', h: 1, name: 'Protein pancakes and sausage', min: 4, ing: { pancakes: 1, maple: 4, honey: .5 }, tags: ['eggs'],
    steps: [['Brown the sausage links in a pan, or microwave them as the pack says.', 3], ['Microwave the pancakes for 30 seconds.'], ['Honey or syrup over everything.']] },
  { id: 'b_eggs', slot: 'b', h: 1, name: 'Cheesy eggs on toast', min: 6, ing: { eggs: 3, cheddar: 1, sourdough: 2, butter: .5 }, tags: ['eggs'],
    steps: [['Put the bread in the toaster. Beat the eggs with a pinch of salt.'], ['Melt the butter on medium-low. Pour in the eggs and stir slowly.', 2], ['Tear in the cheddar while they are still a little wet. Pile it on the toast.']] },
  { id: 'b_oats', slot: 'b', name: 'Peanut butter banana oats', min: 4, ing: { oats: .5, yogurt: 1, pb: 1, banana: 1, blueberries: .25 }, tags: [],
    steps: [['Microwave the oats with 1 cup of water.', 2], ['Stir in the yogurt until creamy.'], ['Slice the banana on top. Add the peanut butter and blueberries.']] },
  { id: 'b_cot', slot: 'b', rare: 1, name: 'Tomato cottage cheese bowl', min: 4, ing: { cottage: 1, tomato: 2, cucumber: 1, sourdough: 1, bagelseas: 1, oil: .5 }, tags: [],
    steps: [['Toast the sourdough. Chop the tomatoes and cucumber.'], ['Spoon the cottage cheese into a bowl and pile the vegetables on top.'], ['Finish with the oil and seasoning. Scoop it up with the toast.']] },
  { id: 'b_shak', slot: 'b', rare: 1, name: 'Eggs in spicy tomato', min: 14, wk: 1, ing: { marinara: .75, eggs: 3, feta: 2, spinach: 1, sourdough: 1 }, tags: ['eggs'],
    steps: [['Simmer the marinara in a small pan. Stir in the spinach and a pinch of chili flakes if you have some.', 3], ['Make three dents with a spoon and crack an egg into each. Cover with a lid.', 6], ['Toast the sourdough while the whites set.'], ['Scatter over the feta and eat it from the pan.']] },
  { id: 'b_burr', slot: 'b', rescue: 1, name: 'Freezer breakfast burrito', min: 4, ing: { burrito: 1 }, tags: ['eggs'],
    steps: [['Unwrap the burrito, wrap it in a damp paper towel and microwave. Check the pack for your wattage.', 3], ['Let it stand for a minute. The middle is very hot.']] },

  /* lunch */
  { id: 'l_ham', slot: 'l', h: 1, name: 'Ham and cheddar sandwich', min: 4, ing: { sourdough: 2, ham: 4, cheddar: 1 }, tags: ['pork'],
    steps: [['Bread, ham, cheddar, bread. Mustard or mayo if you have it.'], ['Good cold. Better pressed in a hot pan until the cheese melts.', 4]] },
  { id: 'l_burr', slot: 'l', h: 1, name: 'Beef and bean burrito', min: 3, ing: { bburrito: 1, salsa: 3, yogurt: .25 }, tags: ['beef'],
    steps: [['Microwave the burrito the way the pack says.', 3], ['Dip it in salsa and a spoon of the yogurt, which passes for sour cream.']] },
  { id: 'l_wrap', slot: 'l', name: 'Chicken Caesar wrap', min: 0, ing: { wrap: 1 }, tags: ['fish', 'eggs', 'soy'],
    steps: [['Open it. Pour the dressing in. Eat it.']] },
  { id: 'l_nug', slot: 'l', h: 1, name: 'Spicy chicken wraps', min: 12, hands: 3, ing: { nuggets: 9, tortillas: 2, mexblend: 2, arugula: 1, yogurt: .13 }, tags: [],
    steps: [['Heat the nuggets in the oven or air fryer until crisp, as the pack says.', 10], ['Warm the tortillas for 20 seconds in the microwave.'], ['Chop the nuggets. Roll them up with the cheese, greens and a spoon of yogurt.']] },
  { id: 'l_tuna', slot: 'l', name: 'Tuna avocado toast', min: 6, ing: { tuna: 1, sourdough: 2, avocado: .5, lemon: .25, arugula: 1, bagelseas: 1 }, tags: ['fish'],
    steps: [['Toast the sourdough. Drain the tuna.'], ['Mash the avocado with lemon juice and salt. Fold in the tuna.'], ['Pile it on the toast with the seasoning and arugula.']] },
  { id: 'l_naan', slot: 'l', name: 'Turkey hummus flatbread', min: 5, ing: { naan: 1, turkey: 3, hummus: 2, cucumber: .5, arugula: 1, feta: 2 }, tags: [],
    steps: [['Warm the flatbread in a dry pan or the toaster.', 2], ['Spread on the hummus. Add the turkey, sliced cucumber, arugula and feta.'], ['Fold it and eat.']] },
  { id: 'l_sw', slot: 'l', name: 'Southwest chicken salad', min: 4, ing: { swkit: .5, rotisserie: 5, beans: .25 }, tags: [],
    steps: [['Put half the salad kit in a bowl with half its dressing. Clip the bag shut for next time.'], ['Rinse the beans. Add them with the chicken and toss.']] },
  { id: 'l_med', slot: 'l', rare: 1, name: 'Mediterranean chicken salad', min: 4, ing: { medkit: .5, rotisserie: 5, hummus: 2, tomato: 2 }, tags: [],
    steps: [['Put half the salad kit in a bowl with half its dressing. Clip the bag shut for next time.'], ['Top with the chicken, chopped tomatoes and a spoon of hummus.']] },
  { id: 'l_soy', slot: 'l', name: 'Soyaki chicken rice bowl', min: 5, ing: { rice: 1, rotisserie: 5, edamame: .5, cucumber: 1, soyaki: 1, scallion: 1 }, tags: ['soy'],
    steps: [['Microwave the rice and edamame together.', 3], ['Add the chicken and Soyaki. Microwave for 45 seconds more.'], ['Top with sliced cucumber and green onion.']] },
  { id: 'l_len', slot: 'l', rare: 1, name: 'Lentil, egg and feta bowl', min: 11, ing: { lentils: 1.25, eggs: 2, feta: 3, tomato: 2, arugula: 1, oil: .5, lemon: .25 }, tags: ['eggs'],
    steps: [['Boil the eggs for 8 minutes, then cool them under cold water.', 8], ['Tip the lentils into a bowl. Dress with oil, lemon and salt.'], ['Add the arugula, chopped tomatoes, feta and halved eggs.']] },

  /* dinner */
  { id: 'd_stk', slot: 'd', left: 1, h: 1, name: 'Strip steak and crispy potatoes', min: 32, hands: 12, ing: { steak: 8, potato: 8, readyveg: 1, butter: 1 }, tags: ['beef'], reheat: 'Heat the potatoes for 90 seconds. Slice the steak cold over the top so it does not overcook.',
    steps: [['Heat the oven to 425°F. Halve the potatoes, toss with half the butter, melted, and plenty of salt. Roast.', 28], ['With 12 minutes left, pat the steak dry and salt it. Lay it in a very hot pan and leave it alone.', 4], ['Flip. For medium rare pull it at 130°F, for medium 140°F. USDA says 145°F.', 4], ['Rest the steak with the rest of the butter on top. Microwave the vegetables.', 4], ['Slice against the grain and pour the pan juices over.']] },
  { id: 'd_tips', slot: 'd', left: 1, h: 1, name: 'Steak tips and mashed potatoes', min: 15, ing: { tips: 8, mash: 1.5, readyveg: 1 }, tags: ['beef', 'soy'], reheat: 'Microwave for 2 minutes. Stir the potatoes halfway.',
    steps: [['Get a pan very hot. Add the steak tips in one layer and leave them until they brown.', 4], ['Turn them and cook until they are done how you like. USDA says 145°F.', 4], ['Microwave the mashed potatoes as the bag says, then the vegetables.', 5], ['Mash down, steak on top, pan juices over it all.']] },
  { id: 'd_smsh', slot: 'd', left: 1, h: 2, name: 'Smash burger and waffle fries', min: 25, hands: 10, ing: { grbeef: 6, buns: 1, cheddar: 1, fries: 4, onion: .25, butter: .5 }, tags: ['beef'], reheat: 'Microwave the patties for 60 seconds and build it on a fresh bun.',
    steps: [['Heat the oven to 425°F. Bake the fries on a tray, as the bag says.', 20], ['Slice the onion thin. Split the beef into two loose balls per person.'], ['Toast the buns in the butter in a very hot pan. Take them out.', 1], ['Put the beef in the pan and smash it flat with a spatula. Press the onion in, salt it, leave it to crust.', 3], ['Flip, add the cheddar and cook to 160°F.', 2], ['Stack both patties in the bun.']] },
  { id: 'd_mac', slot: 'd', left: 1, h: 2, name: 'Cheeseburger mac and cheese', min: 18, ing: { macbox: .5, grbeef: 6, mexblend: 2, milk: .13, butter: 1, readyveg: 1 }, tags: ['beef'], reheat: 'Add a splash of milk and microwave for 2 minutes, stirring once.',
    steps: [['Boil the macaroni from the box.', 8], ['Brown the beef in a pan with salt and pepper until cooked through, 160°F.', 7], ['Drain the pasta. Stir in the butter, milk and cheese packet.'], ['Fold in the beef and the shredded cheese. Microwave the vegetables and stir them in, or hide them on the side.', 2]] },
  { id: 'd_carn', slot: 'd', left: 1, h: 1, name: 'Carne asada tacos', min: 16, ing: { carne: 8, tortillas: 3, mexblend: 2, avocado: .5, onion: .25, salsa: 2 }, tags: ['beef'], reheat: 'Microwave the steak for 60 seconds, then fill fresh tortillas.',
    steps: [['Get a pan very hot. Lay the steak in flat.', 4], ['Flip and cook until charred at the edges, 145°F inside.', 3], ['Chop the onion fine and slice the avocado while the steak rests.', 3], ['Slice it thin against the grain, then chop it.'], ['Warm the tortillas. Steak, cheese, onion, avocado, salsa.']] },
  { id: 'd_shaw', slot: 'd', left: 1, h: 1, name: 'Shawarma chicken bowl', min: 25, ing: { shawarma: 8, rice: 1, cucumber: 1.5, hummus: 2, yogurt: .25, arugula: 1, lemon: .25 }, tags: [], reheat: 'Microwave the chicken and rice for 2 minutes. Add the salad and hummus cold.',
    steps: [['Heat the oven to 425°F. Lay the thighs flat on a foil-lined tray.'], ['Roast until charred at the edges and 165°F inside.', 20], ['Chop the cucumber. Stir the lemon juice and a pinch of salt into the yogurt.'], ['Microwave the rice.', 3], ['Rest the chicken for 3 minutes, then slice it. Build the bowl: rice, arugula, chicken, salad, hummus, lemon yogurt.']] },
  { id: 'd_pollo', slot: 'd', left: 1, name: 'Pollo asado tacos', min: 20, ing: { pollo: 8, tortillas: 3, avocado: .5, salsa: 3, onion: .25, lemon: .25, arugula: 1 }, tags: [], reheat: 'Microwave the chicken for 90 seconds, then fill fresh tortillas.',
    steps: [['Get a pan very hot. Lay in the thighs and leave them alone.', 7], ['Flip and cook until 165°F inside.', 6], ['Slice the avocado and finely chop the onion.'], ['Rest the chicken for 3 minutes, then chop it small.'], ['Warm the tortillas. Fill with chicken, avocado, onion, salsa, arugula and a squeeze of lemon.']] },
  { id: 'd_salm', slot: 'd', left: 1, early: 1, name: 'Salmon, potatoes and sprouts', min: 35, hands: 8, ing: { salmon: 8, potato: 6, sprouts: 2, lemon: .25, oil: .5 }, tags: ['fish'], reheat: 'Good cold. Flake the salmon over the vegetables with extra lemon.',
    steps: [['Heat the oven to 425°F. Halve the potatoes and sprouts.'], ['Toss them on a tray with the oil and plenty of salt. Roast.', 18], ['Push the vegetables aside and add the salmon. Roast until it flakes, 145°F inside.', 11], ['Squeeze the lemon over everything.']] },
  { id: 'd_grch', slot: 'd', left: 1, name: 'Sticky ground chicken bowl', min: 14, ing: { grchicken: 8, readyveg: 1.5, rice: 1, soyaki: 2, scallion: 2 }, tags: ['soy'], reheat: 'Microwave for 2 minutes with a splash of water.',
    steps: [['Brown the chicken in a hot pan, breaking it up. Let it get crisp in places and cook to 165°F.', 7], ['Add the vegetables and a splash of water. Cover.', 3], ['Pour in the Soyaki and let it bubble until sticky. Microwave the rice meanwhile.', 2], ['Spoon it over the rice and scatter with green onion.']] },
  { id: 'd_meat', slot: 'd', left: 1, h: 1, name: 'Meatball pasta', min: 18, ing: { meatballs: 8, pasta: 2.5, marinara: .75, spinach: 1, parm: 2 }, tags: [], reheat: 'Microwave for 2 minutes, stir, then 30 seconds more.',
    steps: [['Boil a pot of salted water. Cook the pasta to the time on the bag.', 9], ['Brown the meatballs in a wide pan.', 5], ['Add the marinara, cover and simmer until the meatballs are 165°F inside.', 5], ['Stir in the spinach and drained pasta. Finish with parmesan.']] },
  { id: 'd_burg', slot: 'd', left: 1, h: 1, name: 'Burger bowl with crispy potatoes', min: 30, hands: 12, ing: { grbeef: 8, potato: 6, arugula: 2, mexblend: 3, onion: .25, oil: .5 }, tags: ['beef'], reheat: 'Microwave the beef and potatoes for 90 seconds, then add fresh greens.',
    steps: [['Heat the oven to 425°F. Quarter the potatoes, toss with oil and salt, and roast until golden.', 25], ['With 10 minutes to go, press the beef flat in a hot pan. Leave it to crust, then break it up and cook to 160°F.', 7], ['Melt the cheese over the beef. Chop the onion.'], ['Build the bowl on arugula: beef, potatoes, onion. Ketchup and mustard are welcome.']] },
  { id: 'd_chili', slot: 'd', left: 1, h: 1, name: 'Beef and bean chili', min: 25, hands: 10, ing: { grbeef: 8, beans: .5, salsa: 6, marinara: .5, onion: .5, mexblend: 2, yogurt: .13 }, tags: ['beef'], reheat: 'Microwave for 2 minutes and stir. It tastes better the second day.',
    steps: [['Chop the onion. Brown it with the beef in a deep pan until the beef is cooked through.', 8], ['Rinse the beans. Add them with the salsa, marinara and half a cup of water.'], ['Simmer until thick.', 14], ['Top with cheese and a spoon of yogurt.']] },
  { id: 'd_peps', slot: 'd', left: 1, h: 1, name: 'Sheet pan sausage and peppers', min: 35, hands: 8, ing: { sausage: 2.5, peppers: 1.5, potato: 6, onion: .5, oil: .5 }, tags: [], reheat: 'Microwave for 2 minutes, or crisp it up in a hot pan.',
    steps: [['Heat the oven to 425°F. Halve the potatoes and slice the peppers and onion.'], ['Toss it all on a tray with the oil and salt. Lay the sausages on top.'], ['Roast, turning once, until the sausages are 165°F inside.', 28], ['Slice the sausages and eat straight from the tray.']] },
  { id: 'd_pest', slot: 'd', rare: 1, left: 1, name: 'Pesto chicken and lentils', min: 20, ing: { chbreast: 8, lentils: 1, pesto: 2, tomato: 3, arugula: 1, oil: .5 }, tags: [], reheat: 'Good cold, or microwave for 90 seconds.',
    steps: [['Slice each breast through the middle into two thin pieces. Salt both sides.'], ['Cook in the oil on medium-high.', 5], ['Flip and cook until 165°F inside.', 5], ['Warm the lentils in the same pan with the chopped tomatoes.', 2], ['Slice the chicken over the lentils and arugula. Spoon on the pesto.']] },
  { id: 'd_tofu', slot: 'd', rare: 1, left: 1, name: 'Crispy peanut tofu', min: 20, ing: { tofu: 8, stirfry: 2, rice: 1, soyaki: 2, pb: 1, scallion: 1, oil: .5 }, tags: ['soy'], reheat: 'Microwave for 2 minutes with a splash of water.',
    steps: [['Pat the tofu dry and tear it into chunks. Rough edges get crispier.'], ['Fry in the oil on medium-high, turning now and then, until golden.', 10], ['Add the vegetables and toss.', 4], ['Stir the Soyaki, peanut butter and a splash of hot water together. Pour it over. Microwave the rice.'], ['Serve over the rice with green onion.']] },
  { id: 'd_gnoc', slot: 'd', left: 1, easy: 1, name: 'Sausage gnocchi skillet', min: 15, ing: { sausage: 2.5, gnocchi: 6, spinach: 2, parm: 3, oil: .5 }, tags: [], reheat: 'Microwave for 2 minutes with a splash of water.',
    steps: [['Slice the sausage. Brown it in the oil until 165°F inside.', 7], ['Add the gnocchi straight from the pack with a splash of water. Cover.', 3], ['Take off the lid and let everything turn golden.', 3], ['Wilt in the spinach and finish with parmesan.']] },
  { id: 'd_steg', slot: 'd', easy: 1, h: 2, name: 'Steak and eggs', min: 14, ing: { steak: 8, eggs: 2, hash: 4.5, butter: .5 }, tags: ['beef', 'eggs'],
    steps: [['Put the hash browns in the toaster or a hot pan, about two patties each.', 8], ['Pat the steak dry and salt it. Lay it in a very hot pan and leave it alone.', 4], ['Flip. For medium rare pull it at 130°F, for medium 140°F. USDA says 145°F.', 4], ['Rest the steak. Turn the pan down, melt the butter and fry the eggs in it.', 3], ['Slice the steak, eggs on top, done.']] },
  { id: 'd_bmac', slot: 'd', left: 1, easy: 1, h: 2, name: 'BBQ chicken mac and cheese', min: 12, ing: { macbox: .5, bbqch: 8, butter: 1, milk: .13, scallion: 1 }, tags: [], reheat: 'Add a splash of milk and microwave for 2 minutes, stirring once.',
    steps: [['Boil the macaroni from the box.', 8], ['Microwave the pulled chicken until steaming hot.', 3], ['Drain the pasta. Stir in the butter, milk and cheese packet.'], ['Pile the chicken on top. Green onion if you feel fancy.']] },
  { id: 'd_bbq', slot: 'd', left: 1, easy: 1, h: 1, name: 'BBQ chicken sandwich and fries', min: 22, hands: 4, ing: { bbqch: 8, buns: 1, cheddar: 1, fries: 4 }, tags: [], reheat: 'Microwave the chicken for 90 seconds and build a fresh sandwich.',
    steps: [['Heat the oven to 425°F. Bake the fries on a tray, as the bag says.', 20], ['Microwave the pulled chicken until steaming hot. Toast the buns.', 3], ['Chicken and cheddar in the bun, fries on the side.']] },
  { id: 'd_pizz', slot: 'd', left: 1, easy: 1, h: 1, name: 'Pepperoni pizza night', min: 14, hands: 2, ing: { pizza: 2, arugula: 1.5, parm: 1, oil: .5 }, tags: ['pork'], reheat: 'Crisp the slices in a dry pan with a lid on.',
    steps: [['Heat the oven as hot as the box says. Bake the pizza straight from the freezer.', 12], ['Toss the greens with the oil, parmesan and salt.'], ['Cut it in four. Two quarters is one serving. Pile the greens on top or beside it.']] },
  { id: 'd_nugg', slot: 'd', left: 1, easy: 1, h: 1, name: 'Spicy nuggets and waffle fries', min: 22, hands: 3, ing: { nuggets: 9, fries: 4, readyveg: 1, yogurt: .5 }, tags: [], reheat: 'Back in the oven or air fryer for 5 minutes. The microwave makes them soft.',
    steps: [['Heat the oven to 425°F. Bake the fries on a tray, as the bag says.', 20], ['Add the nuggets to the tray for the last 10 minutes.', 10], ['Microwave the vegetables. Stir salt and pepper into the yogurt for a dip.', 3]] },
  { id: 'd_ques', slot: 'd', left: 1, easy: 1, h: 1, name: 'Chicken quesadillas', min: 10, ing: { rotisserie: 5, tortillas: 3, mexblend: 5, salsa: 3, avocado: .5 }, tags: [], reheat: 'Crisp them in a dry pan for 2 minutes a side.',
    steps: [['Scatter cheese and chicken over half of each tortilla. Fold.'], ['Cook in a dry pan on medium until crisp and melted.', 3], ['Flip.', 2], ['Cut into wedges. Salsa and avocado on the side.']] },
  { id: 'd_bulg', slot: 'd', left: 1, easy: 1, name: 'Beef bulgogi rice bowl', min: 12, ing: { bulgogi: 8, rice: 1, readyveg: 1, eggs: 1, scallion: 2 }, tags: ['beef', 'eggs', 'soy'], reheat: 'Microwave for 2 minutes. Skip the egg or fry a fresh one.',
    steps: [['Cook the bulgogi in a hot pan, breaking it up as it thaws, until browned and cooked through.', 7], ['Push it aside, add the vegetables and a splash of water.', 3], ['Microwave the rice. Fry the egg in a corner of the pan.', 3], ['Rice first, then beef and vegetables, egg on top, green onion over it all.']] },
  { id: 'd_shr', slot: 'd', easy: 1, name: 'Soyaki shrimp stir fry', min: 12, ing: { shrimp: 8, stirfry: 2, rice: 1, edamame: .5, soyaki: 2, oil: .5 }, tags: ['shellfish', 'soy'],
    steps: [['Put the shrimp in a bowl of cold water to thaw. Drain and pat dry.', 5], ['Fry the vegetables in the oil on high heat.', 3], ['Add the shrimp and edamame. Cook until the shrimp turn opaque and curl.', 3], ['Pour in the Soyaki and toss. Serve over microwaved rice.']] },
  { id: 'r_mand', slot: 'd', easy: 1, name: 'Mandarin orange chicken', min: 20, hands: 5, ing: { mandarin: 1.5, readyveg: 1.5, rice: .75 }, tags: ['soy'],
    steps: [['Heat the oven to 400°F. Spread the frozen chicken on a tray, keeping the sauce packets out.'], ['Bake until crisp, shaking halfway. Check the bag for the full time.', 18], ['Microwave the vegetables and rice with a splash of water.', 3], ['Warm the sauce, toss the chicken in half of it, and serve.']] },
  /* freezer rescue */
  { id: 'r_skew', slot: 'd', rescue: 1, name: 'Chimichurri chicken skewers', min: 8, ing: { skewers: 4, rice: 1, edamame: .33 }, tags: [],
    steps: [['Heat the skewers from frozen in a hot pan, turning, or microwave them as the box says.', 6], ['Microwave the rice and edamame.', 3], ['Put it all on a plate. Done, and faster than delivery.']] },
  { id: 'r_shu', slot: 'd', rescue: 1, name: 'Shu mai and edamame', min: 6, ing: { shumai: 12, edamame: .5 }, tags: ['soy', 'shellfish'],
    steps: [['Microwave the shu mai under a damp paper towel, as the box says.', 3], ['Microwave the edamame.', 2], ['Dip in the sauce that comes in the box.']] },
  /* gym snack */
  { id: 's_yog', slot: 's', name: 'Yogurt, blueberries and honey', min: 1, ing: { yogurt: 1, blueberries: .25, honey: .5 }, tags: [], steps: [['Spoon it all into a bowl.']] },
  { id: 's_smoo', slot: 's', name: 'Chocolate protein smoothie', min: 0, ing: { smoothie: 1 }, tags: [], steps: [['Shake it and drink it.']] },
  { id: 's_bar', slot: 's', name: 'Barebells protein bar', min: 0, ing: { bar: 1 }, tags: [], steps: [['Keep one in your gym bag.']] },
  { id: 's_cot', slot: 's', rare: 1, name: 'Cottage cheese and banana', min: 1, ing: { cottage: 1, banana: 1, honey: .5 }, tags: [], steps: [['Slice the banana over the cottage cheese. Add the honey.']] }
].map(m => {
  let k = 0, p = 0;
  for (const [id, q] of Object.entries(m.ing)) { k += PRODUCTS[id].k * q; p += PRODUCTS[id].p * q; }
  return [m.id, { ...m, kcal: Math.round(k / 10) * 10, pro: Math.round(p) }];
}));

const AVOID = { fish: 'Fish', shellfish: 'Shellfish', beef: 'Beef', pork: 'Pork', eggs: 'Eggs', soy: 'Soy' };

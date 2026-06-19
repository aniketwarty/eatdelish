// Pure recipe domain module — types, helpers, and seed data.
// IMPORTANT: keep this file free of server-only imports (db, postgres, fs).
// It's imported by Client Components (RecipeCard, RecipeBrowser), so anything
// heavy here would leak into the browser bundle. Data access lives in
// backend/queries.ts; this is just the shape, helpers, and the seed list.

// Named sections of lines, e.g. { "For the sauce": ["2 tbsp soy", ...] }.
// A recipe can have one section (the common case) or several.
export type Sections = Record<string, string[]>;

export type Recipe = {
  id?: number;
  slug: string;
  title: string;
  ingredients: Sections;
  instructions: Sections;
  tags: string[];
};

// A few suggested tags to prompt editors in the admin form.
export const SUGGESTED_TAGS = [
  "Sandwich",
  "Curry",
  "Stir-fry",
  "Vegetarian",
  "Vegan",
  "High-protein",
  "One-pot",
  "15 min or less",
];

// Turn a title into a URL-safe slug. Used by the admin form.
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Flatten all section lines, e.g. to count ingredients across sections.
export function flattenSections(sections: Sections): string[] {
  return Object.values(sections).flat();
}

// export const SEED_RECIPES: Recipe[] = [
//   // ───────────────────────── Sandwiches ─────────────────────────
//   {
//     slug: "potato-masala-sandwich",
//     title: "Potato Masala Sandwich",
//     tags: ["Sandwich", "Vegetarian"],
//     ingredients: {
//       "Potato filling": [
//         "3 medium potatoes",
//         "1 tsp turmeric",
//         "2 tsp chilli powder / paprika",
//         "2 tsp garam masala / chaat masala",
//         "1 tsp cumin seeds",
//         "Cilantro",
//         "2 tbsp lemon juice",
//         "1 cup finely chopped onions (optional)",
//         "Salt, to taste",
//       ],
//       "To assemble": [
//         "Bread",
//         "Cheese slice",
//         "Ketchup",
//         "Green cilantro chutney (store-bought at any Indian store)",
//         "Butter",
//       ],
//     },
//     instructions: {
//       "Potato filling": [
//         "Boil the potatoes in a pressure cooker or pot of water (a pressure cooker is faster and recommended, but any method works).",
//         "Peel the potatoes and cut into small pieces.",
//         "Heat oil in a pan, add cumin seeds and let them crackle, then add onions and saute till translucent.",
//         "Add turmeric, chilli powder and garam masala, then the boiled potatoes; mix well.",
//         "Add salt and lemon juice, mix, and cook covered 3-5 min on medium. Uncover, mix and garnish with cilantro. (Skip the onions if you don't have them.)",
//       ],
//       Assembly: [
//         "Butter 2 slices of bread. Spread green chutney (or hot sauce) on one slice and ketchup on the other.",
//         "Add a cheese slice on one side and a good amount of potato filling, then close with the other slice.",
//         "Butter the top, place buttered-side down on a hot pan, then butter the other side.",
//         "Press so the filling stays in, flip, and cook till both sides are golden brown.",
//         "Cut in half and enjoy!",
//       ],
//     },
//   },
//   {
//     slug: "cucumber-hummus-sandwich",
//     title: "Cucumber Hummus Sandwich",
//     tags: ["Sandwich", "Vegetarian", "15 min or less"],
//     ingredients: {
//       Ingredients: [
//         "2 slices of bread",
//         "1 cucumber",
//         "1 cheese slice",
//         "Some greens (baby spinach, lettuce or other)",
//         "Hummus (any flavour you like)",
//         "Ketchup / hot sauce",
//         "Butter",
//       ],
//     },
//     instructions: {
//       Assembly: [
//         "Butter both slices of bread and lightly toast on a pan / griddle.",
//         "Spread hummus on one slice.",
//         "Add greens and cucumber slices on top of the hummus.",
//         "Add ketchup / hot sauce and the cheese slice on the other slice.",
//         "Put the two halves together, cut in half and enjoy!",
//       ],
//     },
//   },
//   {
//     slug: "avocado-mushroom-sandwich",
//     title: "Avocado Mushroom Sandwich",
//     tags: ["Sandwich", "Vegetarian"],
//     ingredients: {
//       Ingredients: [
//         "2 slices of bread",
//         "1/2 avocado, sliced",
//         "1 to 2 portobello mushrooms",
//         "Hot sauce / mango pickle / chipotle sauce",
//         "1/2 tsp salt",
//         "Pepper",
//         "Olive oil",
//         "Lemon (optional)",
//         "Butter",
//       ],
//     },
//     instructions: {
//       Assembly: [
//         "Slice the portobello mushrooms. Heat olive oil in a pan and saute with salt and pepper, flipping so both sides turn golden brown.",
//         "Butter both slices of bread and lightly toast on the pan.",
//         "Spread hot sauce / chipotle / mango pickle (whatever you have) on both slices.",
//         "Arrange the sauteed mushrooms and avocado slices on one slice. Optionally squeeze some lemon over the avocado.",
//         "Put the other slice on top, cut in half and enjoy!",
//       ],
//     },
//   },
//   {
//     slug: "tikka-sandwich",
//     title: "Paneer / Tofu / Chicken Tikka Sandwich",
//     tags: ["Sandwich", "High-protein"],
//     ingredients: {
//       Marinade: [
//         "Yogurt",
//         "Turmeric powder",
//         "Chilli powder",
//         "Garam masala powder",
//         "Ginger garlic paste",
//         "Lemon juice",
//         "Cumin powder",
//         "Chaat masala (optional)",
//       ],
//       Other: [
//         "Your protein: paneer, tofu or chicken",
//         "Bread",
//         "Lettuce",
//         "Onions",
//         "Lemon juice",
//         "Coriander green chutney (available in Indian stores)",
//         "Ketchup",
//         "Butter",
//       ],
//     },
//     instructions: {
//       Marinate: [
//         "Mix all the marinade ingredients in a bowl, adding enough yogurt so it coats the protein easily.",
//         "Add the paneer / tofu / chicken, cover, and let it sit at least 30 min (or marinate overnight).",
//       ],
//       "Cook the tikka": [
//         "Heat olive oil in a pan and add the marinated protein along with the extra marinade.",
//         "Stir-fry a couple of minutes, then cook covered 15-20 min, mixing now and then — you'll see some water release.",
//         "Uncover and cook till the water mostly evaporates and it's neither too dry nor too watery, with some golden-brown colour. For chicken, make sure the meat is cooked through (it takes longer than the veg proteins).",
//       ],
//       Assembly: [
//         "Butter both slices of bread.",
//         "Spread coriander green chutney on one slice and ketchup on the other.",
//         "Arrange lettuce and onions on one slice and squeeze some lemon over the onions.",
//         "Add the tikka on top of the onions, close the sandwich and enjoy!",
//       ],
//     },
//   },
//   {
//     slug: "grilled-veg-sandwich",
//     title: "Grilled Veg Sandwich",
//     tags: ["Sandwich", "Vegetarian"],
//     ingredients: {
//       Ingredients: [
//         "Bread",
//         "Green bell pepper",
//         "Potatoes",
//         "Onions",
//         "Tomatoes",
//         "Cheese slice",
//         "Green cilantro chutney (Indian grocery, frozen section)",
//         "Tomato ketchup",
//         "Salt",
//         "Chaat masala (optional)",
//         "Butter",
//       ],
//     },
//     instructions: {
//       Prep: [
//         "Slice the green bell pepper, onions and tomatoes.",
//         "Boil the potatoes and slice them as well.",
//       ],
//       Assembly: [
//         "Butter 2 slices of bread, then spread green chutney on both.",
//         "On one slice, layer the cheese slice, potatoes, onions, tomatoes and bell peppers.",
//         "Sprinkle salt and chaat masala and squeeze on some ketchup (optionally grate over some cheese). Close with the other slice.",
//         "Butter the top and toast / grill the sandwich on both sides on a normal or grill pan.",
//       ],
//     },
//   },
//   {
//     slug: "egg-salad-sandwich",
//     title: "Egg Salad Sandwich",
//     tags: ["Sandwich", "High-protein"],
//     ingredients: {
//       Ingredients: [
//         "2 boiled eggs",
//         "Black pepper",
//         "Garlic powder",
//         "Onion powder",
//         "Spring onions, finely chopped",
//         "Salt",
//         "Any mayo (cajun / spicy is great) or cream cheese",
//         "Paprika",
//         "Any veggies (celery / bell pepper / carrots), finely chopped or grated",
//         "Bread",
//       ],
//     },
//     instructions: {
//       Method: [
//         "Finely chop the boiled eggs into a bowl.",
//         "Add all the other ingredients and mix well — use either mayo or cream cheese.",
//         "Pile the salad into your favourite bread and enjoy.",
//       ],
//     },
//   },
//   {
//     slug: "burger-sandwich",
//     title: "Burger Sandwich",
//     tags: ["Sandwich"],
//     ingredients: {
//       Ingredients: [
//         "Burger patty from the store",
//         "Lettuce / spinach",
//         "Tomatoes",
//         "Onions",
//         "Avocado (optional)",
//         "Ketchup",
//         "Cheese slice",
//         "Pineapple slice (optional)",
//         "Burger bun or sliced bread",
//       ],
//     },
//     instructions: {
//       Assembly: [
//         "On one side of the bun, layer the cheese slice, lettuce / spinach, burger patty, onion slices, tomato slices, avocado slices and pineapple slices.",
//         "Spread ketchup on the other side and close the burger.",
//         "Eat as is, or toast on a pan / griddle with butter on both sides.",
//       ],
//     },
//   },
//   {
//     slug: "grilled-eggplant-sandwich",
//     title: "Grilled Eggplant Sandwich",
//     tags: ["Sandwich", "Vegetarian"],
//     ingredients: {
//       Ingredients: [
//         "Bread",
//         "Large eggplant",
//         "Zucchini",
//         "Hummus",
//         "Hot sauce",
//         "Lettuce",
//         "Salt",
//         "Pepper",
//         "Olive oil",
//         "Paprika",
//         "Oregano (optional)",
//       ],
//     },
//     instructions: {
//       Method: [
//         "Cut vertical slices of eggplant and zucchini.",
//         "Toss with olive oil, salt, pepper, paprika and oregano, then grill on a pan till both sides are golden.",
//         "Toast the bread, spread hummus and hot sauce, layer the grilled eggplant, zucchini and lettuce, then close and serve.",
//       ],
//     },
//   },
//   {
//     slug: "toasted-mozzarella-avocado-tomato-sandwich",
//     title: "Toasted Mozzarella Avocado Tomato Sandwich",
//     tags: ["Sandwich", "Vegetarian"],
//     ingredients: {
//       Ingredients: [
//         "Sliced bread, ciabatta or sourdough (sourdough works best)",
//         "Mozzarella cheese",
//         "1/2 avocado",
//         "1/2 tomato",
//         "Balsamic vinegar",
//         "Salt",
//         "Pepper",
//         "Butter",
//       ],
//     },
//     instructions: {
//       Assembly: [
//         "Cut the cheese, tomato and avocado into slices. Butter one slice of bread.",
//         "Layer tomato then mozzarella on the bread; sprinkle with salt, pepper and balsamic vinegar.",
//         "Add avocado slices and a little more pepper, then top with the other (buttered) slice.",
//         "Toast on a pan / grill, or — if the bread is fresh — eat it without toasting.",
//       ],
//     },
//   },
//   {
//     slug: "chickpea-sandwich",
//     title: "Chickpea Sandwich",
//     tags: ["Sandwich", "Vegetarian", "High-protein"],
//     ingredients: {
//       "Chickpea filling": [
//         "1 cup soaked chickpeas (or canned chickpeas)",
//         "Tomato paste",
//         "Garlic",
//         "Onions",
//         "Turmeric powder",
//         "Paprika / red chilli powder",
//         "Coriander powder",
//         "Lemon",
//         "Honey",
//         "Salt & pepper",
//       ],
//       "For the sandwich": [
//         "2 slices of bread (sourdough preferred)",
//         "Avocado",
//         "Lettuce",
//         "Mayo (optional)",
//       ],
//     },
//     instructions: {
//       "Chickpea filling": [
//         "Soak the chickpeas in water overnight or for 6-7 hrs, then pressure cook with 1 tsp salt till soft. Short on time? Use canned chickpeas — strain and wash them thoroughly.",
//         "Heat 3 tbsp olive oil and saute finely chopped onions and 3 tsp garlic with turmeric and chilli powder, 3-4 min on low-medium till golden brown.",
//         "Add tomato paste, saute about a minute, then add the chickpeas and coriander powder; mix well.",
//         "Add salt and pepper and simmer 3-4 min. Roughly mash some of the chickpeas so the filling isn't watery or curry-like.",
//         "Squeeze in 1/2 lemon and stir in 1 spoon of honey.",
//       ],
//       Assembly: [
//         "Spread mayo on both slices of bread.",
//         "Add lettuce and a generous amount of the chickpea filling on one slice, top with avocado slices and close.",
//         "Eat as is, or butter the outside and toast on both sides.",
//       ],
//     },
//   },
//   {
//     slug: "potato-pesto-sandwich",
//     title: "Potato Pesto Sandwich",
//     tags: ["Sandwich", "Vegetarian"],
//     ingredients: {
//       Ingredients: [
//         "Bread",
//         "Boiled potatoes",
//         "Pesto sauce",
//         "Cheese slice (pepper jack tastes good)",
//         "Baby spinach (optional but recommended)",
//         "Butter",
//       ],
//     },
//     instructions: {
//       Assembly: [
//         "Spread butter and pesto sauce on both slices of bread.",
//         "Add a slice of cheese.",
//         "Arrange spinach leaves and boiled potato slices on one side.",
//         "Close the sandwich.",
//         "Butter the outer sides and toast / grill on both sides till golden brown.",
//       ],
//     },
//   },
//   {
//     slug: "rainbow-sandwich",
//     title: "Rainbow Sandwich (Cream Cheese + Veggies)",
//     tags: ["Sandwich", "Vegetarian"],
//     ingredients: {
//       Ingredients: [
//         "Cream cheese",
//         "Carrot, grated",
//         "Green / red bell peppers, finely chopped",
//         "Spring onions, finely chopped",
//         "Salt",
//         "Pepper",
//         "Garlic powder",
//         "Onion powder",
//         "Paprika",
//         "Bread or a tortilla",
//       ],
//     },
//     instructions: {
//       Method: [
//         "Mix all the ingredients together. If the mixture gets too thick, thin it out with a little plain yogurt.",
//         "Spread between 2 slices of bread and enjoy — or spread on a tortilla, roll it up and eat it like a wrap.",
//       ],
//     },
//   },
//   {
//     slug: "roasted-eggplant-sandwich",
//     title: "Roasted Eggplant Sandwich",
//     tags: ["Sandwich", "Vegetarian"],
//     ingredients: {
//       Sandwich: [
//         "Bread",
//         "Eggplant",
//         "Zucchini",
//         "Yellow squash",
//         "Onions",
//         "Mozzarella or pepper jack cheese slice",
//         "Cilantro",
//         "Olive oil",
//         "Salt & pepper",
//         "Oregano",
//         "Garlic powder",
//         "Onion powder",
//       ],
//       Dip: ["Greek yogurt", "Lemon", "Garlic", "Salt & pepper", "Mint"],
//     },
//     instructions: {
//       "Grill the veg": [
//         "Cut strips of eggplant, zucchini and squash (peel the zucchini and squash first). Slice the onions.",
//         "Toss with olive oil, salt, pepper, oregano, garlic powder and onion powder.",
//         "Grill on a pan or grill pan till both sides are cooked and coloured.",
//       ],
//       "Make the dip": ["Grind all the dip ingredients into a thick paste."],
//       Assembly: [
//         "Spread a generous amount of dip on both slices of bread, then add slices of mozzarella or other cheese.",
//         "Layer the eggplant, zucchini, squash and onions.",
//         "Close, butter both sides and heat the sandwich on both sides till golden brown.",
//       ],
//     },
//   },

//   // ───────────────────────── Curries ─────────────────────────
//   {
//     slug: "chickpea-curry",
//     title: "Chickpea Curry",
//     tags: ["Curry", "Vegetarian", "Vegan", "High-protein", "One-pot"],
//     ingredients: {
//       Ingredients: [
//         "2 cups chickpeas (garbanzo beans), soaked overnight",
//         "1 can coconut milk",
//         "2 cups chopped spinach",
//         "5 cloves garlic",
//         "1 medium onion",
//         "1 cup tomato puree",
//         "Salt",
//         "Pepper",
//         "Garam masala / curry powder",
//         "Chilli powder / cayenne",
//         "Turmeric",
//       ],
//     },
//     instructions: {
//       Method: [
//         "Pressure cook the soaked chickpeas till cooked (if using canned, rinse thoroughly with water).",
//         "Heat a pan, add garlic and chopped onions and saute a couple of minutes.",
//         "Add turmeric, chilli powder and pepper. Add the tomato puree and cooked chickpeas along with their water; stir and cook a minute.",
//         "Add coconut milk and curry powder / garam masala and simmer 5 min.",
//         "Add the spinach, cook a couple more minutes, and serve with rice / roti / naan / bread.",
//       ],
//     },
//   },
//   {
//     slug: "dal-fry",
//     title: "Dal Fry",
//     tags: ["Curry", "Vegetarian", "High-protein"],
//     ingredients: {
//       Ingredients: [
//         "1/4 cup ghee",
//         "1 cup toor dal (pigeon peas)",
//         "1 medium onion",
//         "2 medium tomatoes",
//         "1 tbsp ginger garlic paste (or finely chopped ginger & garlic)",
//         "1 green chilli (optional)",
//         "1 tsp turmeric",
//         "2 tsp chilli powder",
//         "2 tsp coriander powder",
//         "1 tsp jeera / cumin",
//         "1 tbsp lemon juice",
//         "Salt, to taste",
//         "Cilantro, for garnish (optional)",
//       ],
//     },
//     instructions: {
//       Method: [
//         "Wash and soak the toor dal 30 min, then pressure cook till soft. No time to soak? Just wash and pressure cook — soaking only speeds it up.",
//         "Heat ghee in a pan. Add jeera, ginger garlic paste, green chilli, onions, turmeric, chilli powder and coriander powder; saute till the onions look translucent.",
//         "Add the chopped tomatoes and saute till cooked. Add salt and the cooked dal; mix well.",
//         "Add water to get a dal consistency and keep stirring till everything is combined and the dal boils.",
//         "Finish with lemon juice and cilantro, mix well, and enjoy with rice.",
//       ],
//     },
//   },
//   {
//     slug: "palak-paneer",
//     title: "Palak Paneer",
//     tags: ["Curry", "Vegetarian", "High-protein"],
//     ingredients: {
//       Ingredients: [
//         "4-5 cups spinach",
//         "1 medium onion",
//         "2 medium tomatoes",
//         "1 tbsp ginger garlic paste",
//         "1/2 cup cashews",
//         "1 cup cilantro (optional)",
//         "1 tsp turmeric",
//         "2 tsp chilli powder",
//         "2 tbsp garam masala",
//         "1 tsp jeera / cumin",
//         "1 slab paneer, cut into small cubes",
//       ],
//     },
//     instructions: {
//       Method: [
//         "Boil water and blanch the spinach leaves for 1/2 min, then puree (add the cilantro to the puree if you have it). Set aside.",
//         "Saute roughly chopped onion, ginger and garlic in oil; once the onions change colour, add tomatoes and cashews and cook till the tomatoes soften. Cool and grind to a paste.",
//         "Heat oil, add cumin, turmeric and chilli powder, then the onion-tomato paste. Mix well and cook covered 3-4 min; add salt.",
//         "Add the spinach paste and garam masala; mix well.",
//         "Add the paneer cubes, cover and cook another 3-5 min. Enjoy with rice / roti / naan.",
//       ],
//     },
//   },
//   {
//     slug: "paneer-tofu-peas",
//     title: "Paneer / Tofu Peas",
//     tags: ["Curry", "Vegetarian", "High-protein"],
//     ingredients: {
//       Ingredients: [
//         "1 onion, cut into cubes",
//         "2 tomatoes, cut into cubes",
//         "1/4 cup cashew",
//         "1 tbsp ginger-garlic paste",
//         "1/4 cup yogurt",
//         "1 cup peas",
//         "2 cups paneer / tofu cubes",
//         "1 tsp turmeric",
//         "2 tsp chilli powder",
//         "2 tbsp garam masala",
//         "1 tsp jeera / cumin",
//         "1 tsp chaat masala (optional)",
//       ],
//     },
//     instructions: {
//       Method: [
//         "Coat the paneer / tofu with turmeric, chilli powder and salt; stir-fry in hot oil till golden brown on both sides. Set aside.",
//         "Heat oil, add jeera till it splutters, then ginger garlic paste and onions; saute till the onions colour and cook.",
//         "Add tomatoes and cashews and cook till the tomatoes soften; add salt. Turn off the heat and let the mixture cool a bit, then grind to a paste.",
//         "Heat oil, add the paste and all the masalas, saute a minute, then add water for a gravy consistency; cover and cook a minute.",
//         "Add the peas, paneer / tofu and yogurt and cook a few more minutes till you see some bubbles.",
//         "Garnish with cilantro and enjoy with bread / roti / naan / tortilla.",
//       ],
//     },
//   },

//   // ───────────────────────── Stir-fry ─────────────────────────
//   {
//     slug: "egg-paneer-tofu-burji",
//     title: "Egg / Paneer / Tofu Burji",
//     tags: ["Stir-fry", "High-protein"],
//     ingredients: {
//       "Protein (pick one)": ["Eggs", "Grated paneer", "Crumbled tofu"],
//       Veggies: [
//         "Green / red bell peppers, finely chopped",
//         "Spring onions, finely chopped",
//         "Tomatoes",
//         "Peas",
//         "Mushrooms",
//         "Broccoli",
//         "Spinach",
//       ],
//       Other: [
//         "Onions",
//         "Salt",
//         "Pepper (white preferred, black is fine)",
//         "Green chillies, finely chopped (optional)",
//         "Cilantro (optional)",
//         "Turmeric (optional)",
//         "Garam masala (optional)",
//         "Garlic",
//         "Red pepper flakes / paprika",
//       ],
//     },
//     instructions: {
//       Method: [
//         "This dish is versatile: keep it simple with just eggs, mushrooms, onions and spices for a breakfast with toast, or load it with veggies and serve with roti / tortilla for a full lunch or dinner.",
//         "Heat oil / butter, add garlic (or ginger-garlic paste), turmeric, onions / spring onions and green chillies / red pepper flakes; saute 1/2 min.",
//         "Add all the veggies, season with salt and pepper, and cook a couple of minutes till tender (cover for a minute to speed it up).",
//         "Add the protein: beat the eggs, or grate the paneer / crumble the tofu. Saute well till the water evaporates; for eggs, make sure they're properly cooked. Season with salt and garam masala.",
//         "Garnish with cilantro and enjoy with bread / roti / naan / tortilla.",
//       ],
//     },
//   },
//   {
//     slug: "tofu-mushroom-stir-fry",
//     title: "Tofu Mushroom Stir Fry",
//     tags: ["Stir-fry", "High-protein"],
//     ingredients: {
//       "Stir-fry": [
//         "Extra firm / firm tofu (one packet)",
//         "Mushrooms (preferably king oyster)",
//         "2 medium red / orange / yellow bell peppers (any colour or mix)",
//         "1 spring onion, chopped",
//         "5-6 cloves garlic, chopped",
//         "Salt",
//         "Pepper",
//       ],
//       Sauce: [
//         "1/4 cup soy sauce",
//         "1/4 cup oyster sauce",
//         "2 tbsp sesame oil",
//         "2 tbsp sriracha or any hot sauce",
//         "2 tbsp maple syrup / sugar",
//         "1 tbsp rice vinegar",
//       ],
//     },
//     instructions: {
//       Method: [
//         "Cut the tofu into medium pieces (criss-cross triangles or squares). Toss with salt and pepper (white pepper if available) and shallow-fry in oil till crisp and golden on both sides — an air fryer works too. Set aside.",
//         "Cut strips of bell pepper and mushrooms. Thin the sauce with a little water.",
//         "Heat oil in a pan, add garlic and mushrooms and saute till the mushrooms colour.",
//         "Add the bell peppers and the white parts of the spring onion and saute till cooked.",
//         "Add the sauce and tofu and let it all cook 4-5 min.",
//         "Garnish with the remaining green onion and enjoy with rice.",
//       ],
//     },
//   },
// ];

export const SEED_RECIPES: Recipe[] = [];
export const categories = [
  { id: "starters", label: "Starters", icon: "\u2726" },
  { id: "main-course", label: "Main Course", icon: "\u2668" },
  { id: "burgers", label: "Burgers", icon: "\u25c9" },
  { id: "pizza", label: "Pizza", icon: "\u25b3" },
  { id: "salads", label: "Salads", icon: "\u2767" },
  { id: "desserts", label: "Desserts", icon: "\u25c6" },
  { id: "drinks", label: "Drinks", icon: "\u25cc" }
];

const categoryModelKinds = {
  starters: "salad",
  "main-course": "rice",
  burgers: "burger",
  pizza: "pizza",
  salads: "salad",
  desserts: "cake",
  drinks: "drink"
};

const foodModelUrls = {
  pizza: "/models/pizza.glb",
  burger: "/models/burger.glb",
  salad: "/models/salad.glb",
  rice: "/models/rice.glb",
  cake: "/models/cake.glb",
  drink: "/models/drink.glb"
};

const categoryImages = {
  starters: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
  burgers: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
  pizza: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
  salads: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400",
  "main-course": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400",
  desserts: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400",
  drinks: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400"
};

const dish = (
  id,
  category,
  name,
  price,
  calories,
  ingredients,
  dietary,
  badge = "",
  section = ""
) => ({
  id,
  category,
  name,
  price,
  calories,
  ingredients,
  dietary,
  badge,
  section,
  image: categoryImages[category],
  modelKind: categoryModelKinds[category],
  arModel: foodModelUrls[categoryModelKinds[category]]
});

export const menuData = [
  dish(
    "burrata-with-prosciutto",
    "starters",
    "Burrata With Prosciutto",
    30,
    420,
    ["Burrata", "Prosciutto", "Olive Oil", "Basil", "Cherry Tomatoes"],
    "non-veg",
    "NEW"
  ),
  dish(
    "gourmet-truffle-dumplings",
    "starters",
    "Gourmet Truffle Dumplings",
    32,
    380,
    ["Truffle", "Dumpling Skin", "Mushroom", "Soy Sauce", "Ginger"],
    "veg"
  ),
  dish(
    "lobster-thermidor",
    "starters",
    "Lobster Thermidor",
    38,
    520,
    ["Lobster", "Cream", "Gruyere", "Mustard", "Cognac"],
    "non-veg",
    "SPECIAL"
  ),
  dish(
    "crispy-calamari",
    "starters",
    "Crispy Calamari",
    24,
    310,
    ["Calamari", "Lemon", "Garlic", "Parsley", "Aioli"],
    "non-veg"
  ),
  dish(
    "jollof-rice-grilled-chicken",
    "main-course",
    "Jollof Rice & Grilled Chicken",
    18,
    680,
    ["Jollof Rice", "Grilled Chicken", "Fried Plantain", "Coleslaw", "Pepper Sauce"],
    "non-veg",
    "SPECIAL"
  ),
  dish(
    "fried-rice-chicken",
    "main-course",
    "Fried Rice & Chicken",
    16,
    620,
    ["Fried Rice", "Chicken", "Mixed Vegetables", "Soy Sauce", "Egg"],
    "non-veg"
  ),
  dish(
    "plain-rice-stew",
    "main-course",
    "Plain Rice & Stew",
    14,
    540,
    ["Steamed Rice", "Tomato Stew", "Fried Fish", "Spinach", "Palm Oil"],
    "non-veg"
  ),
  dish(
    "fufu-light-soup",
    "main-course",
    "Fufu & Light Soup",
    15,
    480,
    ["Fufu", "Goat Meat", "Light Soup", "Pepper", "Garden Eggs"],
    "non-veg",
    "NEW"
  ),
  dish(
    "banku-tilapia",
    "main-course",
    "Banku & Tilapia",
    17,
    520,
    ["Banku", "Grilled Tilapia", "Pepper Sauce", "Onion", "Shito"],
    "non-veg",
    "SPECIAL"
  ),
  dish(
    "waakye",
    "main-course",
    "Waakye",
    13,
    490,
    ["Rice", "Black Eyed Beans", "Gari", "Boiled Egg", "Shito Sauce"],
    "non-veg"
  ),
  dish(
    "kontomire-stew-yam",
    "main-course",
    "Kontomire Stew & Yam",
    14,
    440,
    ["Kontomire", "Yam", "Smoked Fish", "Palm Oil", "Pepper"],
    "non-veg"
  ),
  dish(
    "kelewele-groundnut-soup",
    "main-course",
    "Kelewele & Groundnut Soup",
    12,
    380,
    ["Spiced Plantain", "Groundnut Soup", "Chicken", "Ginger", "Cloves"],
    "non-veg",
    "NEW"
  ),
  dish(
    "bbq-bacon-cheeseburger",
    "burgers",
    "BBQ Bacon Cheeseburger",
    26,
    690,
    ["Beef Patty", "Bacon", "Cheddar", "BBQ Sauce", "Brioche Bun"],
    "non-veg"
  ),
  dish(
    "classic-sovereign-burger",
    "burgers",
    "Classic Sovereign Burger",
    29,
    720,
    ["Wagyu Patty", "Lettuce", "Tomato", "Special Sauce", "Brioche Bun"],
    "non-veg",
    "SPECIAL"
  ),
  dish(
    "jalapeno-popper-burger",
    "burgers",
    "Jalapeno Popper Burger",
    24,
    700,
    ["Beef Patty", "Jalapeno", "Cream Cheese", "Bacon", "Chipotle Mayo"],
    "non-veg",
    "NEW"
  ),
  dish(
    "mushroom-swiss-melt",
    "burgers",
    "Mushroom Swiss Melt",
    22,
    580,
    ["Beef Patty", "Swiss Cheese", "Sauteed Mushrooms", "Truffle Mayo", "Sourdough"],
    "non-veg"
  ),
  dish(
    "margherita-royale",
    "pizza",
    "Margherita Royale",
    18,
    480,
    ["Tomato Sauce", "Mozzarella", "Fresh Basil", "Olive Oil", "Sea Salt"],
    "veg",
    "NEW"
  ),
  dish(
    "pepperoni-supreme",
    "pizza",
    "Pepperoni Supreme",
    22,
    620,
    ["Pepperoni", "Mozzarella", "Tomato Sauce", "Oregano", "Chili Flakes"],
    "non-veg"
  ),
  dish(
    "bbq-chicken-pizza",
    "pizza",
    "BBQ Chicken Pizza",
    24,
    580,
    ["Grilled Chicken", "BBQ Sauce", "Red Onion", "Mozzarella", "Cilantro"],
    "non-veg",
    "SPECIAL"
  ),
  dish(
    "truffle-mushroom-pizza",
    "pizza",
    "Truffle Mushroom Pizza",
    26,
    520,
    ["Truffle Oil", "Wild Mushrooms", "Mozzarella", "Garlic", "Arugula"],
    "veg"
  ),
  dish(
    "four-cheese-pizza",
    "pizza",
    "Four Cheese Pizza",
    23,
    600,
    ["Mozzarella", "Gorgonzola", "Parmesan", "Cheddar", "Honey Drizzle"],
    "veg"
  ),
  dish(
    "sovereign-special-pizza",
    "pizza",
    "Sovereign Special Pizza",
    28,
    650,
    ["Wagyu Beef", "Caramelized Onion", "Truffle", "Mozzarella", "Rocket"],
    "non-veg",
    "SPECIAL"
  ),
  dish(
    "grilled-chicken-salad",
    "salads",
    "Grilled Chicken Salad",
    25,
    380,
    ["Chicken", "Lettuce", "Tomato", "Cucumber", "Dressing"],
    "non-veg"
  ),
  dish(
    "caesar-supreme",
    "salads",
    "Caesar Supreme",
    18,
    290,
    ["Romaine", "Parmesan", "Croutons", "Caesar Dressing", "Anchovies"],
    "non-veg",
    "NEW"
  ),
  dish(
    "mango-avocado-salad",
    "salads",
    "Mango Avocado Salad",
    22,
    260,
    ["Mango", "Avocado", "Mixed Greens", "Lime Dressing", "Red Onion"],
    "veg"
  ),
  dish(
    "roasted-beet-salad",
    "salads",
    "Roasted Beet Salad",
    20,
    240,
    ["Beetroot", "Goat Cheese", "Walnuts", "Arugula", "Balsamic"],
    "veg"
  ),
  dish(
    "kelewele-ice-cream-sundae",
    "desserts",
    "Kelewele Ice Cream Sundae",
    12,
    420,
    ["Spiced Plantain", "Vanilla Ice Cream", "Caramel Sauce", "Crushed Nuts", "Mint"],
    "veg",
    "NEW"
  ),
  dish(
    "dark-chocolate-fondant",
    "desserts",
    "Dark Chocolate Fondant",
    15,
    480,
    ["Dark Chocolate", "Butter", "Eggs", "Cream", "Vanilla"],
    "veg"
  ),
  dish(
    "mango-coconut-sorbet",
    "desserts",
    "Mango Coconut Sorbet",
    10,
    180,
    ["Fresh Mango", "Coconut Milk", "Lime", "Sugar", "Mint"],
    "veg"
  ),
  dish(
    "chin-chin-cheesecake",
    "desserts",
    "Chin Chin Cheesecake",
    13,
    460,
    ["Chin Chin Crust", "Cream Cheese", "Vanilla", "Lemon Zest", "Berry Coulis"],
    "veg",
    "SPECIAL"
  ),
  dish(
    "puff-puff-beignets",
    "desserts",
    "Puff Puff Beignets",
    9,
    340,
    ["Puff Puff", "Powdered Sugar", "Chocolate Dip", "Cinnamon", "Nutmeg"],
    "veg"
  ),
  dish(
    "sobolo-panna-cotta",
    "desserts",
    "Sobolo Panna Cotta",
    11,
    260,
    ["Hibiscus", "Cream", "Gelatin", "Sugar", "Passion Fruit"],
    "veg",
    "NEW"
  ),
  dish(
    "banana-caramel-tart",
    "desserts",
    "Banana Caramel Tart",
    14,
    400,
    ["Banana", "Caramel", "Pastry Shell", "Cream", "Toasted Coconut"],
    "veg"
  ),
  dish(
    "tiramisu-royale",
    "desserts",
    "Tiramisu Royale",
    16,
    430,
    ["Mascarpone", "Espresso", "Ladyfingers", "Cocoa", "Dark Rum"],
    "veg"
  ),
  dish(
    "sobolo-hibiscus-drink",
    "drinks",
    "Sobolo (Hibiscus Drink)",
    5,
    60,
    ["Hibiscus Flowers", "Ginger", "Cloves", "Sugar", "Pineapple"],
    "veg",
    "",
    "Ghanaian Local Drinks"
  ),
  dish(
    "asaana-fermented-corn",
    "drinks",
    "Asaana (Fermented Corn)",
    4,
    80,
    ["Corn", "Water", "Sugar", "Ginger", "Lemon"],
    "veg",
    "",
    "Ghanaian Local Drinks"
  ),
  dish(
    "fresh-sugarcane-juice",
    "drinks",
    "Fresh Sugarcane Juice",
    5,
    120,
    ["Sugarcane", "Ginger", "Lemon", "Ice", "Mint"],
    "veg",
    "NEW",
    "Ghanaian Local Drinks"
  ),
  dish(
    "akpeteshie-cocktail",
    "drinks",
    "Akpeteshie Cocktail",
    8,
    90,
    ["Akpeteshie", "Sobolo", "Lime", "Ginger", "Ice"],
    "non-veg",
    "",
    "Ghanaian Local Drinks"
  ),
  dish(
    "coca-cola",
    "drinks",
    "Coca Cola",
    4,
    140,
    ["Coca Cola"],
    "veg",
    "",
    "International Soft Drinks"
  ),
  dish(
    "fanta-orange",
    "drinks",
    "Fanta Orange",
    4,
    130,
    ["Fanta Orange"],
    "veg",
    "",
    "International Soft Drinks"
  ),
  dish(
    "sprite",
    "drinks",
    "Sprite",
    4,
    120,
    ["Sprite"],
    "veg",
    "",
    "International Soft Drinks"
  ),
  dish(
    "still-water",
    "drinks",
    "Still Water",
    3,
    0,
    ["Still Water"],
    "veg",
    "",
    "International Soft Drinks"
  ),
  dish(
    "sparkling-water",
    "drinks",
    "Sparkling Water",
    4,
    0,
    ["Sparkling Water"],
    "veg",
    "",
    "International Soft Drinks"
  ),
  dish(
    "sovereign-sunset",
    "drinks",
    "Sovereign Sunset",
    14,
    180,
    ["Passion Fruit", "Mango", "Coconut Rum", "Lime", "Grenadine"],
    "non-veg",
    "SPECIAL",
    "Cocktails & Mocktails"
  ),
  dish(
    "virgin-hibiscus-mojito",
    "drinks",
    "Virgin Hibiscus Mojito",
    9,
    90,
    ["Hibiscus", "Mint", "Lime", "Soda Water", "Sugar"],
    "veg",
    "",
    "Cocktails & Mocktails"
  ),
  dish(
    "mango-chilli-margarita",
    "drinks",
    "Mango Chilli Margarita",
    15,
    160,
    ["Mango", "Tequila", "Chilli Salt", "Lime", "Triple Sec"],
    "non-veg",
    "",
    "Cocktails & Mocktails"
  ),
  dish(
    "gold-rush-lemonade",
    "drinks",
    "Gold Rush Lemonade",
    8,
    110,
    ["Lemon", "Honey", "Ginger", "Sparkling Water", "Turmeric"],
    "veg",
    "NEW",
    "Cocktails & Mocktails"
  ),
  dish(
    "tropical-rum-punch",
    "drinks",
    "Tropical Rum Punch",
    13,
    200,
    ["Dark Rum", "Pineapple", "Orange", "Grenadine", "Lime"],
    "non-veg",
    "",
    "Cocktails & Mocktails"
  ),
  dish(
    "baobab-spritz",
    "drinks",
    "Baobab Spritz",
    11,
    140,
    ["Baobab Powder", "Prosecco", "Elderflower", "Lime", "Ice"],
    "non-veg",
    "",
    "Cocktails & Mocktails"
  )
];

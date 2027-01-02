// Food item rankings managed by Kasey Feasts Admin.
const ITEMS = [
  {
    "id": "burrata-pesto-mortadella-panini-passione-panini",
    "name": "Burrata Pesto Mortadella Panini",
    "rating": 92.5,
    "cat": "Sandwich",
    "sub": "Italian Cold Cut",
    "spot": "passione-panini"
  },
  {
    "id": "kimchi-fried-chicken-panini-passione-panini",
    "name": "Kimchi Fried Chicken Panini",
    "rating": 95,
    "cat": "Sandwich",
    "sub": "Fried Chicken",
    "spot": "passione-panini"
  },
  {
    "id": "chocolate-chip-cookie-passione-panini",
    "name": "Chocolate Chip Cookie",
    "rating": 95,
    "cat": "Cookie",
    "sub": "Chocolate Chip Cookie",
    "spot": "passione-panini"
  },
  {
    "id": "chicken-caesar-salad-wrap-vinny-s-cafe",
    "name": "Chicken Caesar Salad Wrap",
    "rating": 95,
    "cat": "Sandwich (Wrap)",
    "sub": "Chicken Caesar",
    "spot": "vinny-s-cafe"
  },
  {
    "id": "unicorn-puff-original-soft-thunder-bakery-cafe",
    "name": "Unicorn Puff Original",
    "rating": 65,
    "cat": "Pastry",
    "sub": "Other",
    "spot": "soft-thunder-bakery-cafe"
  },
  {
    "id": "unicorn-puff-chocolate-soft-thunder-bakery-cafe",
    "name": "Unicorn Puff Chocolate",
    "rating": 72.5,
    "cat": "Pastry",
    "sub": "Other",
    "spot": "soft-thunder-bakery-cafe"
  },
  {
    "id": "custard-tart-coffee-mochi-soft-thunder-bakery-cafe",
    "name": "Custard Tart Coffee Mochi",
    "rating": 87.5,
    "cat": "Pastry",
    "sub": "Egg Tart",
    "spot": "soft-thunder-bakery-cafe"
  },
  {
    "id": "custard-tart-original-soft-thunder-bakery-cafe",
    "name": "Custard Tart Original",
    "rating": 90,
    "cat": "Pastry",
    "sub": "Egg Tart",
    "spot": "soft-thunder-bakery-cafe"
  },
  {
    "id": "fish-fillet-sando-elephant-grounds",
    "name": "Fish Fillet Sando",
    "rating": 90,
    "cat": "Sandwich",
    "sub": "Fish",
    "spot": "elephant-grounds"
  },
  {
    "id": "house-smoked-pastrami-mendel-s",
    "name": "House Smoked Pastrami",
    "rating": 85,
    "cat": "Sandwich",
    "sub": "Reuben",
    "spot": "mendel-s"
  },
  {
    "id": "chocolate-chip-banana-bread-hole-foods",
    "name": "Chocolate Chip Banana Bread",
    "rating": 80,
    "cat": "Sweet Bread",
    "sub": "Banana Bread",
    "spot": "hole-foods"
  },
  {
    "id": "pandan-coconut-donut-hole-foods",
    "name": "Pandan Coconut Donut",
    "rating": 82.5,
    "cat": "Donut",
    "sub": "Filled Donut (Other)",
    "spot": "hole-foods"
  },
  {
    "id": "condensed-milk-cream-donut-hole-foods",
    "name": "Condensed Milk Cream Donut",
    "rating": 85,
    "cat": "Donut",
    "sub": "Filled Donut (Other)",
    "spot": "hole-foods"
  },
  {
    "id": "glazed-donut-hole-foods",
    "name": "Glazed Donut",
    "rating": 90,
    "cat": "Donut",
    "sub": "Yeast Donut (Glazed/Honey Dip)",
    "spot": "hole-foods"
  },
  {
    "id": "egg-tart-hole-foods",
    "name": "Egg Tart",
    "rating": 95,
    "cat": "Pastry",
    "sub": "Egg Tart",
    "spot": "hole-foods"
  },
  {
    "id": "soy-sauce-ramen-w-hot-spring-egg-homemade-ramen-aoba",
    "name": "Soy Sauce Ramen w/ Hot Spring Egg",
    "rating": 100,
    "cat": "Soup/Stew",
    "sub": "Ramen",
    "spot": "homemade-ramen-aoba"
  },
  {
    "id": "salt-ramen-w-seasoned-egg-homemade-ramen-aoba",
    "name": "Salt Ramen w/ Seasoned Egg",
    "rating": 100,
    "cat": "Soup/Stew",
    "sub": "Ramen",
    "spot": "homemade-ramen-aoba"
  },
  {
    "id": "lobster-spaghettini-neptune-oyster",
    "name": "Lobster Spaghettini",
    "rating": 92.5,
    "cat": "Pasta Dish",
    "sub": "Other",
    "spot": "neptune-oyster"
  },
  {
    "id": "signature-pork-banh-mi-soho-banh-mi",
    "name": "Signature Pork Bánh Mì",
    "rating": 92.5,
    "cat": "Sandwich",
    "sub": "Bánh Mì",
    "spot": "soho-banh-mi"
  },
  {
    "id": "fried-chicken-burger-sick-burger",
    "name": "Fried Chicken Burger",
    "rating": 80,
    "cat": "Sandwich",
    "sub": "Fried Chicken",
    "spot": "sick-burger"
  },
  {
    "id": "banh-mi-ac-biet-banh-mi-nem",
    "name": "Bánh Mì đặc Biệt",
    "rating": 87.5,
    "cat": "Sandwich",
    "sub": "Bánh Mì",
    "spot": "banh-mi-nem"
  },
  {
    "id": "banh-mi-thit-kho-da-gion-banh-mi-nem",
    "name": "Bánh Mì Thit Kho Da Gion",
    "rating": 92.5,
    "cat": "Sandwich",
    "sub": "Bánh Mì",
    "spot": "banh-mi-nem"
  },
  {
    "id": "thai-tea-w-lemon-zaap-thai",
    "name": "Thai Tea w/ Lemon",
    "rating": 92.5,
    "cat": "Cold Beverage",
    "sub": "Cold Tea",
    "spot": "zaap-thai"
  },
  {
    "id": "longan-tea-zaap-thai",
    "name": "Longan Tea",
    "rating": 92.5,
    "cat": "Cold Beverage",
    "sub": "Cold Tea",
    "spot": "zaap-thai"
  },
  {
    "id": "pad-thai-w-prawns-zaap-thai",
    "name": "Pad Thai w Prawns",
    "rating": 95,
    "cat": "NA",
    "sub": "NA",
    "spot": "zaap-thai"
  },
  {
    "id": "tom-yum-soup-zaap-thai",
    "name": "Tom Yum Soup",
    "rating": 97.5,
    "cat": "Soup/Stew",
    "sub": "Tom Yum Soup",
    "spot": "zaap-thai"
  },
  {
    "id": "pad-krapow-zaap-thai",
    "name": "Pad Krapow",
    "rating": 97.5,
    "cat": "NA",
    "sub": "NA",
    "spot": "zaap-thai"
  },
  {
    "id": "prawn-cakes-zaap-thai",
    "name": "Prawn Cakes",
    "rating": 100,
    "cat": "NA",
    "sub": "NA",
    "spot": "zaap-thai"
  },
  {
    "id": "chicken-satay-zaap-thai",
    "name": "Chicken Satay",
    "rating": 100,
    "cat": "NA",
    "sub": "NA",
    "spot": "zaap-thai"
  },
  {
    "id": "pork-cabbage-dumplings-wang-fu",
    "name": "Pork & Cabbage Dumplings",
    "rating": 92.5,
    "cat": "Dumpling",
    "sub": "Jiaozi",
    "spot": "wang-fu"
  },
  {
    "id": "coriander-pork-dumplings-wang-fu",
    "name": "Coriander & Pork Dumplings",
    "rating": 92.5,
    "cat": "Dumpling",
    "sub": "Jiaozi",
    "spot": "wang-fu"
  },
  {
    "id": "bbq-sirloin-tips-cheese-bob-s-italian-foods",
    "name": "BBQ Sirloin Tips & Cheese",
    "rating": 87.5,
    "cat": "Sandwich (Sub)",
    "sub": "Steak Tip",
    "spot": "bob-s-italian-foods"
  },
  {
    "id": "deluxe-italian-bob-s-italian-foods",
    "name": "Deluxe Italian",
    "rating": 87.5,
    "cat": "Sandwich (Sub)",
    "sub": "Italian Cold Cut",
    "spot": "bob-s-italian-foods"
  },
  {
    "id": "pepperoni-pizza-volo-craft-pizza",
    "name": "Pepperoni Pizza",
    "rating": 95,
    "cat": "Pizza",
    "sub": "Detroit Style Pizza",
    "spot": "volo-craft-pizza"
  },
  {
    "id": "cold-lobster-roll-yankee-lobster",
    "name": "Cold Lobster Roll",
    "rating": 67.5,
    "cat": "Sandwich",
    "sub": "Lobster Roll (Maine Style)",
    "spot": "yankee-lobster"
  },
  {
    "id": "soppressata-pizza-quattro",
    "name": "Soppressata Pizza",
    "rating": 80,
    "cat": "Pizza",
    "sub": "Neapolitan Pizza",
    "spot": "quattro"
  },
  {
    "id": "spicy-vodka-chicken-monica-s-mercato-salumeria",
    "name": "Spicy Vodka Chicken",
    "rating": 92.5,
    "cat": "Sandwich (Sub)",
    "sub": "Chicken Cutlet",
    "spot": "monica-s-mercato-salumeria"
  },
  {
    "id": "italian-sub-monica-s-mercato-salumeria",
    "name": "Italian Sub",
    "rating": 95,
    "cat": "Sandwich (Sub)",
    "sub": "Italian Cold Cut",
    "spot": "monica-s-mercato-salumeria"
  },
  {
    "id": "bbq-steak-tip-monica-s-mercato-salumeria",
    "name": "BBQ Steak Tip",
    "rating": 97.5,
    "cat": "Sandwich (Sub)",
    "sub": "Steak Tip",
    "spot": "monica-s-mercato-salumeria"
  },
  {
    "id": "2-3-pound-cheesburger-fuddruckers",
    "name": "2/3 Pound Cheesburger",
    "rating": 92.5,
    "cat": "Burger",
    "sub": "Standard Burger",
    "spot": "fuddruckers"
  },
  {
    "id": "triple-berry-muffin-the-boro-baking-co",
    "name": "Triple Berry Muffin",
    "rating": 75,
    "cat": "Muffin",
    "sub": "Muffin (Standard)",
    "spot": "the-boro-baking-co"
  },
  {
    "id": "maple-latte-the-boro-baking-co",
    "name": "Maple Latte",
    "rating": 77.5,
    "cat": "Cold Beverage",
    "sub": "Cold Coffee",
    "spot": "the-boro-baking-co"
  },
  {
    "id": "strawberry-rhubarb-poptart-the-boro-baking-co",
    "name": "Strawberry Rhubarb Poptart",
    "rating": 82.5,
    "cat": "Pastry",
    "sub": "Other",
    "spot": "the-boro-baking-co"
  },
  {
    "id": "boston-cream-brioche-roll-the-boro-baking-co",
    "name": "Boston Cream Brioche Roll",
    "rating": 95,
    "cat": "Pastry",
    "sub": "Other",
    "spot": "the-boro-baking-co"
  },
  {
    "id": "sunny-girl-sunny-girl",
    "name": "Sunny Girl",
    "rating": 100,
    "cat": "Sandwich (Breakfast)",
    "sub": "Meat Egg Cheese",
    "spot": "sunny-girl"
  },
  {
    "id": "corned-beef-rachel-michael-s-deli",
    "name": "Corned Beef Rachel",
    "rating": 92.5,
    "cat": "Sandwich",
    "sub": "Corned Beef",
    "spot": "michael-s-deli"
  },
  {
    "id": "sicilian-salami-by-the-slice-gusto-italian-cafe",
    "name": "Sicilian Salami (By the Slice)",
    "rating": 77.5,
    "cat": "Pizza",
    "sub": "Sicilian Style Pizza",
    "spot": "gusto-italian-cafe"
  },
  {
    "id": "strawberry-bigne-gusto-italian-cafe",
    "name": "Strawberry Bignè",
    "rating": 75,
    "cat": "Pastry",
    "sub": "Bignè",
    "spot": "gusto-italian-cafe"
  },
  {
    "id": "gusto-arancini-gusto-italian-cafe",
    "name": "Gusto Arancini",
    "rating": 75,
    "cat": "NA",
    "sub": "NA",
    "spot": "gusto-italian-cafe"
  },
  {
    "id": "garganelli-ragu-bianco-gusto-italian-cafe",
    "name": "Garganelli Ragu Bianco",
    "rating": 80,
    "cat": "Pasta Dish",
    "sub": "Ragu",
    "spot": "gusto-italian-cafe"
  },
  {
    "id": "mediterranean-octopus-gusto-italian-cafe",
    "name": "Mediterranean Octopus",
    "rating": 80,
    "cat": "NA",
    "sub": "NA",
    "spot": "gusto-italian-cafe"
  },
  {
    "id": "branzino-gusto-italian-cafe",
    "name": "Branzino",
    "rating": 85,
    "cat": "NA",
    "sub": "NA",
    "spot": "gusto-italian-cafe"
  },
  {
    "id": "tuscan-pork-shank-gusto-italian-cafe",
    "name": "Tuscan Pork Shank",
    "rating": 90,
    "cat": "NA",
    "sub": "NA",
    "spot": "gusto-italian-cafe"
  },
  {
    "id": "pollo-al-mattone-gusto-italian-cafe",
    "name": "Pollo Al Mattone",
    "rating": 90,
    "cat": "NA",
    "sub": "NA",
    "spot": "gusto-italian-cafe"
  },
  {
    "id": "butter-croissant-gusto-italian-cafe",
    "name": "Butter Croissant",
    "rating": 92.5,
    "cat": "Pastry",
    "sub": "Croissant",
    "spot": "gusto-italian-cafe"
  },
  {
    "id": "bolognese-gusto-italian-cafe",
    "name": "Bolognese",
    "rating": 95,
    "cat": "Pasta Dish",
    "sub": "Bolognese",
    "spot": "gusto-italian-cafe"
  },
  {
    "id": "berry-croissant-gusto-italian-cafe",
    "name": "Berry Croissant",
    "rating": 97.5,
    "cat": "Pastry",
    "sub": "Croissant",
    "spot": "gusto-italian-cafe"
  },
  {
    "id": "pistachio-croissant-gusto-italian-cafe",
    "name": "Pistachio Croissant",
    "rating": 97.5,
    "cat": "Pastry",
    "sub": "Croissant",
    "spot": "gusto-italian-cafe"
  },
  {
    "id": "pistachio-cake-w-raspberries-gusto-italian-cafe",
    "name": "Pistachio Cake w/ Raspberries",
    "rating": 100,
    "cat": "Cake",
    "sub": "Other",
    "spot": "gusto-italian-cafe"
  },
  {
    "id": "pizza-parziale-s-bakery",
    "name": "Pizza",
    "rating": 62.5,
    "cat": "Pizza",
    "sub": "Sicilian Style Pizza",
    "spot": "parziale-s-bakery"
  },
  {
    "id": "shortbread-chocolate-chip-parziale-s-bakery",
    "name": "Shortbread Chocolate Chip",
    "rating": 70,
    "cat": "Cookie",
    "sub": "Shortbread",
    "spot": "parziale-s-bakery"
  },
  {
    "id": "blueberry-strudel-parziale-s-bakery",
    "name": "Blueberry Strudel",
    "rating": 90,
    "cat": "Pastry",
    "sub": "Strudel",
    "spot": "parziale-s-bakery"
  },
  {
    "id": "walnut-raspberry-rugelach-parziale-s-bakery",
    "name": "Walnut Raspberry Rugelach",
    "rating": 90,
    "cat": "Pastry",
    "sub": "Rugelach",
    "spot": "parziale-s-bakery"
  },
  {
    "id": "cannoli-parziale-s-bakery",
    "name": "Cannoli",
    "rating": 97.5,
    "cat": "Pastry",
    "sub": "Cannoli",
    "spot": "parziale-s-bakery"
  },
  {
    "id": "tiramisu-parziale-s-bakery",
    "name": "Tiramisu",
    "rating": 100,
    "cat": "Layered Dessert",
    "sub": "Tiramisu",
    "spot": "parziale-s-bakery"
  },
  {
    "id": "florentine-parziale-s-bakery",
    "name": "Florentine",
    "rating": 100,
    "cat": "Cookie",
    "sub": "Florentine",
    "spot": "parziale-s-bakery"
  },
  {
    "id": "special-italian-new-deal-fruit",
    "name": "Special Italian",
    "rating": 95,
    "cat": "Sandwich (Sub)",
    "sub": "Italian Cold Cut",
    "spot": "new-deal-fruit"
  },
  {
    "id": "mambo-italiano-new-deal-fruit",
    "name": "Mambo Italiano",
    "rating": 100,
    "cat": "Sandwich (Sub)",
    "sub": "Italian Cold Cut",
    "spot": "new-deal-fruit"
  },
  {
    "id": "roma-new-deal-fruit",
    "name": "Roma",
    "rating": 100,
    "cat": "Sandwich (Sub)",
    "sub": "Chicken Cutlet",
    "spot": "new-deal-fruit"
  },
  {
    "id": "apple-fritter-frosty-s-donuts",
    "name": "Apple Fritter",
    "rating": 82.5,
    "cat": "Donut",
    "sub": "Yeast Donut (Apple Fritter)",
    "spot": "frosty-s-donuts"
  },
  {
    "id": "raspberry-jelly-filled-frosty-s-donuts",
    "name": "Raspberry Jelly Filled",
    "rating": 82.5,
    "cat": "Donut",
    "sub": "Filled Donut (Jelly)",
    "spot": "frosty-s-donuts"
  },
  {
    "id": "plain-sea-salt-caramel-frosty-s-donuts",
    "name": "Plain Sea Salt Caramel",
    "rating": 85,
    "cat": "Donut",
    "sub": "Cake Donut (Other)",
    "spot": "frosty-s-donuts"
  },
  {
    "id": "boston-cream-frosty-s-donuts",
    "name": "Boston Cream",
    "rating": 87.5,
    "cat": "Donut",
    "sub": "Filled Donut (Boston Cream)",
    "spot": "frosty-s-donuts"
  },
  {
    "id": "double-chocolate-frosty-s-donuts",
    "name": "Double Chocolate",
    "rating": 90,
    "cat": "Donut",
    "sub": "Cake Donut (Chocolate)",
    "spot": "frosty-s-donuts"
  },
  {
    "id": "raised-glazed-frosty-s-donuts",
    "name": "Raised Glazed",
    "rating": 92.5,
    "cat": "Donut",
    "sub": "Yeast Donut (Glazed/Honey Dip)",
    "spot": "frosty-s-donuts"
  },
  {
    "id": "honey-dip-congdon-s-doughnuts",
    "name": "Honey Dip",
    "rating": 75,
    "cat": "Donut",
    "sub": "Yeast Donut (Glazed/Honey Dip)",
    "spot": "congdon-s-doughnuts"
  },
  {
    "id": "maple-frosted-congdon-s-doughnuts",
    "name": "Maple Frosted",
    "rating": 75,
    "cat": "Donut",
    "sub": "Yeast Donut (Other)",
    "spot": "congdon-s-doughnuts"
  },
  {
    "id": "apple-fritter-congdon-s-doughnuts",
    "name": "Apple Fritter",
    "rating": 77.5,
    "cat": "Donut",
    "sub": "Yeast Donut (Apple Fritter)",
    "spot": "congdon-s-doughnuts"
  },
  {
    "id": "sugar-rasberry-jelly-congdon-s-doughnuts",
    "name": "Sugar Rasberry Jelly",
    "rating": 77.5,
    "cat": "Donut",
    "sub": "Filled Donut (Jelly)",
    "spot": "congdon-s-doughnuts"
  },
  {
    "id": "bavarian-creme-boston-cream-congdon-s-doughnuts",
    "name": "Bavarian Creme (Boston Cream)",
    "rating": 80,
    "cat": "Donut",
    "sub": "Filled Donut (Boston Cream)",
    "spot": "congdon-s-doughnuts"
  },
  {
    "id": "double-chocolate-congdon-s-doughnuts",
    "name": "Double Chocolate",
    "rating": 82.5,
    "cat": "Donut",
    "sub": "Cake Donut (Chocolate)",
    "spot": "congdon-s-doughnuts"
  },
  {
    "id": "cinnamon-cruller-lil-s-cafe",
    "name": "Cinnamon Cruller",
    "rating": 95,
    "cat": "Donut",
    "sub": "French Cruller",
    "spot": "lil-s-cafe"
  },
  {
    "id": "maple-cruller-lil-s-cafe",
    "name": "Maple Cruller",
    "rating": 97.5,
    "cat": "Donut",
    "sub": "French Cruller",
    "spot": "lil-s-cafe"
  },
  {
    "id": "raspberry-cruller-lil-s-cafe",
    "name": "Raspberry Cruller",
    "rating": 100,
    "cat": "Donut",
    "sub": "French Cruller",
    "spot": "lil-s-cafe"
  },
  {
    "id": "glazed-cruller-lil-s-cafe",
    "name": "Glazed Cruller",
    "rating": 100,
    "cat": "Donut",
    "sub": "French Cruller",
    "spot": "lil-s-cafe"
  },
  {
    "id": "almond-joy-cruller-northwoods-brewing-company",
    "name": "Almond Joy Cruller",
    "rating": 85,
    "cat": "Donut",
    "sub": "French Cruller",
    "spot": "northwoods-brewing-company"
  },
  {
    "id": "caramel-apple-cruller-northwoods-brewing-company",
    "name": "Caramel Apple Cruller",
    "rating": 97.5,
    "cat": "Donut",
    "sub": "French Cruller",
    "spot": "northwoods-brewing-company"
  },
  {
    "id": "honey-glazed-cruller-northwoods-brewing-company",
    "name": "Honey Glazed Cruller",
    "rating": 100,
    "cat": "Donut",
    "sub": "French Cruller",
    "spot": "northwoods-brewing-company"
  },
  {
    "id": "blueberry-cruller-northwoods-brewing-company",
    "name": "Blueberry Cruller",
    "rating": 100,
    "cat": "Donut",
    "sub": "French Cruller",
    "spot": "northwoods-brewing-company"
  },
  {
    "id": "apple-raspberry-jelly-filled-madeleine-s-bakery",
    "name": "Apple & Raspberry Jelly Filled",
    "rating": 60,
    "cat": "Donut",
    "sub": "Filled Donut (Jelly)",
    "spot": "madeleine-s-bakery"
  },
  {
    "id": "maple-frosted-madeleine-s-bakery",
    "name": "Maple Frosted",
    "rating": 72.5,
    "cat": "Donut",
    "sub": "Yeast Donut (Other)",
    "spot": "madeleine-s-bakery"
  },
  {
    "id": "glazed-madeleine-s-bakery",
    "name": "Glazed",
    "rating": 75,
    "cat": "Donut",
    "sub": "Yeast Donut (Glazed/Honey Dip)",
    "spot": "madeleine-s-bakery"
  },
  {
    "id": "apple-fritter-madeleine-s-bakery",
    "name": "Apple Fritter",
    "rating": 80,
    "cat": "Donut",
    "sub": "Yeast Donut (Apple Fritter)",
    "spot": "madeleine-s-bakery"
  },
  {
    "id": "apple-fritter-north-country-donuts",
    "name": "Apple Fritter",
    "rating": 70,
    "cat": "Donut",
    "sub": "Yeast Donut (Apple Fritter)",
    "spot": "north-country-donuts"
  },
  {
    "id": "vanilla-glazed-north-country-donuts",
    "name": "Vanilla Glazed",
    "rating": 82.5,
    "cat": "Donut",
    "sub": "Yeast Donut (Glazed/Honey Dip)",
    "spot": "north-country-donuts"
  },
  {
    "id": "glazed-old-fashioned-cake-north-country-donuts",
    "name": "Glazed Old-Fashioned Cake",
    "rating": 85,
    "cat": "Donut",
    "sub": "Cake Donut (Other)",
    "spot": "north-country-donuts"
  },
  {
    "id": "maple-glazed-north-country-donuts",
    "name": "Maple Glazed",
    "rating": 90,
    "cat": "Donut",
    "sub": "Yeast Donut (Other)",
    "spot": "north-country-donuts"
  },
  {
    "id": "wild-berry-jelly-north-country-donuts",
    "name": "Wild Berry Jelly",
    "rating": 92.5,
    "cat": "Donut",
    "sub": "Filled Donut (Jelly)",
    "spot": "north-country-donuts"
  },
  {
    "id": "pumpkin-spice-latte-north-country-donuts",
    "name": "Pumpkin Spice Latte",
    "rating": 92.5,
    "cat": "Donut",
    "sub": "Filled Donut (Other)",
    "spot": "north-country-donuts"
  },
  {
    "id": "black-forest-cruller-farmer-and-the-bell",
    "name": "Black Forest Cruller",
    "rating": 80,
    "cat": "Donut",
    "sub": "French Cruller",
    "spot": "farmer-and-the-bell"
  },
  {
    "id": "apple-pie-crumb-cruller-farmer-and-the-bell",
    "name": "Apple Pie Crumb Cruller",
    "rating": 85,
    "cat": "Donut",
    "sub": "French Cruller",
    "spot": "farmer-and-the-bell"
  },
  {
    "id": "mocha-cruller-farmer-and-the-bell",
    "name": "Mocha Cruller",
    "rating": 85,
    "cat": "Donut",
    "sub": "French Cruller",
    "spot": "farmer-and-the-bell"
  },
  {
    "id": "sugar-spice-cruller-farmer-and-the-bell",
    "name": "Sugar & Spice Cruller",
    "rating": 87.5,
    "cat": "Donut",
    "sub": "French Cruller",
    "spot": "farmer-and-the-bell"
  },
  {
    "id": "haitian-pb-j-cruller-farmer-and-the-bell",
    "name": "Haitian PB & J Cruller",
    "rating": 90,
    "cat": "Donut",
    "sub": "French Cruller",
    "spot": "farmer-and-the-bell"
  },
  {
    "id": "maple-cruller-farmer-and-the-bell",
    "name": "Maple Cruller",
    "rating": 92.5,
    "cat": "Donut",
    "sub": "French Cruller",
    "spot": "farmer-and-the-bell"
  },
  {
    "id": "blueberry-old-fashioned-glazed-davis-square-hand-crafted-donuts-bagels",
    "name": "Blueberry Old Fashioned Glazed",
    "rating": 60,
    "cat": "Donut",
    "sub": "Cake Donut (Blueberry)",
    "spot": "davis-square-hand-crafted-donuts-bagels"
  },
  {
    "id": "maple-frosted-davis-square-hand-crafted-donuts-bagels",
    "name": "Maple Frosted",
    "rating": 65,
    "cat": "Donut",
    "sub": "Yeast Donut (Other)",
    "spot": "davis-square-hand-crafted-donuts-bagels"
  },
  {
    "id": "glazed-davis-square-hand-crafted-donuts-bagels",
    "name": "Glazed",
    "rating": 67.5,
    "cat": "Donut",
    "sub": "Yeast Donut (Glazed/Honey Dip)",
    "spot": "davis-square-hand-crafted-donuts-bagels"
  },
  {
    "id": "jelly-davis-square-hand-crafted-donuts-bagels",
    "name": "Jelly",
    "rating": 70,
    "cat": "Donut",
    "sub": "Filled Donut (Jelly)",
    "spot": "davis-square-hand-crafted-donuts-bagels"
  },
  {
    "id": "boston-cream-davis-square-hand-crafted-donuts-bagels",
    "name": "Boston Cream",
    "rating": 70,
    "cat": "Donut",
    "sub": "Filled Donut (Boston Cream)",
    "spot": "davis-square-hand-crafted-donuts-bagels"
  },
  {
    "id": "chocolate-frosted-plain-cake-donuts-with-a-difference",
    "name": "Chocolate Frosted Plain Cake",
    "rating": 87.5,
    "cat": "Donut",
    "sub": "Cake Donut (Other)",
    "spot": "donuts-with-a-difference"
  },
  {
    "id": "glazed-cake-stick-donuts-with-a-difference",
    "name": "Glazed Cake Stick",
    "rating": 87.5,
    "cat": "Donut",
    "sub": "Cake Donut (Other)",
    "spot": "donuts-with-a-difference"
  },
  {
    "id": "raspberry-jelly-donuts-with-a-difference",
    "name": "Raspberry Jelly",
    "rating": 95,
    "cat": "Donut",
    "sub": "Filled Donut (Jelly)",
    "spot": "donuts-with-a-difference"
  },
  {
    "id": "maple-frosted-donuts-with-a-difference",
    "name": "Maple Frosted",
    "rating": 97.5,
    "cat": "Donut",
    "sub": "Yeast Donut (Other)",
    "spot": "donuts-with-a-difference"
  },
  {
    "id": "boston-cream-donuts-with-a-difference",
    "name": "Boston Cream",
    "rating": 97.5,
    "cat": "Donut",
    "sub": "Filled Donut (Boston Cream)",
    "spot": "donuts-with-a-difference"
  },
  {
    "id": "honey-dip-glazed-donuts-with-a-difference",
    "name": "Honey Dip (Glazed)",
    "rating": 100,
    "cat": "Donut",
    "sub": "Yeast Donut (Glazed/Honey Dip)",
    "spot": "donuts-with-a-difference"
  },
  {
    "id": "glazed-cake-donut-the-common-man-donut-shop",
    "name": "Glazed Cake Donut",
    "rating": 82.5,
    "cat": "Donut",
    "sub": "Cake Donut (Other)",
    "spot": "the-common-man-donut-shop"
  },
  {
    "id": "cinnamon-sugar-apple-cider-donut-the-common-man-donut-shop",
    "name": "Cinnamon Sugar Apple Cider Donut",
    "rating": 87.5,
    "cat": "Donut",
    "sub": "Cake Donut (Apple Cider)",
    "spot": "the-common-man-donut-shop"
  },
  {
    "id": "peach-cobbler-ginger-cake-donut-the-common-man-donut-shop",
    "name": "Peach Cobbler Ginger Cake Donut",
    "rating": 92.5,
    "cat": "Donut",
    "sub": "Cake Donut (Other)",
    "spot": "the-common-man-donut-shop"
  },
  {
    "id": "apple-cider-donut-maple-filled-whoopie-pie-the-common-man-donut-shop",
    "name": "Apple Cider Donut Maple Filled Whoopie Pie",
    "rating": 95,
    "cat": "Donut",
    "sub": "Cake Donut (Other)",
    "spot": "the-common-man-donut-shop"
  },
  {
    "id": "s-mores-donut-lighthouse-local",
    "name": "S'mores Donut",
    "rating": 62.5,
    "cat": "Donut",
    "sub": "Yeast Donut (Other)",
    "spot": "lighthouse-local"
  },
  {
    "id": "key-lime-pie-donut-lighthouse-local",
    "name": "Key Lime Pie Donut",
    "rating": 65,
    "cat": "Donut",
    "sub": "Yeast Donut (Other)",
    "spot": "lighthouse-local"
  },
  {
    "id": "glazed-donut-lighthouse-local",
    "name": "Glazed Donut",
    "rating": 67.5,
    "cat": "Donut",
    "sub": "Yeast Donut (Glazed/Honey Dip)",
    "spot": "lighthouse-local"
  },
  {
    "id": "blueberry-lemon-frosted-donut-lighthouse-local",
    "name": "Blueberry Lemon Frosted Donut",
    "rating": 70,
    "cat": "Donut",
    "sub": "Yeast Donut (Other)",
    "spot": "lighthouse-local"
  },
  {
    "id": "boston-cream-kane-s-donuts",
    "name": "Boston Cream",
    "rating": 85,
    "cat": "Donut",
    "sub": "Filled Donut (Boston Cream)",
    "spot": "kane-s-donuts"
  },
  {
    "id": "apple-fritter-kane-s-donuts",
    "name": "Apple Fritter",
    "rating": 87.5,
    "cat": "Donut",
    "sub": "Yeast Donut (Apple Fritter)",
    "spot": "kane-s-donuts"
  },
  {
    "id": "maine-blueberry-kane-s-donuts",
    "name": "Maine Blueberry",
    "rating": 90,
    "cat": "Donut",
    "sub": "Cake Donut (Blueberry)",
    "spot": "kane-s-donuts"
  },
  {
    "id": "sugar-jelly-kane-s-donuts",
    "name": "Sugar Jelly",
    "rating": 92.5,
    "cat": "Donut",
    "sub": "Filled Donut (Jelly)",
    "spot": "kane-s-donuts"
  },
  {
    "id": "honey-dip-kane-s-donuts",
    "name": "Honey Dip",
    "rating": 95,
    "cat": "Donut",
    "sub": "Yeast Donut (Glazed/Honey Dip)",
    "spot": "kane-s-donuts"
  },
  {
    "id": "maple-frosted-apple-cider-donut-chichester-country-store",
    "name": "Maple Frosted Apple Cider Donut",
    "rating": 70,
    "cat": "Donut",
    "sub": "Cake Donut (Apple Cider)",
    "spot": "chichester-country-store"
  },
  {
    "id": "apple-crumble-apple-cider-donut-chichester-country-store",
    "name": "Apple Crumble Apple Cider Donut",
    "rating": 75,
    "cat": "Donut",
    "sub": "Cake Donut (Apple Cider)",
    "spot": "chichester-country-store"
  },
  {
    "id": "glazed-apple-cider-donut-chichester-country-store",
    "name": "Glazed Apple Cider Donut",
    "rating": 75,
    "cat": "Donut",
    "sub": "Cake Donut (Apple Cider)",
    "spot": "chichester-country-store"
  },
  {
    "id": "cinnamon-sugar-apple-cider-donut-chichester-country-store",
    "name": "Cinnamon Sugar Apple Cider Donut",
    "rating": 75,
    "cat": "Donut",
    "sub": "Cake Donut (Apple Cider)",
    "spot": "chichester-country-store"
  },
  {
    "id": "chocolate-drizzle-apple-cider-donut-cider-bellies-doughnuts",
    "name": "Chocolate Drizzle Apple Cider Donut",
    "rating": 90,
    "cat": "Donut",
    "sub": "Cake Donut (Apple Cider)",
    "spot": "cider-bellies-doughnuts"
  },
  {
    "id": "plain-old-fashioned-apple-cider-donut-cider-bellies-doughnuts",
    "name": "Plain Old Fashioned Apple Cider Donut",
    "rating": 90,
    "cat": "Donut",
    "sub": "Cake Donut (Apple Cider)",
    "spot": "cider-bellies-doughnuts"
  },
  {
    "id": "maple-drizzle-apple-cider-donut-cider-bellies-doughnuts",
    "name": "Maple Drizzle Apple Cider Donut",
    "rating": 95,
    "cat": "Donut",
    "sub": "Cake Donut (Apple Cider)",
    "spot": "cider-bellies-doughnuts"
  },
  {
    "id": "cinnamon-sugar-apple-cider-donut-cider-bellies-doughnuts",
    "name": "Cinnamon Sugar Apple Cider Donut",
    "rating": 100,
    "cat": "Donut",
    "sub": "Cake Donut (Apple Cider)",
    "spot": "cider-bellies-doughnuts"
  },
  {
    "id": "donna-s-special-maple-frosted-w-apple-filling-donna-s-donuts",
    "name": "Donna's Special (Maple Frosted w/ Apple Filling)",
    "rating": 60,
    "cat": "Donut",
    "sub": "Filled Donut (Other)",
    "spot": "donna-s-donuts"
  },
  {
    "id": "chocolate-cruller-donna-s-donuts",
    "name": "Chocolate Cruller",
    "rating": 60,
    "cat": "Donut",
    "sub": "Cake Donut (Chocolate)",
    "spot": "donna-s-donuts"
  },
  {
    "id": "apple-filled-glazed-donna-s-donuts",
    "name": "Apple Filled Glazed",
    "rating": 65,
    "cat": "Donut",
    "sub": "Filled Donut (Other)",
    "spot": "donna-s-donuts"
  },
  {
    "id": "raspberry-jelly-donna-s-donuts",
    "name": "Raspberry Jelly",
    "rating": 67.5,
    "cat": "Donut",
    "sub": "Filled Donut (Jelly)",
    "spot": "donna-s-donuts"
  },
  {
    "id": "honey-dipped-donna-s-donuts",
    "name": "Honey Dipped",
    "rating": 72.5,
    "cat": "Donut",
    "sub": "Yeast Donut (Glazed/Honey Dip)",
    "spot": "donna-s-donuts"
  },
  {
    "id": "coffee-roll-donna-s-donuts",
    "name": "Coffee Roll",
    "rating": 85,
    "cat": "Donut",
    "sub": "Yeast Donut (Other)",
    "spot": "donna-s-donuts"
  },
  {
    "id": "marshmallow-fluff-donut-shack",
    "name": "Marshmallow Fluff",
    "rating": 60,
    "cat": "Donut",
    "sub": "Filled Donut (Other)",
    "spot": "donut-shack"
  },
  {
    "id": "sugar-jelly-donut-shack",
    "name": "Sugar Jelly",
    "rating": 65,
    "cat": "Donut",
    "sub": "Filled Donut (Jelly)",
    "spot": "donut-shack"
  },
  {
    "id": "apple-fritter-donut-shack",
    "name": "Apple Fritter",
    "rating": 72.5,
    "cat": "Donut",
    "sub": "Yeast Donut (Apple Fritter)",
    "spot": "donut-shack"
  },
  {
    "id": "boston-cream-donut-shack",
    "name": "Boston Cream",
    "rating": 75,
    "cat": "Donut",
    "sub": "Filled Donut (Boston Cream)",
    "spot": "donut-shack"
  },
  {
    "id": "glazed-donut-donut-shack",
    "name": "Glazed Donut",
    "rating": 80,
    "cat": "Donut",
    "sub": "Yeast Donut (Glazed/Honey Dip)",
    "spot": "donut-shack"
  },
  {
    "id": "apple-fritter-what-the-fluff-donuts",
    "name": "Apple Fritter",
    "rating": 77.5,
    "cat": "Donut",
    "sub": "Yeast Donut (Apple Fritter)",
    "spot": "what-the-fluff-donuts"
  },
  {
    "id": "blueberry-cake-what-the-fluff-donuts",
    "name": "Blueberry Cake",
    "rating": 77.5,
    "cat": "Donut",
    "sub": "Cake Donut (Blueberry)",
    "spot": "what-the-fluff-donuts"
  },
  {
    "id": "cinnamon-crunch-what-the-fluff-donuts",
    "name": "Cinnamon Crunch",
    "rating": 80,
    "cat": "Donut",
    "sub": "Yeast Donut (Other)",
    "spot": "what-the-fluff-donuts"
  },
  {
    "id": "raspberry-jelly-what-the-fluff-donuts",
    "name": "Raspberry Jelly",
    "rating": 82.5,
    "cat": "Donut",
    "sub": "Filled Donut (Jelly)",
    "spot": "what-the-fluff-donuts"
  },
  {
    "id": "glazed-donut-what-the-fluff-donuts",
    "name": "Glazed Donut",
    "rating": 87.5,
    "cat": "Donut",
    "sub": "Yeast Donut (Glazed/Honey Dip)",
    "spot": "what-the-fluff-donuts"
  },
  {
    "id": "boston-cream-what-the-fluff-donuts",
    "name": "Boston Cream",
    "rating": 87.5,
    "cat": "Donut",
    "sub": "Filled Donut (Boston Cream)",
    "spot": "what-the-fluff-donuts"
  },
  {
    "id": "chocolate-glaze-somebody-s-place",
    "name": "Chocolate Glaze",
    "rating": 67.5,
    "cat": "Donut",
    "sub": "Cake Donut (Chocolate)",
    "spot": "somebody-s-place"
  },
  {
    "id": "fried-dough-donut-somebody-s-place",
    "name": "Fried Dough Donut",
    "rating": 82.5,
    "cat": "Donut",
    "sub": "Yeast Donut (Other)",
    "spot": "somebody-s-place"
  },
  {
    "id": "boston-cream-somebody-s-place",
    "name": "Boston Cream",
    "rating": 87.5,
    "cat": "Donut",
    "sub": "Filled Donut (Boston Cream)",
    "spot": "somebody-s-place"
  },
  {
    "id": "tiger-tail-somebody-s-place",
    "name": "Tiger Tail",
    "rating": 90,
    "cat": "Donut",
    "sub": "Yeast Donut (Other)",
    "spot": "somebody-s-place"
  },
  {
    "id": "honey-dip-somebody-s-place",
    "name": "Honey Dip",
    "rating": 92.5,
    "cat": "Donut",
    "sub": "Yeast Donut (Glazed/Honey Dip)",
    "spot": "somebody-s-place"
  },
  {
    "id": "glazed-donut-goody-good-donuts",
    "name": "Glazed Donut",
    "rating": 70,
    "cat": "Donut",
    "sub": "Yeast Donut (Glazed/Honey Dip)",
    "spot": "goody-good-donuts"
  },
  {
    "id": "boston-cream-goody-good-donuts",
    "name": "Boston Cream",
    "rating": 75,
    "cat": "Donut",
    "sub": "Filled Donut (Boston Cream)",
    "spot": "goody-good-donuts"
  },
  {
    "id": "chocolate-glaze-goody-good-donuts",
    "name": "Chocolate Glaze",
    "rating": 90,
    "cat": "Donut",
    "sub": "Cake Donut (Chocolate)",
    "spot": "goody-good-donuts"
  },
  {
    "id": "chocolate-butternut-goody-good-donuts",
    "name": "Chocolate Butternut",
    "rating": 90,
    "cat": "Donut",
    "sub": "Cake Donut (Chocolate)",
    "spot": "goody-good-donuts"
  },
  {
    "id": "apple-cider-donut-goody-good-donuts",
    "name": "Apple Cider Donut",
    "rating": 65,
    "cat": "Donut",
    "sub": "Cake Donut (Apple Cider)",
    "spot": "goody-good-donuts"
  },
  {
    "id": "the-pickle-mac-panini-the-natural-pickle",
    "name": "The Pickle Mac Panini",
    "rating": 82.5,
    "cat": "Sandwich",
    "sub": "Other",
    "spot": "the-natural-pickle"
  },
  {
    "id": "philly-cheesesteak-pie-guys-pizzeria",
    "name": "Philly Cheesesteak",
    "rating": 82.5,
    "cat": "Sandwich (Sub)",
    "sub": "Steak & Cheese",
    "spot": "pie-guys-pizzeria"
  },
  {
    "id": "hot-chicken-sandwich-monte-s-fine-foods",
    "name": "Hot Chicken Sandwich",
    "rating": 90,
    "cat": "Sandwich",
    "sub": "Chicken Cutlet",
    "spot": "monte-s-fine-foods"
  },
  {
    "id": "fried-chicken-sandwich-palace-diner",
    "name": "Fried Chicken Sandwich",
    "rating": 85,
    "cat": "Sandwich",
    "sub": "Fried Chicken",
    "spot": "palace-diner"
  },
  {
    "id": "deluxe-sandwich-palace-diner",
    "name": "Deluxe Sandwich",
    "rating": 100,
    "cat": "Sandwich (Breakfast)",
    "sub": "Meat Egg Cheese",
    "spot": "palace-diner"
  },
  {
    "id": "the-breakfast-sandwich-w-sausage-finestkind",
    "name": "The Breakfast Sandwich (w/ Sausage)",
    "rating": 87.5,
    "cat": "Sandwich (Breakfast)",
    "sub": "Meat Egg Cheese",
    "spot": "finestkind"
  },
  {
    "id": "dorado-supreme-finestkind",
    "name": "Dorado Supreme",
    "rating": 95,
    "cat": "Sandwich (Breakfast)",
    "sub": "Other Breakfast Sandwich",
    "spot": "finestkind"
  },
  {
    "id": "sausage-egg-cheese-on-a-biscuit-lil-s-cafe",
    "name": "Sausage/Egg/Cheese on a Biscuit",
    "rating": 72.5,
    "cat": "Sandwich (Breakfast)",
    "sub": "Grab & Go",
    "spot": "lil-s-cafe"
  },
  {
    "id": "maine-maple-sausage-egg-cheese-on-sesame-bagel-henry-s-bagel-deli",
    "name": "Maine Maple Sausage/Egg/Cheese on Sesame Bagel",
    "rating": 77.5,
    "cat": "Sandwich (Breakfast)",
    "sub": "Meat Egg Cheese",
    "spot": "henry-s-bagel-deli"
  },
  {
    "id": "lox-on-everything-bagel-henry-s-bagel-deli",
    "name": "Lox on Everything Bagel",
    "rating": 82.5,
    "cat": "Sandwich (Open-Faced)",
    "sub": "Smoked Salmon",
    "spot": "henry-s-bagel-deli"
  },
  {
    "id": "chipotle-pastrami-sam-lagrassa-s",
    "name": "Chipotle Pastrami",
    "rating": 100,
    "cat": "Sandwich",
    "sub": "Pastrami",
    "spot": "sam-lagrassa-s"
  },
  {
    "id": "beef-boursin-on-toasted-focaccia-dave-s-fresh-pasta",
    "name": "Beef & Boursin (on Toasted Focaccia)",
    "rating": 85,
    "cat": "Sandwich",
    "sub": "Other",
    "spot": "dave-s-fresh-pasta"
  },
  {
    "id": "chicken-parmesan-sub-diblasi-s-subs",
    "name": "Chicken Parmesan Sub",
    "rating": 67.5,
    "cat": "Sandwich (Sub)",
    "sub": "Chicken Cutlet",
    "spot": "diblasi-s-subs"
  },
  {
    "id": "chicken-cutlet-parmesan-sub-la-cascia-s-bakery",
    "name": "Chicken Cutlet Parmesan Sub",
    "rating": 82.5,
    "cat": "Sandwich (Sub)",
    "sub": "Chicken Cutlet",
    "spot": "la-cascia-s-bakery"
  },
  {
    "id": "marinated-steak-tip-sub-la-cascia-s-bakery",
    "name": "Marinated Steak Tip Sub",
    "rating": 95,
    "cat": "Sandwich (Sub)",
    "sub": "Steak Tip",
    "spot": "la-cascia-s-bakery"
  },
  {
    "id": "italian-sub-la-cascia-s-bakery",
    "name": "Italian Sub",
    "rating": 95,
    "cat": "Sandwich (Sub)",
    "sub": "Italian Cold Cut",
    "spot": "la-cascia-s-bakery"
  },
  {
    "id": "italian-martone-s-market-cafe",
    "name": "Italian",
    "rating": 62.5,
    "cat": "Sandwich",
    "sub": "Italian Cold Cut",
    "spot": "martone-s-market-cafe"
  },
  {
    "id": "vermonter-martone-s-market-cafe",
    "name": "Vermonter",
    "rating": 72.5,
    "cat": "Sandwich",
    "sub": "Other",
    "spot": "martone-s-market-cafe"
  },
  {
    "id": "italian-hoagie-ida",
    "name": "Italian Hoagie",
    "rating": 95,
    "cat": "Sandwich (Sub)",
    "sub": "Italian Cold Cut",
    "spot": "ida"
  },
  {
    "id": "aunty-ann-poppy-cafe-market",
    "name": "Aunty Ann",
    "rating": 75,
    "cat": "Sandwich",
    "sub": "Other",
    "spot": "poppy-cafe-market"
  },
  {
    "id": "the-po-poppy-cafe-market",
    "name": "The Po",
    "rating": 87.5,
    "cat": "Sandwich",
    "sub": "Other",
    "spot": "poppy-cafe-market"
  },
  {
    "id": "hot-italian-gill-s-delicatessen",
    "name": "Hot Italian",
    "rating": 72.5,
    "cat": "Sandwich (Sub)",
    "sub": "Italian Cold Cut",
    "spot": "gill-s-delicatessen"
  },
  {
    "id": "the-roman-gold-calisto-s",
    "name": "The Roman Gold",
    "rating": 77.5,
    "cat": "Sandwich (Sub)",
    "sub": "Chicken Cutlet",
    "spot": "calisto-s"
  },
  {
    "id": "the-south-end-calisto-s",
    "name": "The South End",
    "rating": 80,
    "cat": "Sandwich (Sub)",
    "sub": "Other",
    "spot": "calisto-s"
  },
  {
    "id": "inferno-gusto-italian-cafe",
    "name": "Inferno",
    "rating": 92.5,
    "cat": "Sandwich (Breakfast)",
    "sub": "Meat Egg Cheese",
    "spot": "gusto-italian-cafe"
  },
  {
    "id": "milano-gusto-italian-cafe",
    "name": "Milano",
    "rating": 100,
    "cat": "Sandwich",
    "sub": "Chicken Cutlet",
    "spot": "gusto-italian-cafe"
  },
  {
    "id": "steak-cheese-benny-s-fresh-eats-market",
    "name": "Steak & Cheese",
    "rating": 62.5,
    "cat": "Sandwich (Sub)",
    "sub": "Steak & Cheese",
    "spot": "benny-s-fresh-eats-market"
  },
  {
    "id": "the-barnyard-sammy-benny-s-fresh-eats-market",
    "name": "The Barnyard Sammy",
    "rating": 87.5,
    "cat": "Sandwich (Breakfast)",
    "sub": "Meat Egg Cheese",
    "spot": "benny-s-fresh-eats-market"
  },
  {
    "id": "fiery-chipotle-gilford-village-store",
    "name": "Fiery Chipotle",
    "rating": 75,
    "cat": "Sandwich",
    "sub": "Other",
    "spot": "gilford-village-store"
  },
  {
    "id": "outing-club-gilford-village-store",
    "name": "Outing Club",
    "rating": 77.5,
    "cat": "Sandwich",
    "sub": "Turkey Club",
    "spot": "gilford-village-store"
  },
  {
    "id": "the-fancy-mike-patty-s",
    "name": "The Fancy",
    "rating": 87.5,
    "cat": "Sandwich (Breakfast)",
    "sub": "Meat Egg Cheese",
    "spot": "mike-patty-s"
  },
  {
    "id": "carolina-caviar-mike-patty-s",
    "name": "Carolina Caviar",
    "rating": 90,
    "cat": "Sandwich (Breakfast)",
    "sub": "Meat Egg Cheese",
    "spot": "mike-patty-s"
  },
  {
    "id": "buffalo-chicken-wrap-honey-s-country-store-deli",
    "name": "Buffalo Chicken Wrap",
    "rating": 67.5,
    "cat": "Sandwich (Wrap)",
    "sub": "Buffalo Chicken",
    "spot": "honey-s-country-store-deli"
  },
  {
    "id": "roast-beef-sub-honey-s-country-store-deli",
    "name": "Roast Beef Sub",
    "rating": 70,
    "cat": "Sandwich (Sub)",
    "sub": "Other",
    "spot": "honey-s-country-store-deli"
  },
  {
    "id": "curry-chicken-salad-wrap-honey-s-country-store-deli",
    "name": "Curry Chicken Salad Wrap",
    "rating": 75,
    "cat": "Sandwich (Wrap)",
    "sub": "Other",
    "spot": "honey-s-country-store-deli"
  },
  {
    "id": "buzz-kill-the-boro-baking-co",
    "name": "Buzz Kill",
    "rating": 72.5,
    "cat": "Sandwich (Breakfast)",
    "sub": "Other Breakfast Sandwich",
    "spot": "the-boro-baking-co"
  },
  {
    "id": "underdog-the-boro-baking-co",
    "name": "Underdog",
    "rating": 75,
    "cat": "Sandwich (Breakfast)",
    "sub": "Other Breakfast Sandwich",
    "spot": "the-boro-baking-co"
  },
  {
    "id": "birch-lane-the-boro-baking-co",
    "name": "Birch Lane",
    "rating": 77.5,
    "cat": "Sandwich",
    "sub": "Other",
    "spot": "the-boro-baking-co"
  },
  {
    "id": "black-cat-the-boro-baking-co",
    "name": "Black Cat",
    "rating": 87.5,
    "cat": "Sandwich",
    "sub": "BLT",
    "spot": "the-boro-baking-co"
  },
  {
    "id": "good-ol-boy-the-boro-baking-co",
    "name": "Good Ol Boy",
    "rating": 90,
    "cat": "Sandwich (Breakfast)",
    "sub": "Meat Egg Cheese",
    "spot": "the-boro-baking-co"
  },
  {
    "id": "sausage-egg-cheese-on-english-muffin-chichester-country-store",
    "name": "Sausage Egg & Cheese on English Muffin",
    "rating": 85,
    "cat": "Sandwich (Breakfast)",
    "sub": "Grab & Go",
    "spot": "chichester-country-store"
  },
  {
    "id": "cheesesteak-on-seeded-roll-mickey-s-ny-pizza",
    "name": "Cheesesteak on Seeded Roll",
    "rating": 80,
    "cat": "Sandwich (Sub)",
    "sub": "Steak & Cheese",
    "spot": "mickey-s-ny-pizza"
  },
  {
    "id": "full-belli-sandwich-on-bulky-roll-full-belli-deli",
    "name": "Full Belli Sandwich on Bulky Roll",
    "rating": 67.5,
    "cat": "Sandwich",
    "sub": "Other",
    "spot": "full-belli-deli"
  },
  {
    "id": "everything-but-the-kitchen-sink-julie-s-kitchen",
    "name": "Everything But \"The Kitchen\" Sink",
    "rating": 80,
    "cat": "Sandwich",
    "sub": "Other",
    "spot": "julie-s-kitchen"
  },
  {
    "id": "turkey-blt-julie-s-kitchen",
    "name": "Turkey BLT",
    "rating": 80,
    "cat": "Sandwich",
    "sub": "BLT",
    "spot": "julie-s-kitchen"
  },
  {
    "id": "pastrami-reuben-julie-s-kitchen",
    "name": "Pastrami Reuben",
    "rating": 82.5,
    "cat": "Sandwich",
    "sub": "Reuben",
    "spot": "julie-s-kitchen"
  },
  {
    "id": "steak-cheese-melt-julie-s-kitchen",
    "name": "Steak & Cheese Melt",
    "rating": 90,
    "cat": "Sandwich",
    "sub": "Steak & Cheese",
    "spot": "julie-s-kitchen"
  },
  {
    "id": "jimmy-s-chicken-cutlet-borrelli-s-italian-deli",
    "name": "Jimmy's Chicken Cutlet",
    "rating": 80,
    "cat": "Sandwich (Sub)",
    "sub": "Chicken Cutlet",
    "spot": "borrelli-s-italian-deli"
  },
  {
    "id": "chicken-caesar-salad-wrap-the-shop-at-dovetail",
    "name": "Chicken Caesar Salad Wrap",
    "rating": 67.5,
    "cat": "Sandwich (Wrap)",
    "sub": "Chicken Caesar",
    "spot": "the-shop-at-dovetail"
  },
  {
    "id": "spicy-italian-the-shop-at-dovetail",
    "name": "Spicy Italian",
    "rating": 72.5,
    "cat": "Sandwich",
    "sub": "Italian Cold Cut",
    "spot": "the-shop-at-dovetail"
  },
  {
    "id": "ribeye-steak-and-cheese-square-deli-pizzeria",
    "name": "Ribeye Steak and Cheese",
    "rating": 95,
    "cat": "Sandwich (Sub)",
    "sub": "Steak & Cheese",
    "spot": "square-deli-pizzeria"
  },
  {
    "id": "steak-cheese-w-onion-mayo-sub-crazy",
    "name": "Steak & Cheese (w/ Onion & Mayo)",
    "rating": 77.5,
    "cat": "Sandwich (Sub)",
    "sub": "Steak & Cheese",
    "spot": "sub-crazy"
  },
  {
    "id": "chef-pete-s-famous-meatball-sub-crazy",
    "name": "Chef Pete’s Famous Meatball",
    "rating": 72.5,
    "cat": "Sandwich (Sub)",
    "sub": "Meatball",
    "spot": "sub-crazy"
  },
  {
    "id": "italian-sub-sub-crazy",
    "name": "Italian Sub",
    "rating": 75,
    "cat": "Sandwich (Sub)",
    "sub": "Italian Cold Cut",
    "spot": "sub-crazy"
  },
  {
    "id": "bada-bing-sub-crazy",
    "name": "BADA BING",
    "rating": 82.5,
    "cat": "Sandwich (Sub)",
    "sub": "Chicken Cutlet",
    "spot": "sub-crazy"
  },
  {
    "id": "la-paradiso-all-antico-vinaio",
    "name": "La Paradiso",
    "rating": 75,
    "cat": "Sandwich",
    "sub": "Italian Cold Cut",
    "spot": "all-antico-vinaio"
  },
  {
    "id": "panino-bricco-salumeria-pasta-shop",
    "name": "Panino",
    "rating": 92.5,
    "cat": "Sandwich",
    "sub": "Italian Cold Cut",
    "spot": "bricco-salumeria-pasta-shop"
  },
  {
    "id": "mortadella-focaccia-sandwich-bricco-salumeria-pasta-shop",
    "name": "Mortadella Focaccia Sandwich",
    "rating": 85,
    "cat": "Sandwich",
    "sub": "Italian Cold Cut",
    "spot": "bricco-salumeria-pasta-shop"
  },
  {
    "id": "sonny-corleone-figaro-s",
    "name": "Sonny Corleone",
    "rating": 85,
    "cat": "Sandwich (Wrap)",
    "sub": "Other",
    "spot": "figaro-s"
  },
  {
    "id": "the-two-timer-figaro-s",
    "name": "The Two-Timer",
    "rating": 97.5,
    "cat": "Sandwich",
    "sub": "Steak & Cheese",
    "spot": "figaro-s"
  },
  {
    "id": "goodfella-figaro-s",
    "name": "Goodfella",
    "rating": 92.5,
    "cat": "Sandwich",
    "sub": "Italian Cold Cut",
    "spot": "figaro-s"
  },
  {
    "id": "vodka-parmesan-table-mercato",
    "name": "Vodka Parmesan",
    "rating": 90,
    "cat": "Sandwich (Sub)",
    "sub": "Chicken Cutlet",
    "spot": "table-mercato"
  },
  {
    "id": "the-table-table-mercato",
    "name": "The TABLE",
    "rating": 92.5,
    "cat": "Sandwich",
    "sub": "Chicken Cutlet",
    "spot": "table-mercato"
  },
  {
    "id": "pepperoni-pizza-monte-s-fine-foods",
    "name": "Pepperoni Pizza",
    "rating": 95,
    "cat": "Pizza",
    "sub": "Roman Style Pizza",
    "spot": "monte-s-fine-foods"
  },
  {
    "id": "pepperoni-pizza-peng-s-pizza-pies",
    "name": "Pepperoni Pizza",
    "rating": 87.5,
    "cat": "Pizza",
    "sub": "New Haven Style apizza",
    "spot": "peng-s-pizza-pies"
  },
  {
    "id": "spicy-honey-pickled-jalapeno-pizza-peng-s-pizza-pies",
    "name": "Spicy Honey & Pickled Jalapeño Pizza",
    "rating": 90,
    "cat": "Pizza",
    "sub": "New Haven Style apizza",
    "spot": "peng-s-pizza-pies"
  },
  {
    "id": "pepperoni-margherita-pizza-the-parker-pie-company",
    "name": "Pepperoni Margherita Pizza",
    "rating": 77.5,
    "cat": "Pizza",
    "sub": "Other Pizza Style",
    "spot": "the-parker-pie-company"
  },
  {
    "id": "pepperoni-pizza-american-flatbread",
    "name": "Pepperoni Pizza",
    "rating": 67.5,
    "cat": "Pizza",
    "sub": "Flatbread Pizza",
    "spot": "american-flatbread"
  },
  {
    "id": "plain-pie-ida",
    "name": "Plain Pie",
    "rating": 92.5,
    "cat": "Pizza",
    "sub": "NY Style Pizza",
    "spot": "ida"
  },
  {
    "id": "pepperoni-pizza-tartaglia-s-pizza",
    "name": "Pepperoni Pizza",
    "rating": 72.5,
    "cat": "Pizza",
    "sub": "Other Pizza Style",
    "spot": "tartaglia-s-pizza"
  },
  {
    "id": "sausage-pizza-brewer-s-fork",
    "name": "Sausage Pizza",
    "rating": 70,
    "cat": "Pizza",
    "sub": "Other Pizza Style",
    "spot": "brewer-s-fork"
  },
  {
    "id": "killa-b-brewer-s-fork",
    "name": "Killa B",
    "rating": 80,
    "cat": "Pizza",
    "sub": "Other Pizza Style",
    "spot": "brewer-s-fork"
  },
  {
    "id": "pepperoni-pizza-garlic-breath-pizza",
    "name": "Pepperoni Pizza",
    "rating": 90,
    "cat": "Pizza",
    "sub": "NY Style Pizza",
    "spot": "garlic-breath-pizza"
  },
  {
    "id": "pepperoni-vodka-sauce-pesto-pizza-mickey-s-ny-pizza",
    "name": "Pepperoni Vodka Sauce & Pesto Pizza",
    "rating": 65,
    "cat": "Pizza",
    "sub": "Sicilian Style Pizza",
    "spot": "mickey-s-ny-pizza"
  },
  {
    "id": "buffalo-chicken-pizza-mickey-s-ny-pizza",
    "name": "Buffalo Chicken Pizza",
    "rating": 70,
    "cat": "Pizza",
    "sub": "NY Style Pizza",
    "spot": "mickey-s-ny-pizza"
  },
  {
    "id": "pepperoni-pizza-vintage-pizza",
    "name": "Pepperoni Pizza",
    "rating": 77.5,
    "cat": "Pizza",
    "sub": "New England Italian-American Style Pizza",
    "spot": "vintage-pizza"
  },
  {
    "id": "pepperoni-pizza-square-deli-pizzeria",
    "name": "Pepperoni Pizza",
    "rating": 95,
    "cat": "Pizza",
    "sub": "NY Style Pizza",
    "spot": "square-deli-pizzeria"
  },
  {
    "id": "pepperoni-pizza-la-festa-brick-brew",
    "name": "Pepperoni Pizza",
    "rating": 82.5,
    "cat": "Pizza",
    "sub": "Other Pizza Style",
    "spot": "la-festa-brick-brew"
  },
  {
    "id": "pepperoni-pizza-pizza-lisa",
    "name": "Pepperoni Pizza",
    "rating": 82.5,
    "cat": "Pizza",
    "sub": "New England Italian-American Style Pizza",
    "spot": "pizza-lisa"
  },
  {
    "id": "pepperoni-pizza-pie-guys-pizzeria",
    "name": "Pepperoni Pizza",
    "rating": 62.5,
    "cat": "Pizza",
    "sub": "New England Italian-American Style Pizza",
    "spot": "pie-guys-pizzeria"
  },
  {
    "id": "pepperoni-pizza-tilton-house-of-pizza",
    "name": "Pepperoni Pizza",
    "rating": 67.5,
    "cat": "Pizza",
    "sub": "New England Greek Style Pizza",
    "spot": "tilton-house-of-pizza"
  },
  {
    "id": "pepperoni-pizza-joanie-s-pizza",
    "name": "Pepperoni Pizza",
    "rating": 87.5,
    "cat": "Pizza",
    "sub": "NY Style Pizza",
    "spot": "joanie-s-pizza"
  },
  {
    "id": "pepperoni-pizza-elvio-s-pizzeria",
    "name": "Pepperoni Pizza",
    "rating": 70,
    "cat": "Pizza",
    "sub": "New England Italian-American Style Pizza",
    "spot": "elvio-s-pizzeria"
  }
];

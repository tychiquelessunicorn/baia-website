import { cellarItems } from "./cellar";

export type ExploreItem = {
  group: string;
  name: string;
  description: string;
};

export type MenuChapter = {
  id: string;
  label: string;
  intro: string;
  items: ExploreItem[];
};

const seafood: ExploreItem[] = [
  { group: "To start", name: "Baked Snails", description: "Oven baked snails smothered in a creamy garlic and herb butter." },
  { group: "To start", name: "Black Mussels In Riesling", description: "Steamed mussels served in a white wine, garlic and thyme cream, with toasted parmesan and herb crostini." },
  { group: "To start", name: "Grilled Calamari", description: "Succulent tubes grilled in lemon butter, perfected with a light garlic sauce." },
  { group: "To start", name: "Mini Langoustines", description: "Four grilled langoustines dressed with olive oil, infused with fresh garlic, ginger and chilli." },
  { group: "To start", name: "Seared Scallops", description: "Atlantic scallops seared with thyme oil, served with a micro herb salad, fresh citrus, jalapeño and a black pepper soy dressing." },
  { group: "To start", name: "Live Abalone", description: "Live West Coast abalone flame-grilled in the shell with garlic butter, served with a ginger and soy dipping sauce and fresh lemon." },
  { group: "To start", name: "Gochujang Roasted Prawns", description: "Seared with olive oil and smoked salt, served with a roasted red pepper salsa, olive tapenade, lemon beurre blanc and baby cilantro." },
  { group: "To start", name: "Prawn And Lobster Risotto", description: "Creamy flame-grilled lobster and prawn risotto with parmesan and saffron." },
  { group: "To start", name: "Creamy Seafood Bisque", description: "Tomato roasted seafood bisque with a steamed prawn tail." },
  { group: "To start", name: "Oysters Thermidor", description: "Seared in the shell, topped with Thermidor sauce and gratinated." },
  { group: "To start", name: "Fresh Oysters", description: "Six, nine or twelve oysters on ice with lemon. Shallot vinaigrette or horseradish cocktail sauce." },
  { group: "To start", name: "Prawn Cocktail", description: "De-shelled prawns steamed and chilled, served with sliced avocado and a traditional Marie Rose sauce." },
  { group: "To start", name: "Crispy Prawn And Tuna", description: "Tuna sashimi and crispy Japanese-style prawns with wild-caught salmon caviar, avocado, wasabi and soy." },
  { group: "To start", name: "Seafood Salad", description: "Grilled calamari, prawns, squid bites and steamed black mussels, served with fresh greens and a thyme and garlic dressing." },
  { group: "Raw", name: "Linefish Tiradito", description: "Linefish tiradito with aji amarillo, yuzu ginger and lime marmalade." },
  { group: "Raw", name: "Salmon Crudo", description: "Norwegian salmon crudo, citrus and fennel, with cultivated oyster, cucumber, ginger, lime and wild-caught salmon caviar." },
  { group: "Raw", name: "Prawn And Langoustine Ceviche", description: "Apple, cucumber and lime tiger’s milk, red chilli, ginger and mint." },
  { group: "Raw", name: "Aguachile Negro", description: "Toasted garlic and charred chilli prawns in a dark umami marinade, with cucumber, avocado, red onion and Mexican tostada." },
  { group: "Raw", name: "Kingklip Ceviche", description: "Kingklip ceviche with litchi, lime and jalapeño tiger’s milk, red onion, crispy chilli and baby cilantro." },
  { group: "Raw", name: "Kabeljou Maracuja Ceviche", description: "Ginger and lime marinated kabeljou, passionfruit and baby fennel tiger’s milk, citrus, celery and aji limo." },
  { group: "Raw", name: "Seabass Tiradito", description: "Seabass marinated in yuzu, pineapple and citrus with chilli, red onion and seasonal fruit." },
  { group: "From the sea", name: "Queen Prawns", description: "The traditional flavours of the former Portuguese colonies." },
  { group: "From the sea", name: "King Prawns", description: "The traditional flavours of the former Portuguese colonies." },
  { group: "From the sea", name: "Tiger Prawns", description: "Medium tiger prawns, in the traditional flavours of the former Portuguese colonies." },
  { group: "From the sea", name: "Giant Tiger Prawns", description: "The traditional flavours of the former Portuguese colonies." },
  { group: "From the sea", name: "Langoustines", description: "A sweeter crustacean, prepared to bring out its subtle flavour." },
  { group: "From the sea", name: "Baby Lobster", description: "Fresh lobster, grilled and served with lemon butter and garlic sauce." },
  { group: "From the sea", name: "West Coast Rock Lobster", description: "Large West Coast lobster, grilled, steamed, dressed in olive oil, or finished Thermidor." },
  { group: "From the sea", name: "East Coast Rock Lobster", description: "Large East Coast lobster, grilled, steamed, dressed in olive oil, or finished Thermidor." },
  { group: "From the sea", name: "Mozambican Prawn Curry", description: "Eight partially shelled queen prawns in a mild coconut cream curry." },
  { group: "From the sea", name: "Calamari", description: "Succulent tubes grilled with lemon butter and a light garlic sauce." },
  { group: "From the sea", name: "Linefish And Lobster", description: "Garlic-butter grilled linefish with a lobster tail, pumpkin, gem squash and shiitake fricassee, wild-caught salmon caviar and lemon butter." },
  { group: "From the sea", name: "Linefish Of The Day", description: "Freshly caught fillet, grilled in lemon and light garlic butter, or pan-fried with olive oil, lemon and thyme." },
  { group: "From the sea", name: "Kingklip Fillet", description: "Pan-fried in fresh ginger, garlic and coriander, served with a pickled ginger salsa." },
  { group: "From the sea", name: "Whole Baby Kingklip", description: "Grilled on the bone with lemon butter and fresh herbs." },
  { group: "From the sea", name: "Tre Pesca", description: "Three flavours of fish, grilled in olive oil, with pan-roasted mushrooms, red onion, capsicum, baby potatoes and lemon cream." },
  { group: "From the sea", name: "Linefish And Grilled Langoustine", description: "Pan-fried linefish and grilled langoustine on potato purée, mixed peppers, mushrooms, peas and a lemon cream." },
  { group: "From the sea", name: "Norwegian Salmon And Lobster", description: "Flame-grilled, with sliced jalapeño, château potatoes and peas, half a crayfish and a lime marmalade." },
  { group: "From the sea", name: "Pumpkin Seed Crusted Salmon", description: "Norwegian salmon on long-stem broccoli, potato purée and a vegetable medley, with a tomato and lime cream." },
  { group: "From the sea", name: "Creole Kingklip With Black Mussels", description: "Cajun-spiced grilled kingklip with black mussels in a roasted tomato and red pepper sauce, lime and fresh oregano." },
  { group: "From the sea", name: "Kingklip With Crayfish Thermidor", description: "Grilled kingklip fillet with a crayfish tail Thermidor." },
];

const meat: ExploreItem[] = [
  { group: "To start", name: "Beef Trinchado", description: "Strips of pan-fried beef tenderloin, deglazed in port, with chilli, garlic, fresh herbs, paprika and cream." },
  { group: "To start", name: "Bone Marrow", description: "Olive oil and chilli roasted beef shank marrow, with lemon, rock salt, thyme and rosemary, and a caper, bell pepper and black olive salsa." },
  { group: "To start", name: "Beef Tataki", description: "Hoisin beef tataki with toasted sesame, sugar snap, coriander and spring onion." },
  { group: "To start", name: "Venison Carpaccio", description: "Flame-grilled springbok loin, butter-roasted pumpkin, watercress and pumpkin seed salad with a candied ginger dressing." },
  { group: "From the grill", name: "Grilled Prime Beef Fillet", description: "Grilled to the temperature you choose, with roasted vegetables and hand-cut potato fries. Pepper sauce, mushroom sauce or a red wine jus." },
  { group: "From the grill", name: "Chateaubriand", description: "Sliced and set on sautéed mushrooms, with sauce béarnaise and pommes frites." },
  { group: "From the grill", name: "Flame-Grilled Sirloin", description: "Twenty-eight day aged sirloin with a garlic herb butter, mushrooms, seasonal greens and buttered mashed potato." },
  { group: "From the grill", name: "Fire-Roasted Springbok", description: "Springbok loin flame-grilled with rosemary butter and black pepper, served with a parmesan and toasted pumpkin seed risotto." },
  { group: "From the grill", name: "Beef Fillet And Baby Lobster", description: "Char-grilled fillet with parmesan cream, grilled baby West Coast rock lobster, garlic butter, hand-cut fries and shaved black truffle." },
  { group: "From the grill", name: "Beef Ribeye", description: "Aged ribeye flame-grilled with butter, red wine jus, roasted vegetables and hand-cut rosemary fries." },
  { group: "From the grill", name: "Karoo Wagyu Skirt Steak", description: "Grilled on the open flame with a bourbon pepper sauce, shoestring fries with parmesan and black truffle, and roasted vegetables." },
];

const poultry: ExploreItem[] = [
  { group: "Free range", name: "Chicken Supreme", description: "Flame-grilled with butter, garlic and fresh herbs, served with mustard mashed potatoes and sautéed exotic mushrooms in a mascarpone chardonnay cream." },
  { group: "Free range", name: "Whole Baby Chicken", description: "Grilled in the Portuguese style, with garlic and chilli." },
];

const roll = "Six maki pieces, or two as a hand roll. Premium filling wrapped in nori and sushi rice.";
const california = "Eight pieces.";
const sashimi = "Five pieces, freshly sliced, with daikon, cucumber, carrot, wasabi, soy sauce and ponzu.";
const nigiri = "Two pieces on freshly prepared sushi rice, in the traditional Japanese style.";

const sushi: ExploreItem[] = [
  { group: "California rolls", name: "Rainbow Roll", description: `${california} Salmon and avocado inside, topped with salmon, eel, tuna, linefish, avocado, Japanese mayonnaise, caviar and microgreens.` },
  { group: "California rolls", name: "Prawn Tempura Dragon Roll", description: `${california} Crispy prawn tempura and cucumber inside, topped with avocado, unagi sauce and toasted sesame seeds.` },
  { group: "California rolls", name: "Eel Dragon Roll", description: `${california} Cucumber inside, topped with eel and finished with unagi sauce.` },
  { group: "California rolls", name: "Red Dragon Roll", description: `${california} Spicy tuna and avocado inside, topped with tuna, avocado, sriracha, Japanese mayonnaise and caviar.` },
  { group: "California rolls", name: "Crazy Salmon Roll", description: `${california} Spicy salmon roll topped with coal-seared salmon toro and wild-caught salmon caviar.` },
  { group: "California rolls", name: "Vegetarian Roll", description: `${california} Exotic mushroom, sweet soy glaze, chives, Maldon salt flakes, shaved black truffle and lime.` },
  { group: "California rolls", name: "Tempura Prawn Roll", description: `${california} Tempura prawn inside, with crispy tempura crumbs outside, Japanese mayonnaise and caviar.` },
  { group: "California rolls", name: "Crispy Salmon And Tuna Roll", description: `${california} Crispy panko-fried salmon and tuna roll with spicy mayonnaise and Korean barbecue sauce.` },
  { group: "California rolls", name: "Lobster Roll", description: `${california} West Coast lobster and avocado with Japanese mayonnaise and wild-caught salmon caviar.` },
  { group: "California rolls", name: "Spicy Tuna And Avocado", description: `${california} Tuna, avocado, kimchi sauce, sriracha, sesame oil and spring onion.` },
  { group: "California rolls", name: "Salmon And Avocado", description: `${california} Salmon, avocado and toasted sesame.` },
  { group: "California rolls", name: "Prawn And Avocado", description: `${california} Succulent prawn paired with avocado and cream cheese.` },
  { group: "California rolls", name: "Alaskan King Crab And Avocado", description: `${california} Alaskan king crab, avocado, cucumber, Japanese mayonnaise, caviar and sesame.` },
  { group: "Maki and hand rolls", name: "Tuna", description: roll },
  { group: "Maki and hand rolls", name: "Salmon", description: roll },
  { group: "Maki and hand rolls", name: "Avocado", description: roll },
  { group: "Maki and hand rolls", name: "Cucumber", description: roll },
  { group: "Nigiri", name: "Tuna", description: nigiri },
  { group: "Nigiri", name: "Salmon", description: nigiri },
  { group: "Nigiri", name: "Prawn", description: nigiri },
  { group: "Nigiri", name: "Eel", description: nigiri },
  { group: "Nigiri", name: "Mackerel", description: nigiri },
  { group: "Nigiri", name: "Oyster", description: nigiri },
  { group: "Nigiri", name: "Baby Calamari", description: nigiri },
  { group: "Nigiri", name: "Linefish", description: nigiri },
  { group: "Nigiri", name: "West Coast Lobster", description: nigiri },
  { group: "Nigiri", name: "King Crab", description: nigiri },
  { group: "Nigiri", name: "Japanese Uni", description: nigiri },
  { group: "Nigiri", name: "Wild-Caught Salmon Caviar", description: nigiri },
  { group: "Platters", name: "Combo Platter", description: "Twelve pieces. A classic selection of sushi favourites: three each of tuna and salmon maki, and three each of tuna and salmon nigiri." },
  { group: "Platters", name: "Deluxe Platter", description: "Twenty-nine pieces of the chef’s premium selection. Spicy tuna and avocado, and salmon and avocado rolls; sashimi of tuna, salmon and seasonal linefish; nigiri of tuna, salmon, seasonal linefish, scallop, Alaskan king crab and mackerel." },
  { group: "Omakase", name: "Sashimi Selection", description: "Six or twelve pieces, chosen by the chef. Premium sashimi of the freshest seasonal linefish and seafood, with Alaskan king crab, scallops, Japanese uni and wild-caught salmon caviar." },
  { group: "Omakase", name: "Nigiri Selection", description: "Five or ten pieces, chosen by the chef, from the same premium selection." },
  { group: "Omakase", name: "Wagyu Nigiri", description: "Four pieces of aburi wagyu nigiri with Japanese uni, salmon caviar and sesame sweet soy." },
  { group: "Chef’s sashimi", name: "Aburi Salmon", description: "Flame-seared salmon belly finished with sesame oil, ginger, garlic, soy sauce, chives and toasted sesame seeds." },
  { group: "Chef’s sashimi", name: "Seared Tuna Tataki", description: "Lightly seared tuna seasoned with cracked black pepper and sea salt, with sweet miso, crispy garlic, chilli oil, spring onion and ponzu." },
  { group: "Chef’s sashimi", name: "Linefish New Style", description: "Sliced seasonal linefish dressed with tobiko wasabi caviar, spring onion, Japanese seven-spice and ponzu." },
  { group: "Chef’s sashimi", name: "Salmon Tartare", description: "Hand-cut salmon with red onion, spring onion, avocado, lime zest, olive oil, sea salt, black pepper, microgreens and wild-caught salmon caviar." },
  { group: "Chef’s sashimi", name: "Tuna Tartare", description: "Tuna mixed with red onion, spring onion, kimchi sauce, sriracha, sesame oil and caviar." },
  { group: "Sashimi", name: "Tuna", description: sashimi },
  { group: "Sashimi", name: "Salmon", description: sashimi },
  { group: "Sashimi", name: "Linefish", description: sashimi },
  { group: "Sashimi", name: "Seared Abalone", description: sashimi },
  { group: "Sashimi", name: "Live Lobster", description: sashimi },
  { group: "Sashimi", name: "Scallop", description: sashimi },
  { group: "Sashimi", name: "Sea Urchin (Uni)", description: sashimi },
  { group: "Something different", name: "Japanese Tsuke Tuna Donburi", description: "Marinated bluefin tuna with a spicy sesame soy dressing, avocado, sushi rice and spring onion." },
  { group: "Something different", name: "Tuna Noodle", description: "Tuna cut sashimi style into udon noodle ribbons, with Japanese barbecue sauce, sliced avocado, seven-spice and caviar." },
  { group: "Something different", name: "Salmon Noodle", description: "Norwegian salmon cut sashimi style into udon noodle ribbons, with a smoky passion fruit and miso glaze, sliced avocado, seven-spice and caviar." },
  { group: "Something different", name: "Narutomaki", description: "A selection of linefish and shellfish wrapped in thinly sliced cucumber, with Japanese mayonnaise and caviar." },
];

// Cellar groups shown in full, even where a line carries no tasting note.
const listedInFull = new Set([
  "Cocktails",
  "Non-alcoholic cocktails",
  "Wine by the glass",
  "The exclusive collection",
]);

export const menuChapters: MenuChapter[] = [
  {
    id: "seafood",
    label: "Seafood",
    intro: "Shellfish, linefish, and the raw bar.",
    items: seafood,
  },
  {
    id: "meat",
    label: "Meat",
    intro: "Beef, and game from the Karoo.",
    items: meat,
  },
  {
    id: "poultry",
    label: "Poultry",
    intro: "Free-range chicken, grilled in the house style.",
    items: poultry,
  },
  {
    id: "cellar",
    label: "The Cellar",
    intro: "Cocktails, wine by the glass, and Cape wines from méthode to the exclusive collection.",
    items: cellarItems.filter(
      (item) =>
        listedInFull.has(item.group) || item.description.trim().length > 80,
    ),
  },
  {
    id: "sushi",
    label: "Sushi",
    intro: "A new chapter. Rolls, nigiri and sashimi in the Japanese style.",
    items: sushi,
  },
];

export const menuPreviewCount = 4;

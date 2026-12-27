// Cardápio
window.products = [
  {
    "id": 1,
    "pt": "Espresso Maison",
    "en": "Maison Espresso",
    "cat": "hot",
    "price": 8.9,
    "desc": [
      "Espresso intenso da casa",
      "Rich house espresso"
    ],
    "ingredients": [
      "Café brasileiro",
      "Brazilian coffee"
    ],
    "featured": false
  },
  {
    "id": 2,
    "pt": "Espresso Duplo",
    "en": "Double Espresso",
    "cat": "hot",
    "price": 12.9,
    "desc": [
      "Dose dupla de espresso",
      "Double espresso shot"
    ],
    "ingredients": [
      "Café brasileiro",
      "Brazilian coffee"
    ],
    "featured": false
  },
  {
    "id": 3,
    "pt": "Cappuccino Clássico",
    "en": "Classic Cappuccino",
    "cat": "hot",
    "price": 16.9,
    "desc": [
      "Espresso, leite e espuma cremosa",
      "Espresso, milk and creamy foam"
    ],
    "ingredients": [
      "Café, leite",
      "Coffee, milk"
    ],
    "featured": true
  },
  {
    "id": 4,
    "pt": "Café Latte",
    "en": "Café Latte",
    "cat": "hot",
    "price": 17.9,
    "desc": [
      "Espresso com leite vaporizado",
      "Espresso with steamed milk"
    ],
    "ingredients": [
      "Café, leite",
      "Coffee, milk"
    ],
    "featured": false
  },
  {
    "id": 5,
    "pt": "Flat White",
    "en": "Flat White",
    "cat": "hot",
    "price": 18.9,
    "desc": [
      "Espresso duplo e microespuma",
      "Double espresso and microfoam"
    ],
    "ingredients": [
      "Café, leite",
      "Coffee, milk"
    ],
    "featured": false
  },
  {
    "id": 6,
    "pt": "Mocha Maison",
    "en": "Maison Mocha",
    "cat": "hot",
    "price": 21.9,
    "desc": [
      "Espresso, chocolate e leite",
      "Espresso, chocolate and milk"
    ],
    "ingredients": [
      "Café, chocolate, leite",
      "Coffee, chocolate, milk"
    ],
    "featured": true
  },
  {
    "id": 7,
    "pt": "Iced Americano",
    "en": "Iced Americano",
    "cat": "iced",
    "price": 16.9,
    "desc": [
      "Espresso, água e gelo",
      "Espresso, water and ice"
    ],
    "ingredients": [
      "Café, água, gelo",
      "Coffee, water, ice"
    ],
    "featured": false
  },
  {
    "id": 8,
    "pt": "Iced Latte",
    "en": "Iced Latte",
    "cat": "iced",
    "price": 19.9,
    "desc": [
      "Espresso gelado com leite",
      "Chilled espresso with milk"
    ],
    "ingredients": [
      "Café, leite, gelo",
      "Coffee, milk, ice"
    ],
    "featured": false
  },
  {
    "id": 9,
    "pt": "Iced Vanilla",
    "en": "Iced Vanilla",
    "cat": "iced",
    "price": 22.9,
    "desc": [
      "Latte gelado com baunilha",
      "Iced vanilla latte"
    ],
    "ingredients": [
      "Café, leite, baunilha, gelo",
      "Coffee, milk, vanilla, ice"
    ],
    "featured": true
  },
  {
    "id": 10,
    "pt": "Caramel Macchiato",
    "en": "Caramel Macchiato",
    "cat": "iced",
    "price": 24.9,
    "desc": [
      "Leite, espresso e caramelo",
      "Milk, espresso and caramel"
    ],
    "ingredients": [
      "Café, leite, caramelo",
      "Coffee, milk, caramel"
    ],
    "featured": false
  },
  {
    "id": 11,
    "pt": "Cold Brew",
    "en": "Cold Brew",
    "cat": "iced",
    "price": 21.9,
    "desc": [
      "Café extraído a frio",
      "Cold-extracted coffee"
    ],
    "ingredients": [
      "Café, água, gelo",
      "Coffee, water, ice"
    ],
    "featured": false
  },
  {
    "id": 12,
    "pt": "Espresso Tonic",
    "en": "Espresso Tonic",
    "cat": "iced",
    "price": 25.9,
    "desc": [
      "Espresso com água tônica e cítricos",
      "Espresso with tonic and citrus"
    ],
    "ingredients": [
      "Café, tônica, cítricos",
      "Coffee, tonic, citrus"
    ],
    "featured": false
  },
  {
    "id": 13,
    "pt": "Matcha Latte",
    "en": "Matcha Latte",
    "cat": "drinks",
    "price": 23.9,
    "desc": [
      "Chá verde matcha com leite",
      "Matcha green tea with milk"
    ],
    "ingredients": [
      "Matcha, leite",
      "Matcha, milk"
    ],
    "featured": true
  },
  {
    "id": 14,
    "pt": "Chocolat Chaud",
    "en": "Hot Chocolate",
    "cat": "drinks",
    "price": 21.9,
    "desc": [
      "Chocolate quente cremoso",
      "Creamy hot chocolate"
    ],
    "ingredients": [
      "Chocolate, leite, creme",
      "Chocolate, milk, cream"
    ],
    "featured": false
  },
  {
    "id": 15,
    "pt": "Pink Lemonade",
    "en": "Pink Lemonade",
    "cat": "drinks",
    "price": 18.9,
    "desc": [
      "Limão e morango",
      "Lemon and strawberry"
    ],
    "ingredients": [
      "Limão, morango, água",
      "Lemon, strawberry, water"
    ],
    "featured": false
  },
  {
    "id": 16,
    "pt": "Thé Glacé",
    "en": "Peach Iced Tea",
    "cat": "drinks",
    "price": 16.9,
    "desc": [
      "Chá gelado de pêssego",
      "Peach iced tea"
    ],
    "ingredients": [
      "Chá, pêssego, gelo",
      "Tea, peach, ice"
    ],
    "featured": false
  },
  {
    "id": 17,
    "pt": "Éclair au Chocolat",
    "en": "Chocolate Éclair",
    "cat": "pastry",
    "price": 19.9,
    "desc": [
      "Massa choux com creme de chocolate",
      "Choux pastry with chocolate cream"
    ],
    "ingredients": [
      "Farinha, ovos, manteiga, leite, chocolate",
      "Flour, eggs, butter, milk, chocolate"
    ],
    "featured": false
  },
  {
    "id": 18,
    "pt": "Macarons Maison",
    "en": "Maison Macarons",
    "cat": "pastry",
    "price": 24.9,
    "desc": [
      "Trio de macarons artesanais",
      "Three handcrafted macarons"
    ],
    "ingredients": [
      "Amêndoas, claras, açúcar, recheio",
      "Almonds, egg whites, sugar, filling"
    ],
    "featured": true
  },
  {
    "id": 19,
    "pt": "Tarte aux Fraises",
    "en": "Strawberry Tart",
    "cat": "pastry",
    "price": 27.9,
    "desc": [
      "Torta francesa de morango",
      "French strawberry tart"
    ],
    "ingredients": [
      "Farinha, manteiga, creme, morangos",
      "Flour, butter, cream, strawberries"
    ],
    "featured": true
  },
  {
    "id": 20,
    "pt": "Cheesecake Basque",
    "en": "Basque Cheesecake",
    "cat": "pastry",
    "price": 29.9,
    "desc": [
      "Cheesecake cremoso",
      "Creamy cheesecake"
    ],
    "ingredients": [
      "Cream cheese, ovos, creme, açúcar",
      "Cream cheese, eggs, cream, sugar"
    ],
    "featured": false
  },
  {
    "id": 21,
    "pt": "Brownie Intense",
    "en": "Intense Brownie",
    "cat": "pastry",
    "price": 16.9,
    "desc": [
      "Brownie de chocolate",
      "Chocolate brownie"
    ],
    "ingredients": [
      "Chocolate, farinha, manteiga, ovos, açúcar",
      "Chocolate, flour, butter, eggs, sugar"
    ],
    "featured": false
  },
  {
    "id": 22,
    "pt": "Cookie Maison",
    "en": "Maison Cookie",
    "cat": "pastry",
    "price": 12.9,
    "desc": [
      "Cookie com gotas de chocolate",
      "Chocolate chip cookie"
    ],
    "ingredients": [
      "Farinha, chocolate, manteiga, ovos",
      "Flour, chocolate, butter, eggs"
    ],
    "featured": false
  },
  {
    "id": 23,
    "pt": "Croissant au Beurre",
    "en": "Butter Croissant",
    "cat": "savory",
    "price": 14.9,
    "desc": [
      "Croissant tradicional amanteigado",
      "Classic butter croissant"
    ],
    "ingredients": [
      "Farinha, manteiga, leite, fermento",
      "Flour, butter, milk, yeast"
    ],
    "featured": true
  },
  {
    "id": 24,
    "pt": "Pain au Chocolat",
    "en": "Pain au Chocolat",
    "cat": "savory",
    "price": 18.9,
    "desc": [
      "Massa folhada com chocolate",
      "Laminated pastry with chocolate"
    ],
    "ingredients": [
      "Farinha, manteiga, chocolate",
      "Flour, butter, chocolate"
    ],
    "featured": false
  },
  {
    "id": 25,
    "pt": "Croissant Parisien",
    "en": "Parisian Croissant",
    "cat": "savory",
    "price": 26.9,
    "desc": [
      "Croissant com presunto e queijo",
      "Ham and cheese croissant"
    ],
    "ingredients": [
      "Croissant, presunto, queijo",
      "Croissant, ham, cheese"
    ],
    "featured": false
  },
  {
    "id": 26,
    "pt": "Quiche Maison",
    "en": "Maison Quiche",
    "cat": "savory",
    "price": 28.9,
    "desc": [
      "Quiche de espinafre e queijo",
      "Spinach and cheese quiche"
    ],
    "ingredients": [
      "Farinha, ovos, espinafre, queijo, creme",
      "Flour, eggs, spinach, cheese, cream"
    ],
    "featured": false
  },
  {
    "id": 27,
    "pt": "Avocado Toast",
    "en": "Avocado Toast",
    "cat": "brunch",
    "price": 34.9,
    "desc": [
      "Pão artesanal, avocado e ovo",
      "Artisan bread, avocado and egg"
    ],
    "ingredients": [
      "Pão, avocado, ovo",
      "Bread, avocado, egg"
    ],
    "featured": false
  },
  {
    "id": 28,
    "pt": "French Toast",
    "en": "French Toast",
    "cat": "brunch",
    "price": 32.9,
    "desc": [
      "Brioche, frutas vermelhas e mel",
      "Brioche, berries and honey"
    ],
    "ingredients": [
      "Brioche, leite, ovo, frutas, mel",
      "Brioche, milk, egg, berries, honey"
    ],
    "featured": true
  },
  {
    "id": 29,
    "pt": "Omelette Maison",
    "en": "Maison Omelette",
    "cat": "brunch",
    "price": 29.9,
    "desc": [
      "Omelete francesa com pão artesanal",
      "French omelette with artisan bread"
    ],
    "ingredients": [
      "Ovos, manteiga, ervas, pão",
      "Eggs, butter, herbs, bread"
    ],
    "featured": false
  },
  {
    "id": 30,
    "pt": "Petit Déjeuner",
    "en": "Petit Déjeuner",
    "cat": "brunch",
    "price": 48.9,
    "desc": [
      "Croissant, frutas, café e suco",
      "Croissant, fruit, coffee and juice"
    ],
    "ingredients": [
      "Croissant, frutas, café, suco",
      "Croissant, fruit, coffee, juice"
    ],
    "featured": true
  }
];
window.categories = [{"id": "hot", "pt": "Cafés quentes", "en": "Hot coffee"}, {"id": "iced", "pt": "Cafés gelados", "en": "Iced coffee"}, {"id": "drinks", "pt": "Outras bebidas", "en": "Other drinks"}, {"id": "pastry", "pt": "Pâtisserie", "en": "Pâtisserie"}, {"id": "savory", "pt": "Croissants & salgados", "en": "Croissants & savory"}, {"id": "brunch", "pt": "Brunch", "en": "Brunch"}];

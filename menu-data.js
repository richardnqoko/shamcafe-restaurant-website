// Menu Data - Mockup data for all menu items
const menuData = {
  appetizers: [
    {
      id: 1,
      name: "Caesar Salad",
      description: "Fresh romaine lettuce with parmesan cheese, croutons, and our signature Caesar dressing",
      price: 12.99,
      image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&q=80",
      category: "appetizers"
    },
    {
      id: 2,
      name: "Bruschetta",
      description: "Toasted bread topped with fresh tomatoes, basil, garlic, and mozzarella",
      price: 10.99,
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800&q=80",
      category: "appetizers"
    },
    {
      id: 3,
      name: "Spring Rolls",
      description: "Crispy vegetable spring rolls served with sweet chili sauce",
      price: 9.99,
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80",
      category: "appetizers"
    },
    {
      id: 4,
      name: "Chicken Wings",
      description: "Spicy buffalo wings with blue cheese dip and celery sticks",
      price: 13.99,
      image: "https://images.unsplash.com/photo-1527477396000-e27137b33c53?w=800&q=80",
      category: "appetizers"
    },
    {
      id: 5,
      name: "Soup of the Day",
      description: "Chef's daily selection of homemade soup served with fresh bread",
      price: 8.99,
      image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80",
      category: "appetizers"
    }
  ],
  mains: [
    {
      id: 6,
      name: "Grilled Salmon",
      description: "Fresh Atlantic salmon grilled to perfection, served with roasted vegetables and lemon butter sauce",
      price: 24.99,
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80",
      category: "mains"
    },
    {
      id: 7,
      name: "Ribeye Steak",
      description: "12oz premium ribeye steak, cooked to your preference, with mashed potatoes and seasonal vegetables",
      price: 32.99,
      image: "https://images.unsplash.com/photo-1546838589-201b0c7c40f5?w=800&q=80",
      category: "mains"
    },
    {
      id: 8,
      name: "Chicken Parmesan",
      description: "Breaded chicken breast topped with marinara sauce and mozzarella, served with pasta",
      price: 18.99,
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=800&q=80",
      category: "mains"
    },
    {
      id: 9,
      name: "Beef Burger",
      description: "Angus beef patty with lettuce, tomato, onion, pickles, and special sauce on a brioche bun",
      price: 16.99,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
      category: "mains"
    },
    {
      id: 10,
      name: "Vegetarian Pasta",
      description: "Fresh pasta with seasonal vegetables, basil pesto, and parmesan cheese",
      price: 15.99,
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80",
      category: "mains"
    },
    {
      id: 11,
      name: "Fish & Chips",
      description: "Beer-battered cod with crispy fries, mushy peas, and tartar sauce",
      price: 17.99,
      image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
      category: "mains"
    },
    {
      id: 12,
      name: "Lamb Shank",
      description: "Slow-cooked lamb shank in red wine sauce, served with mashed potatoes and green beans",
      price: 26.99,
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=800&q=80",
      category: "mains"
    },
    {
      id: 13,
      name: "Chicken Curry",
      description: "Tender chicken in aromatic curry sauce with basmati rice and naan bread",
      price: 19.99,
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80",
      category: "mains"
    }
  ],
  desserts: [
    {
      id: 14,
      name: "Chocolate Lava Cake",
      description: "Warm chocolate cake with a molten center, served with vanilla ice cream",
      price: 9.99,
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80",
      category: "desserts"
    },
    {
      id: 15,
      name: "Cheesecake",
      description: "New York style cheesecake with berry compote",
      price: 8.99,
      image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=800&q=80",
      category: "desserts"
    },
    {
      id: 16,
      name: "Tiramisu",
      description: "Classic Italian dessert with coffee-soaked ladyfingers and mascarpone",
      price: 9.99,
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80",
      category: "desserts"
    },
    {
      id: 17,
      name: "Ice Cream Sundae",
      description: "Three scoops of premium ice cream with chocolate sauce, whipped cream, and cherry",
      price: 7.99,
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=80",
      category: "desserts"
    },
    {
      id: 18,
      name: "Apple Pie",
      description: "Homemade apple pie with cinnamon, served warm with vanilla ice cream",
      price: 8.99,
      image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&q=80",
      category: "desserts"
    }
  ],
  beverages: [
    {
      id: 19,
      name: "Fresh Orange Juice",
      description: "Freshly squeezed orange juice",
      price: 4.99,
      image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800&q=80",
      category: "beverages"
    },
    {
      id: 20,
      name: "Cappuccino",
      description: "Espresso with steamed milk and foam",
      price: 4.49,
      image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=80",
      category: "beverages"
    },
    {
      id: 21,
      name: "Iced Tea",
      description: "Refreshing iced tea with lemon",
      price: 3.99,
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80",
      category: "beverages"
    },
    {
      id: 22,
      name: "Smoothie",
      description: "Mixed berry smoothie with yogurt",
      price: 5.99,
      image: "https://images.unsplash.com/photo-1505252585461-04db23619621?w=800&q=80",
      category: "beverages"
    },
    {
      id: 23,
      name: "Wine Selection",
      description: "House red or white wine (glass)",
      price: 7.99,
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80",
      category: "beverages"
    },
    {
      id: 24,
      name: "Craft Beer",
      description: "Selection of local craft beers",
      price: 6.99,
      image: "https://images.unsplash.com/photo-1535958637004-869cfa978fe4?w=800&q=80",
      category: "beverages"
    }
  ]
};

// Get all menu items
function getAllMenuItems() {
  return [
    ...menuData.appetizers,
    ...menuData.mains,
    ...menuData.desserts,
    ...menuData.beverages
  ];
}

// Get items by category
function getItemsByCategory(category) {
  return menuData[category] || [];
}

// Get item by ID
function getItemById(id) {
  const allItems = getAllMenuItems();
  return allItems.find(item => item.id === parseInt(id));
}

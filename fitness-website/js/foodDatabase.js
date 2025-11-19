// Food Database with Nutritional Information
// Values per serving

const foodDatabase = [
    // Breakfast
    { id: 1, name: "Oatmeal (1 cup)", calories: 158, carbs: 27, proteins: 6, fats: 3 },
    { id: 2, name: "Scrambled Eggs (2 eggs)", calories: 182, carbs: 2, proteins: 12, fats: 14 },
    { id: 3, name: "Whole Wheat Toast", calories: 69, carbs: 12, proteins: 4, fats: 1 },
    { id: 4, name: "Greek Yogurt (1 cup)", calories: 100, carbs: 6, proteins: 17, fats: 1 },
    { id: 5, name: "Banana", calories: 105, carbs: 27, proteins: 1, fats: 0 },
    { id: 6, name: "Apple", calories: 95, carbs: 25, proteins: 0, fats: 0 },
    { id: 7, name: "Orange", calories: 62, carbs: 15, proteins: 1, fats: 0 },
    { id: 8, name: "Blueberries (1 cup)", calories: 84, carbs: 21, proteins: 1, fats: 0 },
    { id: 9, name: "Granola (1/2 cup)", calories: 200, carbs: 30, proteins: 5, fats: 8 },
    { id: 10, name: "Pancakes (2 medium)", calories: 312, carbs: 44, proteins: 8, fats: 12 },

    // Proteins
    { id: 11, name: "Grilled Chicken Breast (100g)", calories: 165, carbs: 0, proteins: 31, fats: 4 },
    { id: 12, name: "Salmon Fillet (100g)", calories: 208, carbs: 0, proteins: 20, fats: 13 },
    { id: 13, name: "Ground Beef (100g)", calories: 250, carbs: 0, proteins: 26, fats: 15 },
    { id: 14, name: "Tuna (canned, 100g)", calories: 116, carbs: 0, proteins: 26, fats: 1 },
    { id: 15, name: "Turkey Breast (100g)", calories: 135, carbs: 0, proteins: 30, fats: 1 },
    { id: 16, name: "Tofu (100g)", calories: 76, carbs: 2, proteins: 8, fats: 5 },
    { id: 17, name: "Black Beans (1 cup)", calories: 227, carbs: 41, proteins: 15, fats: 1 },
    { id: 18, name: "Lentils (1 cup)", calories: 230, carbs: 40, proteins: 18, fats: 1 },
    { id: 19, name: "Shrimp (100g)", calories: 99, carbs: 0, proteins: 24, fats: 0 },
    { id: 20, name: "Pork Chop (100g)", calories: 231, carbs: 0, proteins: 25, fats: 14 },

    // Carbs/Grains
    { id: 21, name: "White Rice (1 cup)", calories: 206, carbs: 45, proteins: 4, fats: 0 },
    { id: 22, name: "Brown Rice (1 cup)", calories: 216, carbs: 45, proteins: 5, fats: 2 },
    { id: 23, name: "Pasta (1 cup)", calories: 220, carbs: 43, proteins: 8, fats: 1 },
    { id: 24, name: "Quinoa (1 cup)", calories: 222, carbs: 39, proteins: 8, fats: 4 },
    { id: 25, name: "Sweet Potato (medium)", calories: 103, carbs: 24, proteins: 2, fats: 0 },
    { id: 26, name: "Baked Potato (medium)", calories: 161, carbs: 37, proteins: 4, fats: 0 },
    { id: 27, name: "Bread (1 slice)", calories: 79, carbs: 15, proteins: 3, fats: 1 },
    { id: 28, name: "Bagel", calories: 245, carbs: 48, proteins: 10, fats: 1 },
    { id: 29, name: "Corn (1 cup)", calories: 177, carbs: 41, proteins: 5, fats: 2 },
    { id: 30, name: "Couscous (1 cup)", calories: 176, carbs: 36, proteins: 6, fats: 0 },

    // Vegetables
    { id: 31, name: "Broccoli (1 cup)", calories: 55, carbs: 11, proteins: 4, fats: 1 },
    { id: 32, name: "Spinach (1 cup)", calories: 7, carbs: 1, proteins: 1, fats: 0 },
    { id: 33, name: "Carrots (1 cup)", calories: 52, carbs: 12, proteins: 1, fats: 0 },
    { id: 34, name: "Bell Pepper", calories: 24, carbs: 6, proteins: 1, fats: 0 },
    { id: 35, name: "Tomato (medium)", calories: 22, carbs: 5, proteins: 1, fats: 0 },
    { id: 36, name: "Cucumber (1 cup)", calories: 16, carbs: 4, proteins: 1, fats: 0 },
    { id: 37, name: "Lettuce (1 cup)", calories: 5, carbs: 1, proteins: 0, fats: 0 },
    { id: 38, name: "Zucchini (1 cup)", calories: 19, carbs: 4, proteins: 1, fats: 0 },
    { id: 39, name: "Mushrooms (1 cup)", calories: 15, carbs: 2, proteins: 2, fats: 0 },
    { id: 40, name: "Asparagus (1 cup)", calories: 27, carbs: 5, proteins: 3, fats: 0 },

    // Dairy
    { id: 41, name: "Milk (1 cup)", calories: 149, carbs: 12, proteins: 8, fats: 8 },
    { id: 42, name: "Skim Milk (1 cup)", calories: 83, carbs: 12, proteins: 8, fats: 0 },
    { id: 43, name: "Cheddar Cheese (1 oz)", calories: 113, carbs: 0, proteins: 7, fats: 9 },
    { id: 44, name: "Cottage Cheese (1 cup)", calories: 206, carbs: 8, proteins: 28, fats: 9 },
    { id: 45, name: "Mozzarella (1 oz)", calories: 85, carbs: 1, proteins: 6, fats: 6 },
    { id: 46, name: "Butter (1 tbsp)", calories: 102, carbs: 0, proteins: 0, fats: 12 },
    { id: 47, name: "Cream Cheese (1 oz)", calories: 99, carbs: 1, proteins: 2, fats: 10 },

    // Nuts & Seeds
    { id: 48, name: "Almonds (1 oz)", calories: 164, carbs: 6, proteins: 6, fats: 14 },
    { id: 49, name: "Peanuts (1 oz)", calories: 161, carbs: 5, proteins: 7, fats: 14 },
    { id: 50, name: "Walnuts (1 oz)", calories: 185, carbs: 4, proteins: 4, fats: 18 },
    { id: 51, name: "Cashews (1 oz)", calories: 157, carbs: 9, proteins: 5, fats: 12 },
    { id: 52, name: "Peanut Butter (2 tbsp)", calories: 188, carbs: 6, proteins: 8, fats: 16 },
    { id: 53, name: "Chia Seeds (1 oz)", calories: 137, carbs: 12, proteins: 4, fats: 9 },
    { id: 54, name: "Sunflower Seeds (1 oz)", calories: 165, carbs: 7, proteins: 5, fats: 14 },

    // Snacks & Others
    { id: 55, name: "Protein Bar", calories: 200, carbs: 22, proteins: 20, fats: 6 },
    { id: 56, name: "Energy Bar", calories: 230, carbs: 45, proteins: 4, fats: 5 },
    { id: 57, name: "Dark Chocolate (1 oz)", calories: 155, carbs: 13, proteins: 2, fats: 9 },
    { id: 58, name: "Popcorn (3 cups)", calories: 93, carbs: 19, proteins: 3, fats: 1 },
    { id: 59, name: "Hummus (2 tbsp)", calories: 70, carbs: 6, proteins: 2, fats: 5 },
    { id: 60, name: "Avocado (half)", calories: 161, carbs: 9, proteins: 2, fats: 15 },

    // Beverages
    { id: 61, name: "Orange Juice (1 cup)", calories: 112, carbs: 26, proteins: 2, fats: 0 },
    { id: 62, name: "Coffee (black)", calories: 2, carbs: 0, proteins: 0, fats: 0 },
    { id: 63, name: "Green Tea", calories: 0, carbs: 0, proteins: 0, fats: 0 },
    { id: 64, name: "Protein Shake", calories: 150, carbs: 5, proteins: 25, fats: 3 },
    { id: 65, name: "Smoothie (mixed fruit)", calories: 180, carbs: 40, proteins: 3, fats: 1 },

    // Meals
    { id: 66, name: "Caesar Salad", calories: 184, carbs: 8, proteins: 6, fats: 14 },
    { id: 67, name: "Chicken Sandwich", calories: 450, carbs: 40, proteins: 30, fats: 18 },
    { id: 68, name: "Veggie Burger", calories: 390, carbs: 35, proteins: 21, fats: 16 },
    { id: 69, name: "Grilled Cheese Sandwich", calories: 440, carbs: 36, proteins: 16, fats: 26 },
    { id: 70, name: "Chicken Stir Fry", calories: 320, carbs: 20, proteins: 28, fats: 14 },
    { id: 71, name: "Beef Tacos (2)", calories: 420, carbs: 32, proteins: 22, fats: 24 },
    { id: 72, name: "Sushi Roll (6 pieces)", calories: 350, carbs: 50, proteins: 12, fats: 8 },
    { id: 73, name: "Pizza Slice (cheese)", calories: 285, carbs: 36, proteins: 12, fats: 10 },
    { id: 74, name: "Burrito Bowl", calories: 560, carbs: 60, proteins: 30, fats: 20 },
    { id: 75, name: "Pasta with Marinara", calories: 380, carbs: 68, proteins: 12, fats: 6 }
];

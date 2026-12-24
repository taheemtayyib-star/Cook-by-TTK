
const recipes = [
  {
    name: "Nigerian Jollof Rice",
    ingredients: ["rice", "tomatoes", "pepper", "onion", "oil"],
    description: "A classic Nigerian favourite.",
    steps: "Blend tomatoes and pepper. Fry with onions and oil. Add seasoning, rice and water. Cook until tender."
  },
  {
    name: "Egg Fried Rice",
    ingredients: ["rice", "eggs", "carrots", "onion", "oil"],
    description: "Quick and delicious fried rice.",
    steps: "Cook the rice. Scramble the eggs. Fry vegetables and combine everything."
  },
  {
    name: "Tomato Egg Sauce",
    ingredients: ["eggs", "tomatoes", "onion", "pepper", "oil"],
    description: "A simple meal for any time.",
    steps: "Fry onions, tomatoes and pepper. Add beaten eggs and cook until ready."
  },
  {
    name: "Pancakes",
    ingredients: ["flour", "eggs", "milk", "sugar"],
    description: "Soft homemade pancakes.",
    steps: "Mix flour, eggs, milk and sugar. Pour into a pan and cook both sides."
  },
  {
    name: "Boiled Rice and Stew",
    ingredients: ["rice", "tomatoes", "pepper", "onion", "oil"],
    description: "A comforting everyday meal.",
    steps: "Boil rice until tender. Prepare tomato stew separately and serve together."
  }
];

function displayRecipes(found) {
  const results = document.getElementById("results");

  if (found.length === 0) {
    results.innerHTML = "<p>No matching recipes found. Try different ingredients.</p>";
    return;
  }

  results.innerHTML = found.map((recipe, index) => `
    <div style="padding:15px; margin-bottom:15px; border-bottom:1px solid #ddd;">
      <h3>${recipe.name}</h3>
      <p>${recipe.description}</p>
      <p><strong>Ingredients:</strong> ${recipe.ingredients.join(", ")}</p>
      <button onclick="showRecipe(${index})">View Recipe</button>
    </div>
  `).join("");

  window.currentRecipes = found;
}

function findRecipes() {
  const input = document.getElementById("ingredients").value
    .toLowerCase()
    .split(",")
    .map(item => item.trim())
    .filter(Boolean);

  if (!input.length) {
    alert("Please enter some ingredients first.");
    return;
  }

  const found = recipes.filter(recipe =>
    input.some(item =>
      recipe.ingredients.some(ingredient =>
        ingredient.includes(item) || item.includes(ingredient)
      )
    )
  );

  displayRecipes(found);
}

function searchMeal() {
  const input = document.getElementById("meal").value
    .trim().toLowerCase();

  if (!input) {
    alert("Please enter a meal name.");
    return;
  }

  const found = recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(input)
  );

  displayRecipes(found);
}

function showRecipe(index) {
  const recipe = window.currentRecipes[index];

  document.getElementById("results").innerHTML = `
    <h2>${recipe.name}</h2>
    <p><strong>Ingredients:</strong> ${recipe.ingredients.join(", ")}</p>
    <h3>Preparation</h3>
    <p>${recipe.steps}</p>
    <button onclick="displayRecipes(window.currentRecipes)">Back to Results</button>
  `;
}

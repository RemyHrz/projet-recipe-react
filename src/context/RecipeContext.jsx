import { createContext, useState } from "react";

// creation du contexte
export const RecipeContext = createContext(null)

// provider fournis les infos et actions

export function RecipeProvider({ children }) {

  const normalizeString = (str) => {
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
  };

  const includeString = (str, query) => {
    const nameLC = normalizeString(str)
    const queryLC = normalizeString(query)
    
    if (nameLC.includes(queryLC)) {
      return true
    }
  }

  const durationToString = (recipeDuration) => {
    const timeStart = Temporal.Instant.from(`2026-01-28 00:00:00.300000+00`)
    const time = Temporal.Instant.from(`2026-01-28 ${recipeDuration}:00.300000+00`)
    const duration = timeStart.until(time).round({ largestUnit: 'hour', smallestUnit: 'second' });

    if (duration.hours) {
      return `${duration.hours}h${duration.minutes}`
    }
    else {
      return `${duration.minutes} min`
    }

  }

  const [recipeList, setRecipeList] = useState([
    { "id": 1, "type": "plat", "title": "Egg donburi", "time": "01:15", "ingredients": "oeuf , riz", "desc": "Bol de riz avec légumes et oeuf", "img": "/assets/donburi.jpg", "instructions": "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magnam voluptatibus incidunt ullam provident, deleniti fuga delectus cum modi autem velit sapiente molestias distinctio aut accusantium hic minus quaerat facilis alias!" },
    { "id": 2, "type": "entree", "title": "Mini Brochettes Tomate Mozza", "time": "00:15", "ingredients": "tomate, mozza", "desc": "Mini brochette tomates mozarella avec pesto", "img": "/assets/mini-brochettes-tomate-mozzarella-pesto.webp", "instructions": "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magnam voluptatibus incidunt ullam provident, deleniti fuga delectus cum modi autem velit sapiente molestias distinctio aut accusantium hic minus quaerat facilis alias!" },
    { "id": 3, "type": "dessert", "title": "Dessert de Pâque", "time": "00:50", "ingredients": "oeuf , chocolat", "desc": "Mousse au chocolat blanc avec crumble et copeaux de chocolat noir", "img": "/assets/dessert-de-paques.jpg", "instructions": "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magnam voluptatibus incidunt ullam provident, deleniti fuga delectus cum modi autem velit sapiente molestias distinctio aut accusantium hic minus quaerat facilis alias!" },
    { "id": 4, "type": "plat", "title": "Ramen", "time": "01:15", "ingredients": "oeuf , riz", "desc": "Bol de riz avec légumes et oeuf", "img": "/assets/ramen.jpg", "instructions": "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magnam voluptatibus incidunt ullam provident, deleniti fuga delectus cum modi autem velit sapiente molestias distinctio aut accusantium hic minus quaerat facilis alias!" },
    { "id": 5, "type": "entree", "title": "Soupe potiron", "time": "00:15", "ingredients": "tomate, mozza", "desc": "soupe potiron", "img": "/assets/soupe.jpg", "instructions": "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magnam voluptatibus incidunt ullam provident, deleniti fuga delectus cum modi autem velit sapiente molestias distinctio aut accusantium hic minus quaerat facilis alias!" },
    { "id": 6, "type": "dessert", "title": "Moelleux au chocolat", "time": "00:50", "ingredients": "oeuf , chocolat", "desc": "moelleux chocolat", "img": "/assets/moelleux_chocolat.webp", "instructions": "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magnam voluptatibus incidunt ullam provident, deleniti fuga delectus cum modi autem velit sapiente molestias distinctio aut accusantium hic minus quaerat facilis alias!" }
  ])

  const [ingredientList, setIngredientList] = useState([
    { "id": 1, "name": "Banane", "category": "fruit", "quantity": 1, "icon": "/assets/food-icon-color/banana.svg" },
    { "id": 2, "name": "Courgette", "category": "legume", "quantity": 3, "icon": "/assets/food-icon-color/zucchini.svg" },
    { "id": 3, "name": "Côte de boeuf", "category": "viande", "quantity": 2, "icon": "/assets/food-icon-color/beef.svg" },
    { "id": 4, "name": "Huile d'olive", "category": "condiment", "quantity": 5, "icon": "/assets/food-icon-color/olive_oil.svg" },
    { "id": 5, "name": "Champignon", "category": "legume", "quantity": 0, "icon": "/assets/food-icon-color/mushroom.svg" },
    { "id": 6, "name": "Pomme", "category": "fruit", "quantity": 0, "icon": "/assets/food-icon-color/apple.svg" },
    { "id": 7, "name": "Carotte", "category": "legume", "quantity": 3, "icon": "/assets/food-icon-color/carrot.svg" },
    { "id": 8, "name": "Côte d'agneau", "category": "viande", "quantity": 2, "icon": "/assets/food-icon-color/lamb.svg" },
    { "id": 9, "name": "Sirop d'érable", "category": "condiment", "quantity": 6, "icon": "/assets/food-icon-color/maple_syrup.svg" },
    { "id": 10, "name": "Romarin", "category": "condiment", "quantity": 0, "icon": "/assets/food-icon-color/rosemary.svg" }
  ])

  const addRecipe = (recipe) => {
    const newRecipe = {
      "id": recipeList[recipeList.length - 1].id + 1,
      "title": recipe.title,
      "time": recipe.time,
      "ingredient": recipe.ingredients,
      "desc": recipe.desc,
      "instructions": recipe.instructions,
      "img": "/assets/donburi.jpg",
      "link": `/recipe${recipeList.length + 1}`
    }
    setRecipeList((prev) => [...prev, newRecipe])
  }

  const getRecipeByid = (id) => {
    const index = recipeList.findIndex((r) => r.id === id)
    return recipeList[index]
  }

  const searchRecipe = (query, recipeListToFilter = recipeList) => {
    const matchingRecipes = recipeListToFilter.filter((r) => includeString((r["title"]), query))
    return matchingRecipes
  }

  const filterRecipe = (type, recipeListToFilter = recipeList) => {
    const filteredRecipes = recipeListToFilter.filter((r) => r["type"] === type)
    return filteredRecipes
  }

  const FilterRecipeMulti = (filters) => {
    let filteredRecipes = recipeList
    for (const key in filters) {
      if (!filters[key]) {
        continue
      }
      if (key === "title") {
        filteredRecipes = searchRecipe(filters["title"], filteredRecipes)
      } else if (key === "type") {
        if (filters[key] === "tout") {
          return filteredRecipes
        }
        filteredRecipes = filterRecipe(filters["type"], filteredRecipes)
      }
    }
    return filteredRecipes
  }

  const updateRecipe = (id, newRecipe) => {
    setRecipeList((prev) =>
      prev.map((r) => r.id === id ? { ...r, "time": newRecipe["time"], "desc": newRecipe["desc"], "ingredients": newRecipe["ingredients"], "instructions": newRecipe["instructions"] } : r))
  }

  const deleteRecipe = (id) => {
    setRecipeList((prev) => prev.filter((r) => r.id !== id))
  }

  const addIngredient = (ingredient) => {
    const newIngredient = {
      "id": ingredientList[ingredientList.length - 1].id + 1,
      "name": ingredient.name,
      "category": ingredient.category,
      "quantity": ingredient.quantity,
      "icon": ingredient.icon,
    }
    setIngredientList((prev) => [...prev, newIngredient])
  }

  const filterIngredients = (category) => {
    const filteredIngredients = ingredientList.filter((i) => i["category"] === category)
    return filteredIngredients
  }

  const searchIngredients = (query) => {
    const matchingIngredients = ingredientList.filter((i) => includeString((i["name"]), query))
    return matchingIngredients
  }

  const checkStock = (quantity) => {
    const matchingQuantities = ingredientList.filter((i) => quantity === 0 ? i.quantity === 0 : i.quantity >= quantity)
    return matchingQuantities
  }

  const updateQuantity = (id, type) => {
    if (type === "up") {
      setIngredientList((prev) => prev.map((ing) => ing.id === id ? { ...ing, quantity: ing.quantity + 1 } : ing))
    }
    else {
      setIngredientList((prev) => prev.map((ing) => ing.id === id ? ing.quantity != 0 ? { ...ing, quantity: ing.quantity - 1 } : ing : ing))
    }
  }

  return (
    <RecipeContext.Provider value={{ durationToString, recipeList, addRecipe, getRecipeByid, searchRecipe, filterRecipe, FilterRecipeMulti, updateRecipe, deleteRecipe, ingredientList, searchIngredients, filterIngredients, checkStock, addIngredient, updateQuantity }}>
      {children}
    </RecipeContext.Provider>
  )
}
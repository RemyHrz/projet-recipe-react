import { createContext,useState } from "react";


// creation du contexte
export const RecipeContext = createContext(null)

// provider fournis les infos et actions

export function RecipeProvider({children}){

    const [recipeList, setRecipeList] = useState([
      { "id": 1 ,"type":"plat","title": "Egg donburi", "time": "01:15", "ingredients": "oeuf , riz", "desc": "Bol de riz avec légumes et oeuf", "img": "/assets/donburi.jpg","instructions":"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magnam voluptatibus incidunt ullam provident, deleniti fuga delectus cum modi autem velit sapiente molestias distinctio aut accusantium hic minus quaerat facilis alias!" },
      { "id": 2 ,"type":"entree","title": "Mini Brochettes Tomate Mozza", "time": "00:15", "ingredients": "tomate, mozza", "desc": "Mini brochette tomates mozarella avec pesto", "img": "assets/mini-brochettes-tomate-mozzarella-pesto.webp" },
      { "id": 3 ,"type":"dessert","title": "Dessert de Pâque", "time": "00:50", "ingredients": "oeuf , chocolat", "desc": "Mousse au chocolat blanc avec crumble et copeaux de chocolat noir", "img": "/assets/dessert-de-paques.jpg" }])
    
    const [ingredientList, setIngredientList] = useState([
      {"id":1,"name": "Banane","category":"fruit", "quantity": 1, "icon": "/assets/food-icon-color/banana.svg" },
    { "id":2,"name": "Courgette","category":"legume", "quantity": 3, "icon": "/assets/food-icon-color/zucchini.svg" },
    { "id":3,"name": "Côte de boeuf","category":"viande", "quantity": 2, "icon": "/assets/food-icon-color/beef.svg" },
    { "id":4,"name": "Huile d'olive","category":"condiment", "quantity": 5, "icon": "/assets/food-icon-color/olive_oil.svg" }])  
    
    const addRecipe = (recipe) => {
        const newRecipe={
          "id":recipeList[recipeList.length-1].id+1,
          "title":recipe.title,
          "time":recipe.time,
          "ingredient":recipe.ingredients,
          "desc":recipe.desc,
          "img":"/assets/donburi.jpg",
          "link": `/recipe${recipeList.length+1}`
        }
        setRecipeList((prev) => [...prev, newRecipe])
      }

      const getRecipes=() => {}
      const getRecipeByid=(id) => {
          const index = recipeList.findIndex((r) => r.id === id)
          return recipeList[index]
      }

      const filterRecipe = (type) => {
        const filteredRecipes = recipeList.filter((r) => r["type"] === type)
        return filteredRecipes
      }

    const updateRecipe=(id,newRecipe) => {
        setRecipeList((prev)=>
        prev.map((r) => r.id === id ? {...r,"time":newRecipe["time"],"desc":newRecipe["desc"],"ingredients":newRecipe["ingredients"]}: r))
    }

    const deleteRecipe=(id) => {
        setRecipeList((prev) => prev.filter((r) => r.id !== id))
          
    }
       
      const addIngredient = (ingredient) => {
        setIngredientList((prev) => [...prev, ingredient])
      }

      const filterIngredients = (category) => {
        const filteredIngredients = ingredientList.filter((i) => i["category"] === category)
        return filteredIngredients
      }
    
      const updateQuantity = (id,type) => {
        if (type==="up"){
        setIngredientList((prev) => prev.map((ing) => ing.id === id ? {...ing,"quantity":ing["quantity"]++}: ing))}
        else{
          setIngredientList((prev) => prev.map((ing) => ing.id === id ? ing["quantity"]!=0 ?{...ing,"quantity":ing["quantity"]--}: ing:ing))}
      }


      return(
        <RecipeContext.Provider value={{recipeList,addRecipe,getRecipeByid,filterRecipe,updateRecipe,ingredientList,filterIngredients,addIngredient,updateQuantity}}>
            {children}
        </RecipeContext.Provider>
      )
}
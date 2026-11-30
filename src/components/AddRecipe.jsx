import { useState } from "react"
import { useRecipeContext } from "../hooksCustom/useRecipeContext"
import { useNavigate } from "react-router-dom"

export default function AddRecipe() {
    const { addRecipe } = useRecipeContext()
    const [recipe, setRecipe] = useState({})
    const navigate = useNavigate()

    const sendRecipe = () => {
        const fieldlist = ["title", "time", "ingredients", "desc"]
        let isComplete = false
        for (const field of fieldlist) {
            if (!Boolean(recipe[field])) {
                isComplete = false
                break
            } else {
                isComplete = true
            }
        }
        if (isComplete) {
            addRecipe(recipe)
            navigate("/")
        }

    }

    return (<>

        <form className="recipeform">
            <div className="field">
                <label htmlFor="recipeTitle">Titre</label>
                <input required id="recipeTitle" onChange={(e) => setRecipe({ ...recipe, "title": e.target.value })} type="text" />
            </div>
            <div className="field">
                <label htmlFor="duration">Durée</label>
                <input required type="time" onChange={(e) => setRecipe({ ...recipe, "time": e.target.value })} min="00:15" max="06:00" name="duration" id="duration" />
            </div>
            {/* <div className="field">
            <label htmlFor="portions">Portions</label>
            <input id="portions" name="portions" min="1" max="10" onChange={(e) => setRecipe({...recipe,"portion": e.target.value })} required defaultValue={2} type="number" />
        </div> */}
            <div className="field">
                <label htmlFor="ingredients">Ingrédients</label>
                <input required id="ingredients" onChange={(e) => setRecipe({ ...recipe, "ingredients": e.target.value })} type="text" />
                {/* <select>
                <option></option>
            </select>
            <label htmlFor="qttIngredient1">Quantité</label>
            <input type="number" name="qttIngredient1" id="qttIngredient1" />
            <label htmlFor="qttTypeIngredient1"></label>
            <select name="qttTypeIngredient1" id="qttTypeIngredient1">
                <option value="g">g</option>
                <option value="cas">càs</option>
                <option value="cac">càc</option>
                <option value="l">l</option>
            </select> */}
            </div>
            <div className="field">
                <label htmlFor="desc">Description</label>
                <textarea name="desc" id="desc" onChange={(e) => setRecipe({ ...recipe, "desc": e.target.value })} ></textarea>
            </div>
            <div className="field">
                <label htmlFor="instructions">Instructions</label>
                <textarea name="instructions" id="instructions" onChange={(e) => setRecipe({ ...newRecipe, "instructions": e.target.value })} ></textarea>
            </div>
            <div className="buttons">
                <button type="button" onClick={() => sendRecipe()}>Ajouter</button>
                <button type="button" onClick={() => navigate("/")}>Annuler</button>
            </div>
        </form>

    </>)
}
import { useState } from "react"
import { useRecipeContext } from "../hooksCustom/useRecipeContext"
import { useNavigate } from "react-router-dom"

export default function AddIngredient() {
    const { addIngredient } = useRecipeContext()
    const [ingredient, setIngredient] = useState({ "category": 0 })
    const navigate = useNavigate()

    const sendIngredient = () => {
        const fieldlist = ["name", "quantity", "icon", "category"]
        let isComplete = false
        for (const field of fieldlist) {
            console.log(field, !Boolean(ingredient[field]))
            if (!Boolean(ingredient[field])) {
                isComplete = false
                break
            } else {
                isComplete = true
            }
        }
        if (isComplete) {
            console.log("coucou")
            addIngredient(ingredient)
            navigate("/")
        }
    }


    return (<>

        <form className="recipeform">
            <div className="field">
                <label htmlFor="ingredientName">Nom</label>
                <input required id="ingredientName" onChange={(e) => setIngredient({ ...ingredient, "name": e.target.value })} type="text" />
            </div>
            <div className="field">
                <label htmlFor="quantity">Quantité</label>
                <input required type="Number" onChange={(e) => setIngredient({ ...ingredient, "quantity": Number(e.target.value) })} min="0" name="quantity" id="quantity" />
            </div>
            <div className="field">
                <label htmlFor="ingredientCategory"></label>
                <select required name="ingredientCategory" id="ingredientCategory" onChange={(e) => setIngredient({ ...ingredient, "category": e.target.value })}>
                    <option value="0">...</option>
                    <option value="legume">Légume</option>
                    <option value="fruit">Fruit</option>
                    <option value="viande">Viande</option>
                    <option value="condiment">Condiment</option>
                </select>
            </div>
            <div className="field">
                <label htmlFor="ingredientIcon">Icone</label>
                <input required id="ingredientIcon" onChange={(e) => setIngredient({ ...ingredient, "icon": e.target.value })} type="text" />
            </div>
            <div className="buttons">
                <button type="button" onClick={() => sendIngredient()}>Ajouter</button>
                <button type="button" onClick={() => navigate("/Frigo")}>Annuler</button>
            </div>
        </form>

    </>)
}
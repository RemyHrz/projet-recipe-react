import { useNavigate, useParams } from "react-router-dom"
import { useRecipeContext } from "../hooksCustom/useRecipeContext"
import { useState } from "react"

export default function Recipe() {
    const { recipeId } = useParams()
    const { getRecipeByid, durationToString } = useRecipeContext()
    const [isEdited, setEditState] = useState(false)
    const currentRecipe = getRecipeByid(Number(recipeId))

    if (isEdited) {
        return (<>
            <EditRecipe setEditState={setEditState} currentRecipe={currentRecipe} />
        </>)
    }
    return (<>
        <div className="recipeDetails">
            <div className="title">
                <h1>{currentRecipe.title}</h1>
                <button className="editBtn" onClick={() => setEditState(true)}><img src="/assets/material-symbols--edit-document.svg"></img></button>
            </div>
            <div className="Description">
                <img src={currentRecipe.img} className="recipeImage"></img>
                <div className="recipeFields">
                    <h2>Temps de préparation {durationToString(currentRecipe.time)}</h2>
                    <h3> Ingrédients: {currentRecipe.ingredients}</h3>
                    <p>{currentRecipe.desc}</p>
                </div>
            </div>
            <h2>Instructions:</h2>
            <p>{currentRecipe.instructions}</p>
        </div>

    </>)
}

function EditRecipe({ setEditState, currentRecipe }) {
    const [newRecipe, setNewRecipe] = useState(currentRecipe)
    const { updateRecipe, deleteRecipe } = useRecipeContext()
    const navigate = useNavigate()
    const editRecipe = () => {
        console.log(JSON.stringify(newRecipe))
        updateRecipe(currentRecipe.id, newRecipe)
        setEditState(false)
    }
    const deleteRecipeChild = () => {
        deleteRecipe(currentRecipe.id)
        navigate("/")
    }

    return (<>
        <form className="recipeform" onSubmit={() => editRecipe()}>
            <p>{currentRecipe.title}</p>
            <div className="field">
                <label htmlFor="duration">Durée</label>
                <input required type="time" value={newRecipe.time} onChange={(e) => setNewRecipe({ ...newRecipe, "time": e.target.value })} min="00:15" max="06:00" name="duration" id="duration" />
            </div>
            <div className="field">
                <label htmlFor="ingredients">Ingrédients</label>
                <input required id="ingredients" value={newRecipe.ingredients} onChange={(e) => setNewRecipe({ ...newRecipe, "ingredients": e.target.value })} type="text" />
            </div>
            <div className="field">
                <label htmlFor="desc">Description</label>
                <textarea name="desc" id="desc" value={newRecipe.desc} onChange={(e) => setNewRecipe({ ...newRecipe, "desc": e.target.value })} ></textarea>
            </div>
            <div className="field">
                <label htmlFor="instructions">Instructions</label>
                <textarea name="instructions" id="instructions" value={newRecipe.instructions} onChange={(e) => setNewRecipe({ ...newRecipe, "instructions": e.target.value })} ></textarea>
            </div>
            <div className="buttons">
                <button >Modifier</button>
                <button type="button" onClick={() => setEditState(false)} >Annuler</button>
                <button type="button" onClick={() => deleteRecipeChild()} >Supprimer</button>
            </div>
        </form>


    </>)
}
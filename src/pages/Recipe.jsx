import { useParams } from "react-router-dom"
import { useRecipeContext } from "../hooksCustom/useRecipeContext"
import { useState } from "react"

export default function Recipe(){
    const {recipeId}= useParams()
    const {getRecipeByid}=useRecipeContext()
    const [isEdited,setEditState]=useState(false)
    const currentRecipe=getRecipeByid(Number(recipeId))
    console.log(recipeId)

    if (isEdited){
        return(<>
            <EditRecipe setEditState={setEditState} currentRecipe={currentRecipe}/>
            </>)
    }
    return(<>
    <div className="recipeDetails">
                <h1>{currentRecipe.title}</h1>
        <div className="Description">
            <div className="recipeFields">
                <h2>Temps de préparation {currentRecipe.time}</h2>
                <h3> Ingrédients: {currentRecipe.ingredients}</h3>
                <p>{currentRecipe.desc}</p>

            </div>
            <img src={currentRecipe.img} className="recipeImage"></img>
        </div>
        <p>{currentRecipe.instructions}</p>
    </div>
    {JSON.stringify(currentRecipe)}
    <button onClick={() => setEditState(true)}>Modifier La recette</button>
    
    </>)
}

function EditRecipe({setEditState,currentRecipe}){
    const [newRecipe, setNewRecipe] = useState(currentRecipe)
    const {updateRecipe}=useRecipeContext()
    const editRecipe = () =>{
        console.log(JSON.stringify(newRecipe))
        updateRecipe(currentRecipe.id,newRecipe)
        setEditState(false)
    }

    return(<>
    <form className="recipeform" onSubmit={() => editRecipe()}>
        <p>{currentRecipe.title}</p>
        <div className="field">
            <label htmlFor="duration">Durée</label>
            <input required type="time"  value={newRecipe.time} onChange={(e) => setNewRecipe({...newRecipe,"time": e.target.value })} min="00:15" max="06:00" name="duration" id="duration" />
        </div>
        <div className="field">
            <label htmlFor="ingredients">Ingrédients</label>
            <input required id="ingredients" value={newRecipe.ingredients} onChange={(e) => setNewRecipe({...newRecipe,"ingredients": e.target.value })} type="text" />
        </div>
        <div className="field">
            <label htmlFor="desc">Description</label>
            <textarea name="desc" id="desc" value={newRecipe.desc} onChange={(e) => setNewRecipe({...newRecipe,"desc": e.target.value })} ></textarea>
        </div>
        <button >Modifier</button>
        <button type="button" onClick={() => setEditState(false)} >Annuler</button>
    </form>
    
    
    </>)
}
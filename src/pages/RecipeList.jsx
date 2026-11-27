import { useRecipeContext } from "../hooksCustom/useRecipeContext";
import { useState } from "react"

export default function CookBook() {
    const { recipeList } = useRecipeContext()
    const [filteredRecipes, setFiltered] = useState([])
    const [selected, setSelected] = useState("tout")


    return (<>

        <FilterRecipe setFiltered={setFiltered} setSelected={setSelected} selected={selected} />
        {selected !== "tout" ? (
            <ul id="recipesList">
                {filteredRecipes.map((recipe, ind) => (<RecipeCard key={`recipe${ind}`} RecipeItem={recipe} />))}
            </ul>
        ) : (
            <ul id="recipesList">
                {recipeList.map((recipe, ind) => (<RecipeCard key={`recipe${ind}`} RecipeItem={recipe} />))}
            </ul>)
        }

    </>)
}

function RecipeCard({ RecipeItem }) {
    return (
        <>

            <li className="recipeCard">
                <div>
                    <h3>{RecipeItem.title}</h3>
                    <h4>{RecipeItem.time}</h4>
                    <h4>{RecipeItem.ingredients}</h4>
                    <p>{RecipeItem.desc}</p>
                </div>
                <a href={`/Cookbook/recipe/${RecipeItem.id}`}></a>
                <img src={RecipeItem.img} alt="" />
            </li>
        </>
    )
}

function FilterRecipe({ setFiltered, setSelected, selected }) {
    const { filterRecipe } = useRecipeContext()
    
    const filterList = (category) => {
        setSelected(category)
        setFiltered(filterRecipe(category))
    }


    return (<>
        <div id="filterdiv">
            <button></button>
            <div id="mainfilters">
                <div>
                    <label htmlFor="tags">Tags: </label>
                    <select multiple size={1} name="tags" id="tags">
                        <option value="chinois"> Chinois </option>
                        <option value="indien"> Indien </option>
                        <option value="sucré"> Sucré </option>
                        <option value="salé"> Salé </option>
                    </select>
                </div>
                <div>
                    <label htmlFor="type">Type: </label>
                    <select size={1} value={selected} name="type" id="type" onChange={(e) => filterList(e.target.value)}>
                        <option value="tout"> Tout </option>
                        <option value="entrée"> Entrée </option>
                        <option value="plat"> Plat </option>
                        <option value="dessert"> Dessert </option>
                    </select>
                </div>
                <div>
                    <label htmlFor="nb-pers">Nombre de convives: </label>
                    <input type="number" min={1} max={20} value={2} onChange={() => pass} name="nb-pers" id="nb-pers" />
                </div>
            </div>
            <div>
                <button>Filtrer avec liste d'ingrédient</button>
                <select multiple size={1} name="ingredient" id="ingredient">
                    <option value="choux"> Choux </option>
                    <option value="champignon"> Champignon </option>
                    <option value="bamboo"> Bamboo </option>
                    <option value="boeuf"> Boeuf </option>
                </select>
            </div>
        </div>
    </>)
}
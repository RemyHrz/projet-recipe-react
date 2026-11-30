import { Link } from "react-router-dom";
import { useRecipeContext } from "../hooksCustom/useRecipeContext";
import { useState } from "react"

export default function CookBook() {
    const { recipeList } = useRecipeContext()
    const [filteredRecipes, setFiltered] = useState([])
    const [filtered, setFilter] = useState(false)

    return (<>

        <FilterRecipe setFiltered={setFiltered} setFilter={setFilter} />
        {filtered ? (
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
    const { durationToString } = useRecipeContext()
    return (
        <>

            <li className="recipeCard">
                <div>
                    <h3>{RecipeItem.title}</h3>
                    <h4>{durationToString(RecipeItem.time)}</h4>
                    <h4>{RecipeItem.ingredients}</h4>
                </div>
                <Link to={`/Cookbook/recipe/${RecipeItem.id}`}></Link>
                <img src={RecipeItem.img} alt="" />
            </li>
        </>
    )
}

function FilterRecipe({ setFiltered, setFilter }) {
    const { FilterRecipeMulti } = useRecipeContext()
    const [filters, setFilters] = useState({ "title": "", "type": "tout" })

    const filterList = (type) => {
        let newFilters = filters
        if (type != "tout") {
            newFilters.type = type
            setFilters(newFilters)
            setFiltered(FilterRecipeMulti(newFilters))
            setFilter(true)
        } else {
            newFilters.type = ""
            setFilters(newFilters)
            setFiltered(FilterRecipeMulti(newFilters))
        }
    }

    const search = (query) => {
        const trimedQuery = query.trim()
        let newFilters = filters
        newFilters.title = query
        if (trimedQuery) {
            setFilters(newFilters)
            setFiltered(FilterRecipeMulti(newFilters))
            setFilter(true)
        } else {
            console.log("else")
            setFilters(newFilters)
            setFiltered(FilterRecipeMulti(newFilters))
        }
    }




    return (<>
        <div id="filterdiv">
            <div id="mainfilters">
                <div>
                    <div>
                        <label htmlFor="search-recipe">Search: </label>
                        <input type="text" name="search-recipe" value={filters.title} id="search-recipe" onChange={(e) => search(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="type">Type: </label>
                        <select size={1} value={filters.type} name="type" id="type" onChange={(e) => filterList(e.target.value)}>
                            <option value="tout"> Tout </option>
                            <option value="entree"> Entrée </option>
                            <option value="plat"> Plat </option>
                            <option value="dessert"> Dessert </option>
                        </select>
                    </div>
                    <div>
                        <button onClick={() => { setFilter(false); setFilters({ "title": "", "type": "tout" }) }}>Reset</button>
                    </div>
                </div>
            </div>
            {/* TODO 
                <div>
                    <label htmlFor="nb-pers">Nombre de convives: </label>
                    <input type="number" min={1} max={20} value={2} onChange={() => pass} name="nb-pers" id="nb-pers" />
                </div>
                <div>
                    <label htmlFor="tags">Tags: </label>
                    <select multiple size={1} name="tags" id="tags">
                        <option value="chinois"> Chinois </option>
                        <option value="indien"> Indien </option>
                        <option value="sucré"> Sucré </option>
                        <option value="salé"> Salé </option>
                    </select>
            <div>
                <button>Filtrer avec liste d'ingrédient</button>
                <select multiple size={1} name="ingredient" id="ingredient">
                    <option value="choux"> Choux </option>
                    <option value="champignon"> Champignon </option>
                    <option value="bamboo"> Bamboo </option>
                    <option value="boeuf"> Boeuf </option>
                </select>
            </div>
                </div> */}
        </div>
    </>)
}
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
    const [selected, setSelected] = useState("tout")
    const [filters, setFilters] = useState({})

    const filterList = (category) => {
        if (category === "tout") {
            setFilters({ ...filters, "category": "" })
        } else {
            setFilter(true)
            setSelected(category)
            setFilters({ ...filters, "category": category })
            setFiltered(FilterRecipeMulti(filters))
        }
    }

    const search = (query) => {
        console.log(query)
        if (query.trim()!=""){
        setFilter(true)
        setFilters({ ...filters, "title": query })
        setFiltered(FilterRecipeMulti(filters))
    }else{
        setFilters({ ...filters, "title": query })
        setFilter(false)
    }
    }


    return (<>
        <div id="filterdiv">
            <div id="mainfilters">
                <div>
                    <div>
                        <label htmlFor="search-recipe">Search: </label>
                        {/* <input type="text" name="search-recipe" id="search-recipe" onChange={(e) => search(e.target.value)} /> */}
                        <input type="text" name="search-recipe" id="search-recipe" onChange={(e) => search(e.target.value)} />
                    </div>
                    <label htmlFor="type">Type: </label>
                    {/* <select size={1} value={selected} name="type" id="type" onChange={(e) => filterList(e.target.value)}> */}
                    <select size={1} value={selected} name="type" id="type" onChange={(e) => filterList(e.target.value)}>
                        <option value="tout"> Tout </option>
                        <option value="entree"> Entrée </option>
                        <option value="plat"> Plat </option>
                        <option value="dessert"> Dessert </option>
                    </select>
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
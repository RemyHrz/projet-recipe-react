import { useState } from "react"
import { useRecipeContext } from "../hooksCustom/useRecipeContext"

export default function Fridge() {
    const { ingredientList } = useRecipeContext()
    const [filteredIngredients, setFiltered] = useState([])
    const [filtered, setFilter] = useState(false)

    return (<>
        <FilterIngr setFiltered={setFiltered} setFilter={setFilter} />
        {filtered ? (
            <ul id="fridgeList">
                {filteredIngredients.map((ing, ind) => (<IngredientCard key={`ing${ind}`} ingredientItem={ing} />))}
            </ul>
        ) : (
            <ul id="fridgeList">
                {ingredientList.map((ing, ind) => (ing.quantity !== 0 ? <IngredientCard key={`ing${ind}`} ingredientItem={ing} /> : <></>))}
            </ul>)
        }

    </>)
}

function IngredientCard({ ingredientItem }) {
    const { updateQuantity } = useRecipeContext()

    return (
        <>
            <li className="fridgeCard">
                <div className="fridgeCardLeft">
                    <img src={ingredientItem.icon} alt="" />
                    <h3>{ingredientItem.name}</h3>
                </div>
                <div className="fridgeCardRight">
                    <button className="btnLeft" onClick={() => updateQuantity(Number(ingredientItem.id), "down")}>
                        <img src="/assets/fluent--subtract-16-filled.svg" alt="" />
                    </button>
                    <div className="quantityDiv">
                        <h4>{ingredientItem.quantity}</h4>
                    </div>
                    <button className="btnRight">
                        <img src="/assets/fluent--add-16-filled.svg" onClick={() => updateQuantity(Number(ingredientItem.id), "up")} alt="" />
                    </button>
                </div>
            </li>
        </>
    )
}

function FilterIngr({ setFiltered, setFilter }) {

    const { filterIngredients, searchIngredients, checkStock } = useRecipeContext()
    const [selected, setSelected] = useState("tout")
    const [stock, setStock] = useState(1)

    const filterList = (category) => {
        if (category == "tout") {
            setFilter(false)
            setSelected(category)
        } else {
            setFilter(true)
            setSelected(category)
            setFiltered(filterIngredients(category))
        }
    }

    const search = (query) => {
        setSelected("tout")
        setFiltered(searchIngredients(query))
        setFilter(true)
        setStock(1)
    }

    const filterByStock = (quantity) => {
        setSelected("tout")
        setStock(quantity)
        setFiltered(checkStock(quantity))
        setFilter(true)
    }

    return (<>

        <div id="ingfilterdiv">
            <div id="ingfilters">
                <div>
                    <label htmlFor="search-ing">Search: </label>
                    <input type="text" name="search-ing" id="search-ing" onChange={(e) => search(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="foodtype">Type d'aliment: </label>
                    <select size={1} value={selected} name="foodtype" id="foodtype" onChange={(e) => filterList(e.target.value)}>
                        <option value="tout"> Tout </option>
                        <option value="legume"> Légume </option>
                        <option value="fruit"> Fruit </option>
                        <option value="condiment"> Condiment </option>
                        <option value="viande"> Viande </option>
                    </select>
                </div>
                <div>
                    <label htmlFor="ing-count">Stock: </label>
                    <input type="number" min="0" value={stock} name="ing-count" id="ing-count" onChange={(e) => filterByStock(Number(e.target.value))} />
                </div>
            </div>
        </div >
    </>)
}
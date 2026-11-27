import { useState } from "react"
import { useRecipeContext } from "../hooksCustom/useRecipeContext"

export default function Fridge() {
    const { ingredientList } = useRecipeContext()
    const [filteredIngredients, setFiltered] = useState([])
    const [selected,setSelected] = useState("tout")

    return (<>
        <FilterIngr setFiltered={setFiltered} setSelected={setSelected} selected={selected}/>
        {selected !=="tout"? (
            <ul id="fridgeList">
                {filteredIngredients.map((ing, ind) =>(<IngredientCard key={`ing${ind}`} ingredientItem={ing} />))}
            </ul>
            ) : (
            <ul id="fridgeList">
                {ingredientList.map((ing, ind) => (<IngredientCard key={`ing${ind}`} ingredientItem={ing} />))}
            </ul>)
        }

    </>)
}

function IngredientCard({ ingredientItem }) {
    const { updateQuantity } = useRecipeContext()

    // const [quantity, setQuantity] = useState(ingredientItem.quantity)

    // const updateQuantityCard = (id,type) => {
    //     if (type==="up"){
    //         updateQuantity(Number(id), "up")
    //         setQuantity((prev) => prev+1)}
    //         else{
    //             updateQuantity(Number(id), "down")
    //             setQuantity((prev) => prev-1)}
          
    // }

    return (
        <>
            <li className="fridgeCard">
                <div className="fridgeCardLeft">
                    <img src={ingredientItem.icon} alt="" />
                    <h3>{ingredientItem.name}</h3>
                </div>
                <div className="fridgeCardRight">
                    <button className="btnLeft" onClick={() => updateQuantity(Number(ingredientItem.id), "down")}>
                        <img src="src/assets/fluent--subtract-16-filled.svg" alt="" />
                    </button>
                    <h4>{ingredientItem.quantity}</h4>
                    <button className="btnRight">
                        <img src="src/assets/fluent--add-16-filled.svg" onClick={() => updateQuantity(Number(ingredientItem.id), "up")} alt="" />
                    </button>
                </div>
            </li>
        </>
    )
}

function FilterIngr({ setFiltered,setSelected,selected }) {
    const { filterIngredients } = useRecipeContext()
    
    const filterList = (category) => {
        setSelected(category)
        setFiltered(filterIngredients(category))
    }

    return (<>

        <div id="ingfilterdiv">
            <div id="ingfilters">
                <div>
                    <label htmlFor="filter-ing">Search: </label>
                    <input type="text" name="filter-ing" id="filter-ing" />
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
                    <input type="number" min="0" defaultValue="1" name="ing-count" id="ing-count" />
                </div>
            </div>
        </div >
    </>)
}
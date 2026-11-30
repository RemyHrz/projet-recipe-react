import { Link } from "react-router-dom"
import { useLocation } from "react-router-dom"

export default function Header() {
    let currentPage = useLocation().pathname.replace("/", "")

    if (currentPage === "") {
        currentPage = "Cookbook"
    } else if (currentPage.includes("Cookbook/")) {
        currentPage = "Recipe"

    }

    let links = {
        Cookbook: { left: "Frigo", leftpage: "Frigo", right: "Ajouter une recette", rightpage: "AddRecipe" },
        Frigo: { left: "Cookbook", leftpage: "", right: "Ajouter un ingrédient", rightpage: "AddIngredient" },
        AddRecipe: { left: "Cookbook", leftpage: "", right: "Frigo", rightpage: "Frigo" },
        AddIngredient: { left: "Cookbook", leftpage: "", right: "Frigo", rightpage: "Frigo" },
        Recipe: { left: "Cookbook", leftpage: "", right: "Frigo", rightpage: "Frigo" }
    }

    let navLinks = links[currentPage]
    if (!Boolean(navLinks)) {
        navLinks = links.Cookbook
    }

    return (
        <>
            <header>
                <nav id="navDesktop">
                    <Link to={navLinks.leftpage}>{navLinks.left}</Link>
                    <h1> Gestionnaire de recettes</h1>
                    <Link to={navLinks.rightpage}>{navLinks.right}</Link>
                </nav>
                <nav id="navMobile">
                    <h1> Gestionnaire de recettes</h1>
                    <div className="navLinks">
                    <Link to={navLinks.leftpage}>{navLinks.left}</Link>
                    <Link to={navLinks.rightpage}>{navLinks.right}</Link>
                    </div>
                </nav>
            </header>
        </>)
}
import { useContext } from "react";
import { RecipeContext } from "../context/RecipeContext";

export function useRecipeContext() {
    const context = useContext(RecipeContext)

    if (!context) {
        throw new Error("No context")
    }
    return context
}
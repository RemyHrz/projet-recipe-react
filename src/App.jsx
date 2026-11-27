import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Fridge from './pages/Fridge'
import CookBook from './pages/RecipeList'
import AddRecipe from './components/AddRecipe'
import AddIngredient from './components/AddIngredient'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Recipe from './pages/Recipe'
import { RecipeProvider } from './context/RecipeContext'

function App() {
  
  return (
    <>
      <RecipeProvider>
        <Router>

          <Header />
          <div id="maindiv">
            <Routes>
              <Route path="" element={<CookBook />} />
              <Route path="Cookbook/Recipe/:recipeId" element={<Recipe />} />
              <Route path="Frigo" element={<Fridge />} />
              <Route path="AddRecipe" element={<AddRecipe/>} />
              <Route path="AddIngredient" element={<AddIngredient />} />
            </Routes>
          </div>
        </Router>
      </RecipeProvider>
    </>
  )
}

export default App

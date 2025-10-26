
import { Route, Routes } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import AddMeal from "./pages/AddMeal"
import NotFound from "./pages/NotFound"
import "./App.css"
import MealsPage from "./pages/MealsPage"

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddMeal />} />
        <Route path="/meals" element={<MealsPage />}/>
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App

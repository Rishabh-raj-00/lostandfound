import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Items from "./pages/Items";
import NewItem from "./pages/NewItem";
import ItemDetails from "./pages/ItemDetails";
import NavBar from "./components/NavBar";
export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <NavBar />
        <div className="max-w-5xl mx-auto p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/items" element={<Items />} />
            <Route path="/items/new" element={<NewItem />} />
            <Route path="/items/:id" element={<ItemDetails />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/HomePage";
import ViewProductPage from "./pages/ViewProductPage";
import CreateProductPage from "./pages/CreateProductPage";
import EditProductPage from "./pages/EditProductPage";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/view/:productId" element={<ViewProductPage />} />
          <Route path="/product/create" element={<CreateProductPage />} />
          <Route path="/product/edit/:productId" element={<EditProductPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

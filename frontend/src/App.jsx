import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddProperty from "./pages/AddProperty";
import PropertyDetails from "./pages/PropertyDetails";
import MyProperties from "./pages/MyProperties";
import EditProperty from "./pages/EditProperty";
import Favorites from "./pages/Favorites";
import Profile from "./pages/Profile";
import ChangePassword from "./pages/ChangePassword";
import AdminDashboard from "./pages/AdminDashboard";
import Messages from "./pages/Messages";
import FAQ from "./pages/FAQ";
function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/add-property" element={<AddProperty />} />
                <Route path="/property/:id" element={<PropertyDetails />} />
                <Route path="/my-properties" element={<MyProperties />} />
                <Route path="/edit-property/:id" element={<EditProperty />} />
                <Route path="/favorites" element={<Favorites />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/change-password" element={<ChangePassword />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/messages" element={<Messages />} />
                <Route path="/faq" element={<FAQ />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
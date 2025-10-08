import MainLayout from "./layout/MainLayout";
import { Route, Routes } from "react-router"
import HomePageUser from "./pages/HomePageUser";
import ShoppingProgress from "./pages/shoppingProgress";
import UserProfile from "./pages/UserProfile";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePageUser />} />
        <Route path="shopping-progress" element={<ShoppingProgress />} />
        <Route path="user-profile" element={<UserProfile />} />
        <Route path="login" element={<Login />} />
        <Route path="dashboard" element={<Dashboard />}/>
      </Route>
    </Routes>
      
    </>
  );
}
export default App;

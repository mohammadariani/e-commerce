import MainLayout from './layout/MainLayout';
import { Route, Routes } from 'react-router';
import HomePageUser from './pages/HomePageUser';
import ShoppingProgress from './pages/shoppingProgress';
import UserProfile from './pages/UserProfile';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import Register from './pages/Register';
import UserShopPage from './pages/UserShopPage';
import { UserCard } from './pages/UserCart';
import FavoritePage from './pages/FavoritePage';
import AdminUsersTable from './pages/AdminUsersTable';
import UserOrders from './pages/Userorders';
import AdminProductCreate from './pages/AdminProductCreate';
import ProductsPage from './pages/ProductPage';

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={<MainLayout />}
        >
          <Route
            index
            element={<Login />}
          />
          <Route
            path="login"
            element={<Login />}
          />
          <Route
            path="register"
            element={<Register />}
          />
          <Route
            path="user/home"
            element={<HomePageUser />}
          />
          <Route
            path="products"
            element={<UserShopPage />}
          />
          <Route
            path="user/basket"
            element={<UserCard />}
          />
          <Route
            path="user/profile"
            element={<UserProfile />}
          />
          <Route
            path="user/orders"
            element={<UserOrders />}
          />
          <Route
            path="user/favorites"
            element={<FavoritePage />}
          />
          <Route
            path="shopping-progress"
            element={<ShoppingProgress />}
          />
          <Route
            path="admin/dashboard"
            element={<AdminDashboard />}
          />
          <Route
            path="admin/product-create"
            element={<AdminProductCreate />}
          />
          <Route
            path="admin/users"
            element={<AdminUsersTable />}
          />
        </Route>
      </Routes>
      <ProductsPage />
    </>
  );
}
export default App;

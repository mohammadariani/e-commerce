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
import AdminAllOrders from './pages/AdminAllOrders';
import UserCheckout from './pages/UserCheckout';
import ProductPage from './pages/ProductPage';
import AdminAllProducts from './pages/AdminAllProducts';
import UserSingleOrder from './pages/UserSingleOrder';

function App() {
  return (
    <>
      <Routes>
<<<<<<< HEAD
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
            path="products/:productId"
            element={<ProductPage />}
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
            path="/orders/:id"
            element={<UserSingleOrder />}
          />

          <Route
            path="user/favorites"
            element={<FavoritePage />}
          />
          <Route
            path="user/shopping-progress"
            element={<ShoppingProgress />}
          />
          <Route
            path="user/checkout"
            element={<UserCheckout />}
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
          <Route
            path="admin/orders"
            element={<AdminAllOrders />}
          />
          <Route
            path="admin/allproduct"
            element={<AdminAllProducts />}
          />
=======
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Login />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="user/home" element={<HomePageUser />} />
          <Route path="products" element={<UserShopPage />} />
          <Route path="products/:id" element={<ProductPage />} /> 
          <Route path="user/basket" element={<UserCard />} />
          <Route path="user/profile" element={<UserProfile />} />
          <Route path="user/orders" element={<UserOrders />} />
          <Route path="user/favorites" element={<FavoritePage />} />
          <Route path="user/shopping-progress" element={<ShoppingProgress />} />
          <Route path="user/checkout" element={<UserCheckout />} />
          <Route path="admin/dashboard" element={<AdminDashboard />} />
          <Route path="admin/product-create" element={<AdminProductCreate />} />
          <Route path="admin/users" element={<AdminUsersTable />} />
          <Route path="admin/orders" element={<AdminAllOrders />} />
          <Route path="admin/orders/:orderId" element={<AdminSingleOrder />} />
          <Route path="admin/allproduct" element={<AdminAllProducts/>}/>
>>>>>>> 0ee08dbeeb2c58c433c53bc5112da190fb180939
        </Route>
      </Routes>
    </>
  );
}
export default App;

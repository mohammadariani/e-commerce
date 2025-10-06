import { productData } from './components/productData';
import MainLayout from './layout/MainLayout';
import FavoritePage from './pages/FavoritePage';
import HomePageUser from './pages/HomePageUser';

function App() {
  return (
    <>
      <MainLayout>
        <HomePageUser />
        <FavoritePage productData={productData} />
      </MainLayout>
    </>
  );
}

export default App;

import MainLayout from "./layout/MainLayout";
// import ShoppingProgress from "./pages/shoppingProgress";
import UserShopPage from "./pages/UserShopPage";
function App() {
  return (
    <>
      <MainLayout>
        {/* <ShoppingProgress /> */}
        <UserShopPage/>
      </MainLayout>
    </>
  );
}

export default App;

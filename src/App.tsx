import { BrowserRouter } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Login from "./pages/Login";

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Login />
        
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;

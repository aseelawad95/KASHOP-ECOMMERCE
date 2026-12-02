import { createBrowserRouter } from "react-router";
import MainLayout from "./Layouts/MainLayout";
import Home from "./pages/Home/Home";
import AuthLayout from "./Layouts/AuthLayout";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import ForgotPassword from "./pages/Forgotpassword/ForgotPassword";
import ProductDetails from "./pages/ProductDetails/ProductDetails";
import Cart from "./pages/Cart/Cart";
import CategoryProducts from "./pages/CategoryProducts/CategoryProducts";
import ResetPassword from "./pages/ResetPassword/ResetPassword";
import ProtectedRouter from "./ProtectedRouter";
import Checkout from './pages/Checkout/Checkout';

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "products/:id",
        element: <ProductDetails />,
      },
      {
        path: "categories/:id",
        element: <CategoryProducts />,
      },
      {
        element: <ProtectedRouter />,
        children: [
          {
            path: "cart",
            element: <Cart />,
           
          },
          { path: 'checkout', element: <Checkout /> },
        ],
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/forgotpassword", element: <ForgotPassword /> },
      { path: "/reset-password", element: <ResetPassword /> },
    ],
  },
]);

export default router;
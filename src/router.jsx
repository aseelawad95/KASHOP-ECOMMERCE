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
import ProfileLayout from './pages/Profile/ProfileLayout';
import ProfileInfo from './pages/Profile/ProfileInfo';
import ProfileOrders from './pages/Profile/ProfileOrders';
import AllProducts from "./pages/allProducts/AllProducts";
import WishlistPage from "./pages/Wishlist/WishlistPage";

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
        path: "allProducts",
        element: <AllProducts />,
      },
      {
        element: <ProtectedRouter />,
        children: [
          {
            path: "cart",
            element: <Cart />,
           
          },
          { path: 'checkout', element: <Checkout /> },
          { path: 'Wishlist', element: <WishlistPage /> },
          {
            path: "profile",
            element: <ProfileLayout />,
            children: [
              { index: true, element: <ProfileInfo /> },
              { path: "orders", element: <ProfileOrders /> }
            ]
          }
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
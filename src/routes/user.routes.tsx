import { Route } from "react-router-dom" ;
import HomePages from "../pages/user/Home/HomePages";
import CartPage from "../pages/user/Cart/CartPage";
import ProductsPage from "../pages/user/Products/ProductsPage";
import ProductDetailPage from "../pages/user/ProductDetail/ProductDetailPage";
import CheckoutPage from "../pages/user/Checkout/CheckoutPage";
import ProfilePage from "../pages/user/Profile/ProfilePage";

const userRoutes = () => {
  return (
    <>
      <Route index path="/" element={<HomePages />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="*" element={<div>404 Not Found</div>} />
      <Route path="products" element={<ProductsPage />} />
      <Route path="products/:id" element={<ProductDetailPage />} />
      <Route path="checkout" element={<CheckoutPage />} />
      <Route path="profile" element={<ProfilePage />} />
    </>
  )
}

export default userRoutes

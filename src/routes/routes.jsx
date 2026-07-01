import { lazy } from "react";

const Home = lazy(() => import("../pages/Home"));
const Shop = lazy(() => import("../pages/Shop"));
const ProductDetails = lazy(() => import("../pages/ProductDetails"));
const Cart = lazy(() => import("../pages/Cart"));
const Checkout = lazy(() => import("../pages/Checkout"));
const ContentPage = lazy(() => import("../pages/ContentPage"));
const NotFound = lazy(() => import("../pages/NotFound"));

export const routes = [
  { path: "/", element: Home },
  { path: "/shop", element: Shop },
  { path: "/iphones", element: () => <Shop category="iPhones" title="Popular iPhones" /> },
  { path: "/samsung", element: () => <Shop category="Samsung" title="Popular Samsung Devices" /> },
  { path: "/laptops", element: () => <Shop category="Laptops" title="Laptop Collection" /> },
  { path: "/accessories", element: () => <Shop category="Accessories" title="Accessories Store" /> },
  { path: "/deals", element: () => <Shop dealsOnly title="Flash Deals" /> },
  { path: "/product/:id", element: ProductDetails },
  { path: "/cart", element: Cart },
  { path: "/checkout", element: Checkout },
  { path: "/about", element: () => <ContentPage type="about" /> },
  { path: "/contact", element: () => <ContentPage type="contact" /> },
  { path: "/faq", element: () => <ContentPage type="faq" /> },
  { path: "/warranty", element: () => <ContentPage type="warranty" /> },
  { path: "/privacy", element: () => <ContentPage type="privacy" /> },
  { path: "/terms", element: () => <ContentPage type="terms" /> },
  { path: "*", element: NotFound },
];

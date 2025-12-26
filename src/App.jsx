import React from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layout/MainLayout";

import Home from "./pages/Home";
import CatalogPage from "./pages/CatalogPage";
import AboutCompany from "./pages/Company/AboutCompany";
import DeliveryPayment from "./pages/Delivery/DeliveryPayment";
import Return from "./pages/Return/Return";
import Guarantee from "./pages/Guarantee/Guarantee";
import Contacts from "./pages/Contact/Contact";
import BlogPage from "./pages/Blog/BlogPage";
import CartPage from "./pages/Cart/CartPage";
import FavoritesPage from "./pages/Favorites/FavoritesPage";

function App() {
  return (
    <Routes>
      {/* Home */}
      <Route
        path="/"
        element={
          <MainLayout>
            <Home />
          </MainLayout>
        }
      />

      {/* Catalog */}
      <Route
        path="/katalog"
        element={
          <MainLayout>
            <CatalogPage />
          </MainLayout>
        }
      />

      {/* Company */}
      <Route
        path="/o-kompanii"
        element={
          <MainLayout>
            <AboutCompany />
          </MainLayout>
        }
      />

      {/* Delivery */}
      <Route
        path="/dostavka"
        element={
          <MainLayout>
            <DeliveryPayment />
          </MainLayout>
        }
      />

      {/* Return */}
      <Route
        path="/vozvrat"
        element={
          <MainLayout>
            <Return />
          </MainLayout>
        }
      />

      {/* Guarantee */}
      <Route
        path="/garantii"
        element={
          <MainLayout>
            <Guarantee />
          </MainLayout>
        }
      />

      {/* Contacts */}
      <Route
        path="/kontakty"
        element={
          <MainLayout>
            <Contacts />
          </MainLayout>
        }
      />

      {/* Blog */}
      <Route
        path="/blog"
        element={
          <MainLayout>
            <BlogPage />
          </MainLayout>
        }
      />

      {/* Favorites */}
      <Route
        path="/favorites"
        element={
          <MainLayout>
            <FavoritesPage />
          </MainLayout>
        }
      />

      {/* Cart */}
      <Route
        path="/korzina"
        element={
          <MainLayout>
            <CartPage />
          </MainLayout>
        }
      />
    </Routes>
  );
}

export default App;

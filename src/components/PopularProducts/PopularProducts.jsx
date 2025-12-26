import React from "react";
import { useNavigate } from "react-router-dom";
import { useShop } from "../../Context/ShopContext";

import {
  PopularWrapper,
  PopularHeader,
  ProductsGrid,
  ProductCard,
  PriceBlock,
} from "./PopularProducts.styled";

import { productsData } from "./Data";
import HeartIcon from "../icons/src/Hearts";
import CartIcon from "../icons/src/Carts";

function PopularProducts() {
  const navigate = useNavigate();
  const { toggleFavorite, addToCart, favorites } = useShop();

  const isFav = (id) => favorites.some((p) => p.id === id);

  return (
    <PopularWrapper>
      <div className="container">
        <PopularHeader>
          <h2>Популярные товары</h2>
          <button onClick={() => navigate("/katalog")}>Все товары →</button>
        </PopularHeader>

        <ProductsGrid>
          {productsData.map((item) => (
            <ProductCard key={item.id}>
              <button
                className={`favorite ${isFav(item.id) ? "active" : ""}`}
                onClick={() => toggleFavorite(item)}
              >
                <HeartIcon
                  width={18}
                  height={18}
                  color={isFav(item.id) ? "#e63946" : "#111"}
                />
              </button>

              <img src={item.image} alt={item.title} />

              <p className="title">{item.title}</p>

              <PriceBlock>
                <div>
                  <span className="old">{item.oldPrice}</span>
                  <span className="price">{item.price}</span>
                </div>

                <button className="cart" onClick={() => addToCart(item)}>
                  <CartIcon width={18} height={18} color="#fff" />
                </button>
              </PriceBlock>
            </ProductCard>
          ))}
        </ProductsGrid>
      </div>
    </PopularWrapper>
  );
}

export default PopularProducts;

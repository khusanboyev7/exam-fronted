import React from "react";
import { catalogData } from "./Data";
import {
  CatalogWrapper,
  CatalogHeader,
  CatalogGrid,
  CatalogCard,
} from "./Catalog.styled";

function Catalog() {
  return (
    <CatalogWrapper>
      <div className="container">
        <CatalogHeader>
          <h2>Каталог</h2>
          <button>Весь каталог →</button>
        </CatalogHeader>

        <CatalogGrid>
          {catalogData.map((item) => (
            <CatalogCard key={item.id}>
              <div className="info">
                <h3>{item.title}</h3>
                <span>{item.price} →</span>
              </div>
              <img src={item.image} alt={item.title} />
            </CatalogCard>
          ))}
        </CatalogGrid>
      </div>
    </CatalogWrapper>
  );
}

export default Catalog;

import React from "react";
import {
  BrandsWrapper,
  BrandsHeader,
  BrandsGrid,
  BrandCard,
} from "./TrustedBrands.styled";

import { brandsData } from "./Data";

function TrustedBrands() {
  return (
    <BrandsWrapper>
      <div className="container">
        <BrandsHeader>
          <h2>Только проверенные бренды</h2>

          <div className="controls">
            <button>←</button>
            <button>→</button>
          </div>
        </BrandsHeader>

        <BrandsGrid>
          {brandsData.map((brand) => (
            <BrandCard key={brand.id}>
              <img src={brand.logo} alt="brand" />
            </BrandCard>
          ))}
        </BrandsGrid>
      </div>
    </BrandsWrapper>
  );
}

export default TrustedBrands;

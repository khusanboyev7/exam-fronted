import React from "react";
import {
  CartIcon,
  CatalogIcon,
  HeartIcon,
  NetworkIcon,
  SearchIcon,
} from "../../../../components";
import { useAppNavigation } from "../../../../hooks/useAppNavigation";
import {
  NavMainWrapper,
  SearchWrapper,
  NavigationItems,
} from "./NavbarMain.styled";

function NavbarMain() {
  const { boshSahifa, katalog, korzina, favorites } = useAppNavigation();

  return (
    <NavMainWrapper>
      <div className="container nav-inner">
        <img
          src="/logo.svg"
          alt="Logo"
          onClick={boshSahifa}
          style={{ cursor: "pointer" }}
        />

        <SearchWrapper>
          <button className="catalog-button" onClick={katalog}>
            <CatalogIcon />
            <span>Каталог</span>
          </button>

          <div className="input-wrapper">
            <input type="text" placeholder="Поиск по товарам" />
            <span className="search-icon-wrap">
              <SearchIcon />
            </span>
          </div>
        </SearchWrapper>

        <NavigationItems>
          <div className="item" onClick={favorites}>
            <HeartIcon />
            <span>Избранное</span>
          </div>

          <div className="item">
            <NetworkIcon />
            <span>Сравнение</span>
          </div>

          <div className="item" onClick={korzina}>
            <CartIcon />
            <span>Корзина</span>
          </div>
        </NavigationItems>
      </div>
    </NavMainWrapper>
  );
}

export default NavbarMain;

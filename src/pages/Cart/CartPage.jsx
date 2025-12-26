import React, { useState } from "react";
import {
  CartWrapper,
  Title,
  CartBox,
  CartHead,
  CartRow,
  ProductImg,
  ProductInfo,
  Article,
  QtyBox,
  DeleteBtn,
  OrderBox,
  Inputs,
  AddressInput,
  Comment,
  PaymentBox,
  PaymentRow,
  Total,
  BuyBtn,
  Agree,
} from "./Cart.styled";

import productImg from "../../assets/products/product.png";

const initialCart = [
  {
    id: 1,
    title: "Встраиваемый Светильник Novotech",
    price: 6399,
    article: "RAD-COMBO-50/XXX/230/XXX",
    qty: 1,
    image: productImg,
  },
  {
    id: 2,
    title: "Встраиваемый Светильник Novotech",
    price: 6399,
    article: "RAD-COMBO-50/XXX/230/XXX",
    qty: 1,
    image: productImg,
  },
];

const CartPage = () => {
  const [cart, setCart] = useState(initialCart);
  const [agree, setAgree] = useState(false);

  const inc = (id) =>
    setCart(cart.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)));

  const dec = (id) =>
    setCart(
      cart.map((i) => (i.id === id && i.qty > 1 ? { ...i, qty: i.qty - 1 } : i))
    );

  const remove = (id) => setCart(cart.filter((i) => i.id !== id));

  const productsSum = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const delivery = cart.length ? 580 : 0;
  const total = productsSum + delivery;

  const buyHandler = () => {
    if (!agree) {
      alert("Подтвердите согласие на обработку данных");
      return;
    }

    if (!cart.length) {
      alert("Корзина пуста");
      return;
    }

    alert("✅ Заказ успешно оформлен!");
    setCart([]);
    setAgree(false);
  };

  return (
    <CartWrapper className="container">
      <Title>Корзина</Title>

      <CartBox>
        <CartHead>
          <span>Фото</span>
          <span>Товары</span>
          <span>Артикул</span>
          <span>Количество</span>
          <span />
        </CartHead>

        {cart.map((item) => (
          <CartRow key={item.id}>
            <ProductImg src={item.image} />

            <ProductInfo>
              <h4>{item.title}</h4>
              <b>{item.price.toLocaleString()} ₽</b>
            </ProductInfo>

            <Article>{item.article}</Article>

            <QtyBox>
              <button onClick={() => dec(item.id)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => inc(item.id)}>+</button>
            </QtyBox>

            <DeleteBtn onClick={() => remove(item.id)}>🗑</DeleteBtn>
          </CartRow>
        ))}
      </CartBox>

      <OrderBox>
        <h2>Оформление</h2>

        <Inputs>
          <input placeholder="ФИО" />
          <input placeholder="Телефон" />
          <input placeholder="Электронная почта" />
        </Inputs>

        <h2>Доставка</h2>
        <AddressInput placeholder="Адрес доставки" />
        <Comment placeholder="Комментарий" />
      </OrderBox>

      <PaymentBox>
        <h2>Оплата</h2>

        <PaymentRow>
          <span>Товары</span>
          <span>{productsSum.toLocaleString()} ₽</span>
        </PaymentRow>

        <PaymentRow>
          <span>Доставка</span>
          <span>{delivery} ₽</span>
        </PaymentRow>

        <Total>{total.toLocaleString()} ₽</Total>

        <BuyBtn onClick={buyHandler}>Купить</BuyBtn>

        <Agree>
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
          />
          <span>Я согласен на обработку моих персональных данных</span>
        </Agree>
      </PaymentBox>
    </CartWrapper>
  );
};

export default CartPage;

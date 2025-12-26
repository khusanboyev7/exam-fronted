import styled from "styled-components";
import { textColors } from "../../theme";

export const BrandsWrapper = styled.section`
  padding: 30px 0;
`;

export const BrandsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;

  h2 {
    font-size: 28px;
    font-weight: 700;
    color: ${textColors.primary};
  }

  .controls {
    display: flex;
    gap: 10px;
  }

  button {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: 1px solid #ddd;
    background: #fff;
    cursor: pointer;
  }
`;

export const BrandsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

export const BrandCard = styled.div`
  height: 120px;
  border: 1px solid #eee;
  border-radius: 12px;

  display: flex;
  align-items: center;
  justify-content: center;

  img {
    max-width: 140px;
    opacity: 0.4;
  }
`;

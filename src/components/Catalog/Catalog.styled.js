import styled from "styled-components";
import { textColors, bgColors } from "../../theme";

export const CatalogWrapper = styled.section`
  margin-top: 40px;
`;

export const CatalogHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;

  h2 {
    font-size: 28px;
    font-weight: 700;
    color: ${textColors.primary};
  }

  button {
    background: transparent;
    border: 1px solid ${bgColors.primary};
    padding: 10px 18px;
    border-radius: 100px;
    cursor: pointer;
    font-weight: 600;
  }
`;

export const CatalogGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(420px, 1fr));
  gap: 20px;
`;

export const CatalogCard = styled.div`
  width: 420px;
  height: 250px;

  background-color: #f5f5f5;
  border-radius: 16px;
  padding: 24px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  .info {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  h3 {
    font-size: 18px;
    font-weight: 600;
    color: ${textColors.primary};
  }

  span {
    font-size: 14px;
    color: ${textColors.secondary};
  }

  img {
    max-width: 160px;
    max-height: 200px;
    object-fit: contain;
  }
`;

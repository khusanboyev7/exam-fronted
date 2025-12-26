import styled from "styled-components";
import { textColors } from "../../theme";

export const Wrapper = styled.section`
  padding: 30px 0 60px;
`;

export const TopContent = styled.div`
  display: grid;
  grid-template-columns: 319px 1fr;
  gap: 60px;
  margin-top: 40px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const LeftTitle = styled.h1`
  font-size: 48px;
  font-weight: 700;
  line-height: 1.1;
  color: ${textColors.primary};
`;

export const RightText = styled.div`
  h3 {
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 12px;
  }

  h4 {
    font-size: 16px;
    font-weight: 700;
    margin: 20px 0 8px;
  }

  p {
    font-size: 15px;
    line-height: 1.6;
    color: #555;
  }
`;

export const MapBlock = styled.div`
  margin-top: 60px;
  border-radius: 16px;
  overflow: hidden;

  img {
    width: 100%;
    height: 400px;
    object-fit: cover;
    display: block;
  }
`;

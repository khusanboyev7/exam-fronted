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

export const RightContent = styled.div`
  h3 {
    font-size: 18px;
    font-weight: 700;
    margin: 24px 0 12px;
  }

  p {
    font-size: 15px;
    line-height: 1.6;
    color: #555;
    margin-bottom: 12px;
  }

  ul {
    padding-left: 18px;
    margin-bottom: 20px;
  }

  li {
    font-size: 14px;
    line-height: 1.6;
    color: #2f5acf;
    margin-bottom: 6px;
  }
`;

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
    gap: 30px;
  }
`;

export const LeftTitle = styled.h1`
  font-size: 48px;
  font-weight: 700;
  line-height: 1.1;
  color: ${textColors.primary};
`;

export const RightContent = styled.div`
  max-width: 640px;
  width: 100%;
  margin-left: 24px; /* yozuv sal o‘ngroqda */

  h3 {
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 16px;
    color: ${textColors.primary};
  }

  p {
    font-size: 15px;
    line-height: 1.65;
    color: #555;
    margin-bottom: 14px;
  }

  ul {
    padding-left: 18px;
    margin: 16px 0 24px;
  }

  li {
    font-size: 14px;
    line-height: 1.6;
    color: #2f5acf;
    margin-bottom: 8px;
  }

  @media (max-width: 900px) {
    margin-left: 0;
  }
`;

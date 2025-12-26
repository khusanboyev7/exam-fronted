import styled from "styled-components";
import { textColors } from "../../theme";

export const Wrapper = styled.section`
  padding: 30px 0 80px;
`;

export const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-top: 40px;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 20px;
  }
`;

export const Title = styled.h1`
  font-size: 48px;
  font-weight: 700;
  color: ${textColors.primary};
`;

export const RightInfo = styled.div`
  font-size: 14px;
  color: #555;
  line-height: 1.6;

  strong {
    display: block;
    font-size: 18px;
    margin-bottom: 6px;
    color: ${textColors.primary};
  }
`;

export const MapWrapper = styled.div`
  margin-top: 40px;
  border-radius: 16px;
  overflow: hidden;
  position: relative;
`;

export const MapImage = styled.img`
  width: 100%;
  height: 420px;
  object-fit: cover;
  display: block;
`;

export const InfoCard = styled.div`
  position: absolute;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%);
  background: #fff;
  border-radius: 16px;
  padding: 24px 32px;
  display: grid;
  grid-template-columns: repeat(4, auto);
  gap: 40px;
  align-items: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 16px;
    width: calc(100% - 32px);
    left: 16px;
    transform: none;
  }
`;

export const InfoItem = styled.div`
  font-size: 14px;
  color: #555;

  strong {
    display: block;
    font-size: 16px;
    margin-bottom: 6px;
    color: ${textColors.primary};
  }
`;

export const Button = styled.button`
  background: #333;
  color: #fff;
  border: none;
  border-radius: 24px;
  padding: 10px 22px;
  cursor: pointer;
  font-size: 14px;
  white-space: nowrap;

  &:hover {
    opacity: 0.9;
  }
`;

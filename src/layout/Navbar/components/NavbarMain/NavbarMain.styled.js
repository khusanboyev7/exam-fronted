import styled from "styled-components";
import { bgColors, textColors } from "../../../../theme";

export const NavMainWrapper = styled.header`
  width: 100%;
  background-color: #fff;
  padding: 30px 0; /* tepa-pastdan joy */

  .nav-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 40px;
  }
`;

export const SearchWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;

  .catalog-button {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 52px;
    padding: 0 28px;
    border-radius: 100px;
    background-color: ${bgColors.primary};
    border: none;
    color: ${textColors.white};
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
  }

  .input-wrapper {
    position: relative;
    flex: 1;
    height: 52px;
    border: 1px solid ${bgColors.primary};
    border-radius: 100px;
    overflow: hidden;
  }

  input {
    width: 100%;
    height: 100%;
    padding: 0 52px 0 24px;
    border: none;
    outline: none;
    font-size: 15px;
  }

  .search-icon-wrap {
    position: absolute;
    right: 22px;
    top: 50%;
    transform: translateY(-50%);
    cursor: pointer;
  }
`;

export const NavigationItems = styled.div`
  display: flex;
  align-items: center;
  gap: 36px;

  .item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 500;
    color: ${textColors.primary};
    cursor: pointer;
    user-select: none;

    svg {
      width: 22px;
      height: 22px;
    }

    &:hover {
      color: ${bgColors.primary};
    }
  }
`;

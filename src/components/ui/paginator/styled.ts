import styled, { css } from "styled-components";

export const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const BaseButton = styled.button`
  width: 40px;
  height: 40px;
  padding: 0;
  border: none;
  border-radius: 6px;
`;

export const PageButton = styled(BaseButton)<{ $isActive: boolean }>`
  ${({ $isActive }) =>
    $isActive
      ? css`
          background: #6c4dff;
          color: #fff;
        `
      : css`
          background: #fff;
          color: #6c4dff;
          cursor: pointer;
        `}
`;

export const NavButton = styled(BaseButton)`
  ${({ disabled }) =>
    disabled
      ? css`
          background: #eee;
          color: #999;
          cursor: default;
        `
      : css`
          background: #fff;
          color: #6c4dff;
          cursor: pointer;
        `}
`;

export const Dots = styled.div`
  width: 40px;
  text-align: center;
  color: #6c4dff;
`;

import styled, { css } from "styled-components";
import { COLORS as _ } from "../../../constants";

export const ButtonStyled = styled.button<{ $disabled?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 32px 0 32px;
  width: 197px;
  min-height: 50px;
  line-height: 48px;
  gap: 12px;

  border: 1px solid ${_.purple};
  border-radius: 40px;
  background: ${_.white};

  ${({ $disabled }) =>
    $disabled
      ? css`
          opacity: 0.6;
          cursor: default;
          pointer-events: none;
        `
      : css`
          cursor: pointer;
        `}

  color: ${_.purple};
  font-family: "Onest";
  font-weight: 500;
  font-size: 16px;
`;

export const ShowMoreWrapper = styled("div")`
  display: flex;
  margin-top: 8px;
  width: 100%;
  justify-content: space-between;
`;

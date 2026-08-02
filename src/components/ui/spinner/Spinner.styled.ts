import styled, { keyframes } from "styled-components";
import { COLORS as _ } from "../../../constants";

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

export const Spinner = styled.div`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-top-color: ${_.black};
  animation: ${spin} 0.6s linear infinite;
`;

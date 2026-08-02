import { styled } from "styled-components";
import { COLORS as _ } from "../../../constants";

export const Backdrop = styled.div`
  display: flex;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  align-items: center;
  justify-content: center;
`;

export const Body = styled.div`
  width: min(900px, 100%);
  background: ${_.white};
  border-radius: 12px;
  padding: 20px;
`;

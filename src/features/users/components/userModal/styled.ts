import styled from "styled-components";
import { COLORS as _ } from "../../../../constants";

export const Container = styled.div`
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 16px;
`;

export const ImgStyled = styled.img`
  width: 140px;
  height: 140;
  object-fit: "cover";
  border-radius: 12;
`;

export const DataRow = styled.div`
  margin-top: 4px;
  font-size: 16px;
  color: ${_.black};
`;

export const Divider = styled.hr`
  border: 0;
  border-top: 1px solid ${_.gray};
  margin: 12px 0;
`;

export const CardTitle = styled.h2`
  margin: 0;
  color: ${_.black};
  font-size: 24px;
`;

export const ContentBlock = styled.div`
  display: flex;
  flex-direction: column;
`;

export const ButtonStyled = styled.button`
  margin-top: 12px;
  align-self: flex-start;
  padding: 6px 12px;
  cursor: pointer;
  border: none;
`;

import styled from "styled-components";
import { COLORS as _ } from "../../../../constants";

export const FiltersContainer = styled.div`
  display: flex;
  gap: 12px;
  align-items: flex-end;
  margin-bottom: 12px;
`;

export const FieldBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const FieldLabel = styled.label`
  font-size: 14px;
  color: ${_.black};
`;

export const InputStyled = styled.input`
  padding: 6px 10px;
  border: 1px solid ${_.gray};
  border-radius: 4px;
`;

export const SelectStyled = styled.select`
  padding: 6px 10px;
  border: 1px solid ${_.gray};
  border-radius: 4px;
  background-color: ${_.white};
`;

export const ResetButton = styled.button`
  padding: 6px 12px;
  cursor: pointer;
`;

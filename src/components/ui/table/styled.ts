import styled from "styled-components";

export const Container = styled.section`
  display: flex;
  background: lightblue;
  flex: 1;
  width: 100%;
  max-width: 1400px;
  flex-direction: column;
`;

export const Cell = styled.article`
  display: flex;
  border: 1px solid black;
  min-width: 100px;
  max-height: 50px;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 5px;

  justify-content: center;
  font-family: "Onest";
  font-weight: 500;
  font-size: 16px;
`;

export const Line = styled.span`
  display: flex;
  flex-direction: row;
  flex: 1;
`;

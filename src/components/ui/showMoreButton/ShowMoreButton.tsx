import { ArrowDownIcon } from "../../icons/ArrowDown";
import { Spinner } from "../spinner/Spinner.styled";
import { ButtonStyled } from "./styled";
import type { ShowMoreButtonProps } from "./types";

export default function ShowMoreButton({
  onClick,
  text = "Показать еще",
  disabled,
  isLoading,
}: ShowMoreButtonProps) {
  return (
    <ButtonStyled onClick={onClick} $disabled={disabled}>
      {isLoading ? <Spinner /> : text}
      {!isLoading && <ArrowDownIcon />}
    </ButtonStyled>
  );
}

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../../app/hooks";
import { clearFilters, setGender, setSearch } from "../../usersTableSlice";
import {
  FieldBlock,
  FieldLabel,
  FiltersContainer,
  InputStyled,
  ResetButton,
  SelectStyled,
} from "./styled";

export default function UsersFilters() {
  const dispatch = useAppDispatch();
  const { search, gender } = useAppSelector((state) => state.usersTable);

  const [draft, setDraft] = useState(search);

  useEffect(() => {
    setDraft(search);
  }, [search]);

  useEffect(() => {
    const t = setTimeout(() => {
      dispatch(setSearch(draft));
    }, 400);

    return () => clearTimeout(t);
  }, [dispatch, draft]);

  return (
    <FiltersContainer>
      <FieldBlock>
        <FieldLabel>Поиск</FieldLabel>
        <InputStyled
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="ФИО / телефон / email"
        />
      </FieldBlock>

      <FieldBlock>
        <FieldLabel>Пол</FieldLabel>
        <SelectStyled
          value={gender ?? ""}
          onChange={(event) =>
            dispatch(
              setGender(
                (event.target.value || null) as "male" | "female" | null,
              ),
            )
          }
        >
          <option value="">Любой</option>
          <option value="male">male</option>
          <option value="female">female</option>
        </SelectStyled>
      </FieldBlock>

      <ResetButton type="button" onClick={() => dispatch(clearFilters())}>
        Сбросить
      </ResetButton>
    </FiltersContainer>
  );
}

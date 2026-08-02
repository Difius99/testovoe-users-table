import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../../app/hooks";
import { closeUserModal, fetchUserById } from "../../userDetailsSlice";
import Modal from "../../../../components/ui/modal/Modal";
import {
  ButtonStyled,
  CardTitle,
  Container,
  ContentBlock,
  DataRow,
  Divider,
  ImgStyled,
} from "./styled";

export default function UserModal() {
  const dispatch = useAppDispatch();
  const { isOpen, userId, usersData, status, error } = useAppSelector(
    (state) => state.userDetails,
  );

  useEffect(() => {
    if (!isOpen || userId == null) return;

    const promise = dispatch(fetchUserById(userId));
    return () => promise.abort();
  }, [dispatch, isOpen, userId]);

  const onClose = () => dispatch(closeUserModal());
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      {status === "loading" && <p>Загрузка...</p>}

      {status === "failed" && (
        <div>
          <p>Ошибка: {error}</p>
          {userId != null && (
            <ButtonStyled onClick={() => dispatch(fetchUserById(userId))}>
              Повторить
            </ButtonStyled>
          )}
        </div>
      )}

      {status === "succeeded" && usersData && (
        <Container>
          {usersData.image && (
            <ImgStyled
              src={usersData.image}
              alt={`${usersData.lastName} ${usersData.firstName}`}
            />
          )}

          <ContentBlock>
            <CardTitle>
              {usersData.lastName} {usersData.firstName} {usersData.maidenName}
            </CardTitle>

            <DataRow>Возраст: {usersData.age}</DataRow>

            <DataRow>Телефон: {usersData.phone}</DataRow>
            <DataRow>Email: {usersData.email}</DataRow>

            <Divider />

            <DataRow>Страна: {usersData.address?.country ?? "—"}</DataRow>
            <DataRow>Город: {usersData.address?.city ?? "—"}</DataRow>

            <ButtonStyled onClick={onClose}>Закрыть</ButtonStyled>
          </ContentBlock>
        </Container>
      )}
    </Modal>
  );
}

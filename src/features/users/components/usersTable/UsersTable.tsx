import { useAppDispatch, useAppSelector } from "../../../../app/hooks";
import Table from "../../../../components/ui/table/Table";
import { Container } from "./styled";
import { usersColumns } from "../../usersColumns";
import {
  setLimit,
  setPage,
  toggleSort,
  type UsersSortField,
} from "../../usersTableSlice";
import { useEffect } from "react";
import { fetchUsers } from "../../usersSlice";
import Paginator from "../../../../components/ui/paginator/Paginator";
import ShowMoreButton from "../../../../components/ui/showMoreButton/ShowMoreButton";
import { ShowMoreWrapper } from "../../../../components/ui/showMoreButton/styled";
import { openUserModal } from "../../userDetailsSlice";
import UserModal from "../userModal/UserModal";
import UsersFilters from "../usersFilters/UsersFilters";

export default function UsersTable() {
  const dispatch = useAppDispatch();
  const { users, total, status, error } = useAppSelector(
    (state) => state.users,
  );
  const { limit, order, page, sortBy, search, gender } = useAppSelector(
    (state) => state.usersTable,
  );
  const maxPage = Math.max(1, Math.ceil(total / limit));
  useEffect(() => {
    const q = search.trim();

    const promise = dispatch(
      fetchUsers({
        limit,
        skip: (page - 1) * limit,
        sortBy,
        order,

        q: q || undefined,
        filterKey: !q && gender ? "gender" : undefined,
        filterValue: !q && gender ? gender : undefined,
      }),
    );

    return () => promise.abort();
  }, [dispatch, order, sortBy, limit, page, search, gender]);

  return (
    <Container>
      <UsersFilters />
      <Table
        rows={users}
        columns={usersColumns}
        getRowId={(user) => user.id}
        sort={{ sortBy, order }}
        onSortChange={(sortField) =>
          dispatch(toggleSort(sortField as UsersSortField))
        }
        onRowClick={(user) => dispatch(openUserModal(user.id))}
      ></Table>

      {"loading" === status && <p>Loading...</p>}
      {status === "failed" && <p>Error: {error}</p>}

      <ShowMoreWrapper>
        <Paginator
          page={page}
          maxPage={maxPage}
          onChange={(p) => dispatch(setPage(p))}
        />
        <ShowMoreButton
          onClick={() => dispatch(setLimit(Math.min(limit + 5, total)))}
          disabled={limit >= total}
          isLoading={"loading" === status}
        />
      </ShowMoreWrapper>
      <UserModal />
    </Container>
  );
}

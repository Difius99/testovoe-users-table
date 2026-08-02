import type { UsersSortField } from "./usersTableSlice";
import type { User } from "./usersTypes";

type UsersColumn = {
  id: string;
  header: string;
  accessor: (user: User) => React.ReactNode;
  sortField?: UsersSortField;
};

export const usersColumns: UsersColumn[] = [
  {
    id: "lastName",
    header: "Фамилия",
    accessor: (user) => user.lastName,
    sortField: "lastName",
  },
  {
    id: "firstName",
    header: "Имя",
    accessor: (user) => user.firstName,
    sortField: "firstName",
  },
  {
    id: "maidenName",
    header: "Отчество",
    accessor: (user) => user.maidenName,
    sortField: "maidenName",
  },
  {
    id: "age",
    header: "Возраст",
    accessor: (user) => user.age,
    sortField: "age",
  },
  {
    id: "gender",
    header: "Пол",
    accessor: (user) => user.gender,
    sortField: "gender",
  },
  {
    id: "phone",
    header: "Телефон",
    accessor: (user) => user.phone,
    sortField: "phone",
  },
  {
    id: "email",
    header: "Email",
    accessor: (user) => user.email,
    sortField: "email",
  },
  {
    id: "country",
    header: "Страна",
    accessor: (user) => user.address.country,
  },
  {
    id: "city",
    header: "Город",
    accessor: (user) => user.address.city,
  },
];

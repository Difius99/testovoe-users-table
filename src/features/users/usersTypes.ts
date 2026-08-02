export type User = {
  id: number;
  firstName: string;
  image?: string;
  lastName: string;
  maidenName: string;
  age: number;
  gender: "male" | "female";
  email: string;
  phone: string;
  address: {
    country: string;
    city: string;
  };
};

export type UsersResponse = {
  users: User[];
  total: number;
  skip: number;
  limit: number;
};

export type UsersQuery = {
  limit: number;
  skip: number;
  sortBy?: string | null;
  order?: "asc" | "desc" | null;

  q?: string;
  filterKey?: string;
  filterValue?: string;
};

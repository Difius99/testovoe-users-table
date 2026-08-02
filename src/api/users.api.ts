import type {
  User,
  UsersQuery,
  UsersResponse,
} from "../features/users/usersTypes";

export async function getUsers(
  query: UsersQuery,
  signal?: AbortSignal,
): Promise<UsersResponse> {
  try {
    let base = "https://dummyjson.com/users";

    if (query.q && query.q.trim()) {
      base = "https://dummyjson.com/users/search";
    }

    if ((!query.q || !query.q.trim()) && query.filterKey && query.filterValue) {
      base = "https://dummyjson.com/users/filter";
    }

    const url = new URL(`${base}?limit=${query.limit}&skip=${query.skip}`);

    if (query.q && query.q.trim()) {
      url.searchParams.set("q", query.q.trim());
    }

    if ((!query.q || !query.q.trim()) && query.filterKey && query.filterValue) {
      url.searchParams.set("key", query.filterKey);
      url.searchParams.set("value", query.filterValue);
    }

    if (query.order && query.sortBy) {
      url.searchParams.set("order", query.order);
      url.searchParams.set("sortBy", query.sortBy);
    }

    const response = await fetch(url.toString(), { signal });

    if (!response.ok) {
      const message = `HTTP ${response.status} ${response.statusText}`;
      throw new Error(message);
    }

    const data = (await response.json()) as UsersResponse;
    return data;
  } catch (error) {
    throw error;
  }
}

export async function getUserById(id: number, signal?: AbortSignal) {
  try {
    const url = `https://dummyjson.com/users/${id}`;
    const response = await fetch(url, { signal });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText}`);
    }

    const data = (await response.json()) as User;
    return data;
  } catch (error) {
    throw error;
  }
}

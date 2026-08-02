export type PageItem = number | "dots";

export type PaginatorProps = {
  page: number;
  maxPage: number;
  onChange: (page: number) => void;
};

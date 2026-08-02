import { useMemo } from "react";
import type { PageItem, PaginatorProps } from "./types";
import { Container, Dots, NavButton, PageButton } from "./styled";

function clamp(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), max);
}

export default function Paginator({ page, maxPage, onChange }: PaginatorProps) {
  const current = clamp(page, 1, maxPage);

  const visiblePages = useMemo<PageItem[]>(() => {
    const max = maxPage;
    const cur = current;

    if (max <= 7) return Array.from({ length: max }, (_, i) => i + 1);

    if (cur <= 4) return [1, 2, 3, 4, 5, "dots", max];

    if (cur >= max - 3) {
      return [1, "dots", max - 4, max - 3, max - 2, max - 1, max];
    }

    return [1, "dots", cur - 1, cur, cur + 1, "dots", max];
  }, [current, maxPage]);

  if (maxPage < 2) return null;

  const setPage = (next: number) => onChange(clamp(next, 1, maxPage));

  return (
    <Container>
      <NavButton disabled={current <= 1} onClick={() => setPage(current - 1)}>
        {"<"}
      </NavButton>

      {visiblePages.map((value, index) =>
        value !== "dots" ? (
          <PageButton
            key={value}
            $isActive={value === current}
            onClick={() => setPage(value)}
          >
            {value}
          </PageButton>
        ) : (
          <Dots key={`dots-${index}`}>...</Dots>
        ),
      )}

      <NavButton
        disabled={current >= maxPage}
        onClick={() => setPage(current + 1)}
      >
        {">"}
      </NavButton>
    </Container>
  );
}

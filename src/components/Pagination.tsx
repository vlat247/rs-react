import { Link } from '@tanstack/react-router';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  search?: string;
}

export function Pagination({ currentPage, totalPages, search }: PaginationProps) {
  if (totalPages === 0) {
    return null;
  }

  return (
    <nav aria-label="Pagination">
      {currentPage > 1 ? (
        <Link to="/characters" search={{ page: currentPage - 1, search }}>
          Previous
        </Link>
      ) : (
        <span aria-disabled="true">Previous</span>
      )}

      <span>
        {' '}
        Page {currentPage} of {totalPages}{' '}
      </span>

      {currentPage < totalPages ? (
        <Link to="/characters" search={{ page: currentPage + 1, search }}>
          Next
        </Link>
      ) : (
        <span aria-disabled="true">Next</span>
      )}
    </nav>
  );
}

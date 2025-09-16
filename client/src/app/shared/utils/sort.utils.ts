/**
 * Utility functions for sorting data
 */

export type SortDirection = 'asc' | 'desc';

/**
 * Generic sort function for arrays
 */
export function sortArray<T>(
  array: T[],
  field: keyof T,
  direction: SortDirection = 'asc'
): T[] {
  return [...array].sort((a, b) => {
    const aValue = a[field];
    const bValue = b[field];

    if (aValue === bValue) return 0;

    let result: number;

    if (typeof aValue === 'string' && typeof bValue === 'string') {
      result = aValue.toLowerCase().localeCompare(bValue.toLowerCase());
    } else if (typeof aValue === 'number' && typeof bValue === 'number') {
      result = aValue - bValue;
    } else {
      result = String(aValue).localeCompare(String(bValue));
    }

    return direction === 'desc' ? -result : result;
  });
}

/**
 * Filter array by search term
 */
export function filterArray<T>(
  array: T[],
  searchTerm: string,
  searchFields: (keyof T)[]
): T[] {
  if (!searchTerm.trim()) {
    return array;
  }

  const term = searchTerm.toLowerCase().trim();

  return array.filter(item =>
    searchFields.some(field => {
      const value = item[field];
      return String(value).toLowerCase().includes(term);
    })
  );
}

/**
 * Paginate array
 */
export function paginateArray<T>(
  array: T[],
  page: number,
  pageSize: number
): { items: T[]; totalPages: number; totalItems: number } {
  const totalItems = array.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const startIndex = page * pageSize;
  const endIndex = startIndex + pageSize;
  const items = array.slice(startIndex, endIndex);

  return {
    items,
    totalPages,
    totalItems
  };
}

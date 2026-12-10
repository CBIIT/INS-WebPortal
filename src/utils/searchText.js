// Match the normalization applied when submitting a catalog search.
export const normalizeSearchText = (searchText = '') => searchText
  .replace("'", '')
  .replace(/[^a-zA-Z0-9 ]/g, ' ')
  .trim();

export const getSearchableText = (searchText) => normalizeSearchText(searchText)
  .split(' ')
  .filter((term) => term.length > 2)
  .join(' ');

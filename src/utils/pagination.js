import { PAGE_SIZE_DEFAULT, PAGE_SIZE_MAX } from './constants,js';

// Turns ?page=2&limit=10 into numbers we can trust.
export const parsePage = (query = {}) => {
  const pageNo = Math.max(1, Number.parseInt(query.page, 10) || 1);
  const limit = Math.min(
    PAGE_SIZE_MAX,
    Math.max(1, Number.parseInt(query.limit, 10) || PAGE_SIZE_DEFAULT),
  );
  return { page: pageNo, limit, skip: (pageNo - 1) * limit };
};
export const pageMeta = ({ page, limit }, total) => ({
  page,
  limit,
  total,
  pages: Math.max(1, Math.ceil(total / limit)),
});

export type FilterMap = {
  [key: string]: string | number | boolean | null;
};

export type FilterPageMap = FilterMap & {
  page: number;
  size: number;
};

export type FilterQuery = {
  apply: (newFilters: FilterMap) => void;
  current: FilterPageMap;
};

export type PageDto = {
  count?: number;
  items: any[];
  page?: number;
  size?: number;
};

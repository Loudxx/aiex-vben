interface BasicOption {
  label: string;
  value: string;
}

type SelectOption = BasicOption;

type TabOption = BasicOption;

type ClassType = Array<object | string> | object | string;

/**
 * 分页数据
 * T : 表单数据
 * D : 查询参数
 */
interface PageData<T, D> {
  form: T;
  queryParams: D;
  rules: ElFormRules;
}

/**
 * 分页查询参数
 */
interface PageQuery {
  pageNumber: number;
  pageSize: number;
}

/**
 * 分页查询参数
 */
interface PageResult<T> {
  count: number;
  pageNumber: number;
  pageSize: number;
  tableData: T;
}

/**
 * 分页查询参数
 */
interface SelectDTO {
  label: string;
  value: string;
}

export type {
  BasicOption,
  ClassType,
  PageData,
  PageQuery,
  PageResult,
  SelectDTO,
  SelectOption,
  TabOption,
};

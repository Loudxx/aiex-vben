import type { PageQuery } from '@vben-core/typings';

/**
 * 用户返回对象
 */
interface MenuVO {
  id?: number;
  name?: string;
  code?: string;
  path?: string;
  type?: string;
  sort?: number;
  parentId?: number;
  icon?: string;
  status?: number;
  component?: string;
  redirect?: string;
  meta?: string;
}

/** 用户信息 */
interface MenuDTO {
  id?: number;
  name?: string;
  code?: string;
  path?: string;
  type?: string;
  sort?: number;
  parentId?: number;
  icon?: string;
  status?: number;
  component?: string;
  redirect?: string;
  meta?: string;
}

/**
 * 用户查询对象类型
 */
interface MenuQuery extends PageQuery {
  code?: string;
  name?: string;
}

export type { MenuDTO, MenuQuery, MenuVO };

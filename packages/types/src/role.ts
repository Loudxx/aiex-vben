import type { BasiePageQuery } from '@vben-core/typings';

/**
 * 用户返回对象
 */
interface RoleVO {
  id: number | string;
  name: string;
  code: string;
  status: string;
}

/**
 * 用户查询对象类型
 */
interface RoleQuery extends BasiePageQuery {
  name: string;
  code: string;
  status: string;
}

export type { RoleQuery, RoleVO };

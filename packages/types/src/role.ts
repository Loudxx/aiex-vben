import type { PageQuery } from '@vben-core/typings';

/**
 * 用户返回对象
 */
interface RoleVO {
  id: number | undefined;
  name: string;
  code: string;
  status: string;
}

/** 用户信息 */
interface RoleDTO {
  id: number | undefined;
  name: string;
  code: string;
  status: string;
}

/**
 * 用户查询对象类型
 */
interface RoleQuery extends PageQuery {
  name: string;
  code: string;
  status: string;
}

export type { RoleDTO, RoleQuery, RoleVO };

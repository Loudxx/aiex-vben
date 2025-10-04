import type { PageQuery } from '@vben-core/typings';

/**
 * 用户返回对象
 */
interface RoleVO {
  id?: number | undefined;
  name?: string;
  code?: string;
  status?: number;
}

/**
 * 角色授权信息
 */
interface RoleAuthVO {
  id?: number | undefined;
  menuIds?: number[];
}

/** 用户信息 */
interface RoleDTO {
  id?: number | undefined;
  name?: string;
  code?: string;
  status?: number;
}

/**
 * 用户查询对象类型
 */
interface RoleQuery extends PageQuery {
  name?: string;
  code?: string;
  status?: number;
}

export type { RoleAuthVO, RoleDTO, RoleQuery, RoleVO };

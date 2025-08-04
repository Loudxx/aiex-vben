import type { PageQuery } from '@vben-core/typings';

import type { RoleDTO, RoleVO } from './role';

/**
 * 用户返回对象
 */
interface UserVO {
  id?: number | string;
  username?: string;
  nickname?: string;
  email?: string;
  mobile?: string;
  sex?: number;
  avatar?: string;
  status?: number;
  roles?: RoleVO[];
}

/** 用户信息 */
interface UserDTO {
  id?: number | undefined;
  username?: string;
  nickname?: string;
  email?: string;
  mobile?: string;
  sex?: number | undefined;
  avatar?: string;
  status?: number | undefined;
  roles?: RoleDTO[];
}

/**
 * 用户查询对象类型
 */
interface UserQuery extends PageQuery {
  username?: string;
  email?: string;
  mobile?: string;
  status?: string;
  createTimeStart?: string;
  createTimeEnd?: string;
}

/**
 * 用户返回对象
 */
interface GenUserVO {
  id?: number | string;
  username?: string;
  roleIds?: (number | undefined)[];
}

export type { GenUserVO, UserDTO, UserQuery, UserVO };

import type { PageQuery } from '@vben-core/typings';

import type { RoleVO } from './role';

/**
 * 用户返回对象
 */
interface UserVO {
  id: number | string;
  username: string;
  nickname: string;
  email: string;
  mobile: string;
  sex: string;
  avatar: string;
  status: string;
  roles: RoleVO[];
}

/** 用户信息 */
interface UserDTO {
  id: number | string;
  username: string;
  nickname: string;
  email: string;
  mobile: string;
  sex: string;
  avatar: string;
  status: string;
}

/**
 * 用户查询对象类型
 */
interface UserQuery extends PageQuery {
  username?: string;
  email?: string;
  mobile?: string;
  status?: string;
}

export type { UserDTO, UserQuery, UserVO };

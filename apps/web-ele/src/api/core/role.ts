import type { PageQuery, PageResult, RoleDTO } from '@vben/types';

import { requestClient } from '#/api/request';

/**
 * 获取用户信息
 */
export async function pageRoleListApi(data: PageQuery) {
  return requestClient.post<PageResult<RoleDTO[]>>(
    '/system/role/pageByQuery',
    data,
  );
}

/**
 * 获取用户信息
 */
export async function getRoleListApi(data: PageQuery) {
  return requestClient.post<RoleDTO[]>('/system/role/listByQuery', data);
}

/**
 * 新增用户
 */
export async function saveRoleApi(data: RoleDTO) {
  return requestClient.post<RoleDTO>('/system/role/save', data);
}

/**
 * 根据id查询
 */
export async function getRoleByIdApi(params: any) {
  return requestClient.get<RoleDTO>('/system/role/getById', { params });
}

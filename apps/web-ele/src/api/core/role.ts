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

/**
 * 根据ids删除
 */
export async function deleteRoleByIdsApi(params: any) {
  return requestClient.delete(`/system/role/${params?.ids}`, {});
}

/**
 * 修改状态
 */
export async function updateRoleStatusApi(data: any) {
  return requestClient.put(`/system/role/updateStatus`, { ...data });
}

/**
 * 授权
 */
export async function genAuthApi(data: any) {
  return requestClient.put(`/system/role/genAuth`, { ...data });
}

/**
 * 授权详情
 */
export async function genAuthDetailApi(id?: number) {
  return requestClient.get(`/system/role/genAuthDetail/${id}`);
}

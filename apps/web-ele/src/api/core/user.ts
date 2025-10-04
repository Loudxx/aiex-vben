import type { PageResult, UserDTO, UserQuery } from '@vben/types';

import { requestClient } from '#/api/request';

/**
 * 获取用户信息
 */
export async function getUserListApi(data: UserQuery) {
  return requestClient.post<PageResult<UserDTO>>(
    '/system/user/pageByQuery',
    data,
  );
}

/**
 * 新增用户
 */
export async function saveUserApi(data: UserDTO) {
  return requestClient.post<UserDTO>('/system/user/save', data);
}

/**
 * 根据id查询
 */
export async function getUserByIdApi(params: any) {
  return requestClient.get<UserDTO>(`/system/user/${params?.id}`, {});
}

/**
 * 根据ids删除
 */
export async function deleteUserByIdsApi(params: any) {
  return requestClient.delete(`/system/user/${params?.ids}`, {});
}

/**
 * 重置密码
 */
export async function resetUserPasswordApi(params: any) {
  return requestClient.put<UserDTO>(
    `/system/user/resetPassWord`,
    {},
    { params: { ...params } },
  );
}

/**
 * 修改状态
 */
export async function updateUserStatusApi(data: any) {
  return requestClient.put(`/system/user/updateStatus`, { ...data });
}

/**
 * 分配角色
 */
export async function genUserRoleApi(data: any) {
  return requestClient.put(`/system/user/genRole`, { ...data });
}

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
 * 根据id删除
 */
export async function deleteUserByIdApi(params: any) {
  return requestClient.delete(`/system/user/${params?.ids}`, {});
}

/**
 * 根据id查询
 */
export async function resetPasswordApi(params: any) {
  return requestClient.put<UserDTO>(
    `/system/user/resetPassWord`,
    {},
    { params: { ...params } },
  );
}

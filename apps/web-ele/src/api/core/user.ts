import type { UserInfo } from '@vben/types';

import { requestClient } from '#/api/request';

/**
 * 获取用户信息
 */
export async function getUserListApi(data) {
  return requestClient.post<UserInfo>('/system/user/pageByQuery', data);
}

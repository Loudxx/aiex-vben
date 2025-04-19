import type { RouteRecordStringComponent } from '@vben/types';

import { requestClient } from '#/api/request';

/**
 * 获取用户所有菜单
 */
export async function getMenuListApi() {
  return requestClient.get<RouteRecordStringComponent[]>('/menu/listByQuery');
}

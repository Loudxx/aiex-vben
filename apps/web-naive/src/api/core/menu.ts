import type { MenuDTO, MenuQuery } from '@vben/types';

import { requestClient } from '#/api/request';

/**
 * 获取用户所有菜单
 */
export async function getMenuTreeListApi(data: MenuQuery) {
  return requestClient.post<MenuDTO[]>('/system//menu/listTreeByQuery', data);
}

/**
 * 获取用户所有菜单
 */
export async function getMenuListApi(data: MenuQuery) {
  return requestClient.post<MenuDTO[]>('/system//menu/listByQuery', data);
}

/**
 * 新增用户
 */
export async function saveMenuApi(data: MenuDTO) {
  return requestClient.post<MenuDTO>('/system/menu/save', data);
}

/**
 * 根据id查询
 */
export async function getMenuByIdApi(params: any) {
  return requestClient.get<MenuDTO>('/system/menu/getById', { params });
}

/**
 * 根据ids删除
 */
export async function deleteMenuByIdsApi(params: any) {
  return requestClient.delete(`/system/menu/${params?.ids}`, {});
}

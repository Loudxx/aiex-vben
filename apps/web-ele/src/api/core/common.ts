import type { DictVO } from '@vben/types';

import { requestClient } from '#/api/request';

/**
 * 获取字典数据
 */
export async function getAllDictApi() {
  return requestClient.get<Map<string, DictVO[]>>('/system/common/getAllDict');
}

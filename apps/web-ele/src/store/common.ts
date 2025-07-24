import { defineStore } from 'pinia';

import { getAllDictApi } from '#/api';

export const useAuthStore = defineStore('common', () => {
  async function getAllDict() {
    try {
      await getAllDictApi();
    } catch {
      // 不做任何处理
    }
  }
  return {
    getAllDict,
  };
});

import type { DictVO } from '@vben/types';

import { ref } from 'vue';

import { defineStore } from 'pinia';

import { getAllDictApi } from '#/api';

export const useCommonStore = defineStore('common', () => {
  const dictList = ref<Map<string, DictVO[]>>();

  const getAllDict = async () => {
    const res = await getAllDictApi();
    dictList.value = new Map(Object.entries(res));
  };

  const getDictByName = (name: string) => {
    return dictList.value?.get(name);
  };

  const setDictList = (dict: Map<string, DictVO[]>) => {
    dictList.value = dict;
  };

  function $reset() {
    dictList.value = new Map<string, DictVO[]>();
  }

  return {
    getAllDict,
    getDictByName,
    setDictList,
    dictList,
    $reset,
  };
});

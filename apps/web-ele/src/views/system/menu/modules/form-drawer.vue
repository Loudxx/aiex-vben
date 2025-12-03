<script setup lang="ts">
import type { MenuDTO, MenuVO } from '@vben/types';

import { computed, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';
import { $t } from '@vben/locales';

import { ElMessage } from 'element-plus';

import { useVbenForm } from '#/adapter/form';
import { getMenuTreeListApi, saveMenuApi } from '#/api';

import { useFormSchema } from '../data';

const formData = ref<MenuVO>();

const [FormDrawer, formDrawerApi] = useVbenDrawer({
  async onConfirm() {
    const { valid } = await formApi.validate();
    if (!valid) return;
    const values = await formApi.getValues();
    formDrawerApi.lock();
    saveMenuApi(values)
      .then(() => {
        ElMessage.success('保存成功');
        formDrawerApi.close();
      })
      .catch(() => {
        formDrawerApi.unlock();
      });
  },
  onOpenChange(isOpen) {
    if (isOpen) {
      const data = formDrawerApi.getData<MenuVO>();
      formApi.resetForm();
      formData.value = {};
      if (data) {
        formData.value = data;
        formApi.setValues(data);
      }
    }
  },
});

const getMenuTreeList = async () => {
  const res = await getMenuTreeListApi({
    pageNumber: 0,
    pageSize: 10,
  });
  res.forEach((item: MenuDTO) => {
    if (item.meta) {
      item.meta.title = $t(item.meta?.title || '');
    }
    buildTreeData(item.children);
  });
  return res;
};

const buildTreeData = (treeData: MenuDTO[] | undefined) => {
  if (treeData) {
    treeData.forEach((item: MenuDTO) => {
      if (item.meta) {
        item.meta.title = $t(item.meta?.title || '');
      }
      buildTreeData(item.children);
    });
  }
};

const [Form, formApi] = useVbenForm({
  schema: useFormSchema(getMenuTreeList),
  showDefaultActions: false,
});

const getDrawerTitle = computed(() => {
  return formData.value?.id ? '编辑菜单' : '新增菜单';
});
</script>

<template>
  <FormDrawer :title="getDrawerTitle" class="w-[46%]">
    <Form />
  </FormDrawer>
</template>

<style lang="scss" scoped></style>

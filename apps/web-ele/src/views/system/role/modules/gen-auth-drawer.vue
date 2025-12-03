<script setup lang="ts">
import type { MenuDTO, RoleAuthVO, RoleVO } from '@vben/types';

import { ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';
import { $t } from '@vben/locales';

import { ElMessage } from 'element-plus';

import { useVbenForm } from '#/adapter/form';
import { genAuthApi, genAuthDetailApi, getMenuTreeListApi } from '#/api';

import { useAssignAuthFormSchema } from '../data';

const formData = ref<RoleAuthVO>();

const [FormDrawer, formDrawerApi] = useVbenDrawer({
  async onConfirm() {
    const { valid } = await formApi.validate();
    if (!valid) return;
    const values = await formApi.getValues();
    formDrawerApi.lock();
    genAuthApi(values)
      .then(() => {
        ElMessage.success('保存成功');
        formDrawerApi.close();
      })
      .catch(() => {
        formDrawerApi.unlock();
      });
  },
  async onOpenChange(isOpen) {
    if (isOpen) {
      const data = formDrawerApi.getData<RoleVO>();
      formApi.resetForm();
      formData.value = {};
      if (data) {
        const res = await genAuthDetailApi(data.id);
        formData.value = { id: data.id, menuIds: res };
        formApi.setValues({ id: data.id, menuIds: res });
      }
    }
  },
});

const getMenuTreeList = async () => {
  const res = await getMenuTreeListApi({
    pageNumber: 0,
    pageSize: 10,
  });
  res.forEach((item) => {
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
  schema: useAssignAuthFormSchema(getMenuTreeList),
  showDefaultActions: false,
});
</script>

<template>
  <FormDrawer title="分配权限">
    <Form />
  </FormDrawer>
</template>

<style lang="scss" scoped></style>

<script setup lang="ts">
import type { RoleAuthVO, RoleVO } from '@vben/types';

import { ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { useMessage } from 'naive-ui';

import { useVbenForm } from '#/adapter/form';
import { genAuthApi, genAuthDetailApi } from '#/api';

import { useAssignAuthFormSchema } from '../data';

const formData = ref<RoleAuthVO>();
const message = useMessage();

const [FormDrawer, formDrawerApi] = useVbenDrawer({
  async onConfirm() {
    const { valid } = await formApi.validate();
    if (!valid) return;
    const values = await formApi.getValues();
    formDrawerApi.lock();
    genAuthApi(values)
      .then(() => {
        message.success('保存成功');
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

const [Form, formApi] = useVbenForm({
  schema: useAssignAuthFormSchema(),
  showDefaultActions: false,
});
</script>

<template>
  <FormDrawer title="分配权限">
    <Form />
  </FormDrawer>
</template>

<style lang="scss" scoped></style>

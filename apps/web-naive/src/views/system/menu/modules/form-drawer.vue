<script setup lang="ts">
import type { MenuVO } from '@vben/types';

import { computed, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { useMessage } from 'naive-ui';

import { useVbenForm } from '#/adapter/form';
import { saveMenuApi } from '#/api';

import { useFormSchema } from '../data';

const formData = ref<MenuVO>();
const message = useMessage();

const [FormDrawer, formDrawerApi] = useVbenDrawer({
  async onConfirm() {
    const { valid } = await formApi.validate();
    if (!valid) return;
    const values = await formApi.getValues();
    formDrawerApi.lock();
    saveMenuApi(values)
      .then(() => {
        message.success('保存成功');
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

const [Form, formApi] = useVbenForm({
  schema: useFormSchema(),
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

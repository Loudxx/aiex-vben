<script setup lang="ts">
import type { RoleVO } from '@vben/types';

import { ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { useVbenForm } from '#/adapter/form';
import { useCommonStore } from '#/store';

import { useDetailFormSchema } from '../data';

const formData = ref<RoleVO>();

const [FormDrawer, formDrawerApi] = useVbenDrawer({
  onOpenChange(isOpen) {
    if (isOpen) {
      const data = formDrawerApi.getData<RoleVO>();
      formApi.resetForm();
      if (data) {
        formData.value = data;
        formApi.setValues({ content: { ...data } });
      }
    }
  },
});

const { getDictByName } = useCommonStore();

const getUserStatusOptions = () => {
  return getDictByName('system.UserStatus');
};

const [Form, formApi] = useVbenForm({
  schema: useDetailFormSchema(getUserStatusOptions),
  showDefaultActions: false,
});
</script>

<template>
  <FormDrawer title="角色详情" :footer="false">
    <Form />
  </FormDrawer>
</template>

<style lang="scss" scoped></style>

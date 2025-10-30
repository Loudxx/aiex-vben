<script setup lang="ts">
import type { UserVO } from '@vben/types';

import { ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { useVbenForm } from '#/adapter/form';

import { useDetailFormSchema } from '../data';

const formData = ref<UserVO>();

const [FormDrawer, formDrawerApi] = useVbenDrawer({
  onOpenChange(isOpen) {
    if (isOpen) {
      const data = formDrawerApi.getData<UserVO>();
      formApi.resetForm();
      if (data) {
        formData.value = data;
        formApi.setValues({ content: { ...data } });
      }
    }
  },
});

const [Form, formApi] = useVbenForm({
  schema: useDetailFormSchema(),
  showDefaultActions: false,
});
</script>

<template>
  <FormDrawer title="用户详情" :footer="false">
    <Form />
  </FormDrawer>
</template>

<style lang="scss" scoped></style>

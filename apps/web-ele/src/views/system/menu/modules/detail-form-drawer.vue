<script setup lang="ts">
import type { MenuVO } from '@vben/types';

import { ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { useVbenForm } from '#/adapter/form';
import { $t } from '#/locales';
import { useCommonStore } from '#/store';

import { useDetailFormSchema } from '../data';

const formData = ref<MenuVO>();

const [FormDrawer, formDrawerApi] = useVbenDrawer({
  onOpenChange(isOpen) {
    if (isOpen) {
      const data = formDrawerApi.getData<MenuVO>();
      formApi.resetForm();
      if (data) {
        formData.value = data;
        formApi.setValues({
          content: {
            ...data,
            meta: { ...data.meta, title: $t(data.meta?.title || '') },
          },
        });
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
  <FormDrawer title="菜单详情" :footer="false">
    <Form />
  </FormDrawer>
</template>

<style lang="scss" scoped></style>

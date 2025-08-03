<script setup lang="ts">
import type { Recordable, UserDTO, UserVO } from '@vben/types';

import { computed, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { useVbenForm } from '#/adapter/form';
import { saveUserApi } from '#/api';
import { useCommonStore } from '#/store';

import { useFormSchema } from '../data';

const emits = defineEmits(['success']);

const formData = ref<UserVO>();

const [FormDrawer, formDrawerApi] = useVbenDrawer({
  async onConfirm() {
    const { valid } = await formApi.validate();
    if (!valid) return;
    const values = await formApi.getValues();
    formDrawerApi.lock();
    saveUser(values)
      .then(() => {
        emits('success');
        formDrawerApi.close();
      })
      .catch(() => {
        formDrawerApi.unlock();
      });
  },
  onOpenChange(isOpen) {
    if (isOpen) {
      const data = formDrawerApi.getData<UserVO>();
      formApi.resetForm();
      if (data) {
        formData.value = data;
        formApi.setValues(data);
      }
    }
  },
});

const { getDictByName } = useCommonStore();

const getSexOptions = () => {
  return getDictByName('system.Sex');
};

const getUserStatusOptions = () => {
  return getDictByName('system.UserStatus');
};

const [Form, formApi] = useVbenForm({
  schema: useFormSchema(getSexOptions, getUserStatusOptions),
  showDefaultActions: false,
});

const getDrawerTitle = computed(() => {
  return formData.value?.id ? '编辑用户' : '新增用户';
});

const saveUser = (user: Recordable<any> | UserDTO) => {
  return saveUserApi(user);
};
</script>

<template>
  <FormDrawer :title="getDrawerTitle">
    <Form />
  </FormDrawer>
</template>

<style lang="scss" scoped></style>

<script setup lang="ts">
import { useVbenDrawer } from '@vben/common-ui';

import { useVbenForm } from '#/adapter/form';
import { useCommonStore } from '#/store';

import { useFormSchema } from '../data';

const [FormDrawer] = useVbenDrawer({});

const { getDictByName } = useCommonStore();

const getSexOptions = () => {
  return getDictByName('system.SexEnum');
};

const getUserStatusOptions = () => {
  return getDictByName('system.UserStatusEnum');
};

const [Form] = useVbenForm({
  schema: useFormSchema(getSexOptions, getUserStatusOptions),
  showDefaultActions: false,
});
</script>

<template>
  <FormDrawer>
    <Form />
  </FormDrawer>
</template>

<style lang="scss" scoped></style>

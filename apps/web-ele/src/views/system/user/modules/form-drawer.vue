<script setup lang="ts">
import { useVbenDrawer } from '@vben/common-ui';

import { useVbenForm } from '#/adapter/form';

import { useFormSchema } from '../data';

const [FormDrawer] = useVbenDrawer({});

const [Form] = useVbenForm({
  schema: useFormSchema(),
  showDefaultActions: false,
});
</script>

<template>
  <FormDrawer>
    <Form />
  </FormDrawer>
</template>

<style lang="scss" scoped></style>

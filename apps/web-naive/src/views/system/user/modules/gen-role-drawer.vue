<script setup lang="ts">
import type { UserVO } from '@vben/types';

import { useVbenDrawer } from '@vben/common-ui';

import { useMessage } from 'naive-ui';

import { useVbenForm } from '#/adapter/form';
import { genUserRoleApi, getRoleListApi, getUserByIdApi } from '#/api';

import { useAssignRoleFormSchema } from '../data';

const message = useMessage();

const [FormDrawer, formDrawerApi] = useVbenDrawer({
  async onConfirm() {
    const { valid } = await formApi.validate();
    if (!valid) return;
    const values = await formApi.getValues();
    formDrawerApi.lock();
    genUserRoleApi(values)
      .then(() => {
        formDrawerApi.close();
        message.success('分配角色成功');
      })
      .catch(() => {
        formDrawerApi.unlock();
      });
  },
  async onOpenChange(isOpen) {
    if (isOpen) {
      const data = formDrawerApi.getData<UserVO>();
      formApi.resetForm();
      if (data) {
        const user = await getUserByIdApi({ id: data.id });
        const roleIds = user.roles?.map((item) => item.id);
        await formApi.setValues({
          id: user.id,
          username: user.username,
          roleIds,
        });
      }
    }
  },
});

const [Form, formApi] = useVbenForm({
  schema: useAssignRoleFormSchema(getRoleListApi),
  showDefaultActions: false,
});
</script>

<template>
  <FormDrawer title="分配角色">
    <Form />
  </FormDrawer>
</template>

<style lang="scss" scoped></style>

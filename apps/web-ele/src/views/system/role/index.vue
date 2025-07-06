<script setup lang="ts">
import type { VxeTableGridOptions } from '@vben/plugins/vxe-table';
import type { UserDTO } from '@vben/types';

import { Page } from '@vben/common-ui';
import { useVbenVxeGrid } from '@vben/plugins/vxe-table';

import { getUserListApi } from '#/api';

import { useGridColumns, useGridFormSchema } from '../user/data';

const [Grid] = useVbenVxeGrid({
  formOptions: {
    schema: useGridFormSchema(),
  },
  gridOptions: {
    columns: useGridColumns(),
    height: 'auto',
    keepSource: true,
    proxyConfig: {
      ajax: {
        query: async ({ page }, formValues) => {
          const res = await getUserListApi({
            pageNo: page.currentPage,
            pageSize: page.pageSize,
            ...formValues,
          });
          return res.list;
        },
      },
    },
    rowConfig: {
      keyField: 'id',
    },
    toolbarConfig: {
      refresh: { code: 'query' },
      search: true,
    },
  } as VxeTableGridOptions<UserDTO>,
});
</script>

<template>
  <Page auto-content-height>
    <Grid table-title="用户列表" />
  </Page>
</template>

<style lang="scss" scoped></style>

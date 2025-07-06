<script lang="ts" setup>
import type { UserDTO } from '@vben/types';

import type { VxeTableGridOptions } from '#/adapter/vxe-table';

import { Page } from '@vben/common-ui';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getUserListApi } from '#/api';

import { useGridColumns, useGridFormSchema } from './data';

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
          return res;
        },
      },
    },
    rowConfig: {
      keyField: 'id',
    },
    toolbarConfig: {
      refresh: { code: 'query' },
      search: true,
      slots: {
        buttons: 'toolbarButtons',
      },
    },
  } as VxeTableGridOptions<UserDTO>,
});
</script>
<template>
  <Page auto-content-height>
    <Grid table-title="用户列表">
      <template #toolbar-tools> </template>
    </Grid>
  </Page>
</template>

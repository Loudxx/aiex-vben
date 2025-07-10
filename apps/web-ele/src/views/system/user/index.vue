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
      buttons: [
        { name: '新增', code: 'myAdd', status: 'primary' },
        { name: '删除', code: 'myDel', status: 'error' },
        { name: '保存', code: 'mySave', status: 'success' },
      ],
      tools: [
        { name: '新增', code: 'add', status: 'primary' },
        { name: '删除', code: 'del', status: 'error' },
        { name: '保存', code: 'save', status: 'success' },
      ],
    },
  } as VxeTableGridOptions<UserDTO>,
});
</script>
<template>
  <Page auto-content-height>
    <Grid />
  </Page>
</template>

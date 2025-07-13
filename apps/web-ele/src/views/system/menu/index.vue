<script lang="ts" setup>
import type { UserDTO } from '@vben/types';

import type { VxeTableGridOptions } from '#/adapter/vxe-table';

import { Page } from '@vben/common-ui';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getMenuListApi } from '#/api';

import { useGridColumns, useGridFormSchema } from './data';

const [Grid] = useVbenVxeGrid({
  formOptions: {
    schema: useGridFormSchema(),
  },
  gridOptions: {
    columns: useGridColumns(),
    height: 'auto',
    keepSource: true,
    pagerConfig: {
      enabled: false,
    },
    proxyConfig: {
      ajax: {
        query: async (_params, formValues) => {
          const res = await getMenuListApi({
            ...formValues,
          });
          return res;
        },
      },
    },
    treeConfig: {
      parentField: 'parentId',
      rowField: 'id',
      transform: true,
      reserve: true,
    },
    toolbarConfig: {
      refresh: { code: 'query' },
      search: true,
      tools: [
        { name: '新增', code: 'add', status: 'primary' },
        { name: '删除', code: 'del', status: 'error' },
      ],
    },
  } as VxeTableGridOptions<UserDTO>,
});
</script>
<template>
  <Page auto-content-height>
    <Grid table-title="菜单列表" />
  </Page>
</template>

<script lang="ts" setup>
import type { MenuDTO, MenuVO } from '@vben/types';

import type {
  VxeGridListeners,
  VxeTableGridOptions,
} from '#/adapter/vxe-table';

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
  } as VxeTableGridOptions<MenuDTO>,
  gridEvents: {
    toolbarToolClick: ({ code }) => {
      switch (code) {
        case 'add': {
          showAdd();
          break;
        }
        case 'del': {
          onBatchDel();
          break;
        }
      }
    },
  } as VxeGridListeners<MenuVO>,
});

function showAdd() {
  throw new Error('Function not implemented.');
}

function onBatchDel() {
  throw new Error('Function not implemented.');
}
</script>
<template>
  <Page auto-content-height>
    <Grid table-title="权限列表" />
  </Page>
</template>

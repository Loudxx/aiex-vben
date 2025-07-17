<script lang="ts" setup>
import type { UserDTO } from '@vben/types';

import type {
  VxeGridListeners,
  VxeTableGridOptions,
} from '#/adapter/vxe-table';

import { Page, useVbenDrawer } from '@vben/common-ui';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getUserListApi } from '#/api';

import { useGridColumns, useGridFormSchema } from './data';
import formDrawer from './modules/form-drawer.vue';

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
      tools: [
        { name: '新增', code: 'add', status: 'primary' },
        { name: '删除', code: 'del', status: 'error' },
      ],
    },
  } as VxeTableGridOptions<UserDTO>,
  gridEvents: {
    toolbarToolClick: ({ code }) => {
      switch (code) {
        case 'add': {
          showAdd();
          break;
        }
        case 'del': {
          showDel();
          break;
        }
      }
    },
    // custom: ({ code }) => {
    //   switch (code) {
    //     case 'del': {
    //       showDel();
    //       break;
    //     }
    //     case 'edit': {
    //       showEdit();
    //       break;
    //     }
    //   }
    // },
  } as VxeGridListeners,
});

const [FormDrawer, formDrawerApi] = useVbenDrawer({
  connectedComponent: formDrawer,
});

const showAdd = () => {
  formDrawerApi.open();
};
const showDel = () => {};

// const showEdit = () => {
//   formDrawerApi.open();s
// };
</script>
<template>
  <Page auto-content-height>
    <FormDrawer />
    <Grid table-title="用户列表" />
  </Page>
</template>

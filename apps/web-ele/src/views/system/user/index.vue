<script lang="ts" setup>
import type { UserVO } from '@vben/types';

import type {
  VxeGridListeners,
  VxeTableGridOptions,
} from '#/adapter/vxe-table';

import { Page, useVbenDrawer } from '@vben/common-ui';

import { ElMessage, ElMessageBox } from 'element-plus';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteUserByIdsApi,
  getUserListApi,
  resetUserPasswordApi,
  updateUserStatusApi,
} from '#/api';

import { useGridColumns, useGridFormSchema } from './data';
import detailFormDrawer from './modules/detail-form-drawer.vue';
import formDrawer from './modules/form-drawer.vue';
import genRoleDrawer from './modules/gen-role-drawer.vue';

const [FormDrawer, formDrawerApi] = useVbenDrawer({
  connectedComponent: formDrawer,
});

const [GenRoleDrawer, genRoleDrawerApi] = useVbenDrawer({
  connectedComponent: genRoleDrawer,
});

const [DetailFormDrawer, detailFormDrawerApi] = useVbenDrawer({
  connectedComponent: detailFormDrawer,
});

const showAdd = () => {
  formDrawerApi.setData({});
  formDrawerApi.open();
};

const showForm = (params: any) => {
  formDrawerApi.setData(params.row).open();
};

const showDetailForm = (params: any) => {
  detailFormDrawerApi.setData(params.row).open();
};

const showGenRole = (id: Number, name: string) => {
  genRoleDrawerApi.setData({ id, name });
  genRoleDrawerApi.open();
};

const showResetPassword = (id: Number) => {
  ElMessageBox.confirm('请确认是否重置密码?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      await resetUserPasswordApi({ id });
      gridApi.query();
      ElMessage({
        type: 'success',
        message: '重置密码成功, 新密码默认为123456',
      });
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '取消重置密码',
      });
    });
};

const onDel = (id: Number) => {
  ElMessageBox.confirm('请确认是否删除当前行数据?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      await deleteUserByIdsApi({ ids: [id] });
      gridApi.query();
      ElMessage({
        type: 'success',
        message: '删除成功',
      });
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '取消删除',
      });
    });
};

const onBatchDel = () => {
  ElMessageBox.confirm('请确认是否删除当前选中数据?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      const records = gridApi.grid.getCheckboxRecords();
      const ids = records.map((item) => item.id);
      await deleteUserByIdsApi({ ids });
      gridApi.query();
      ElMessage({
        type: 'success',
        message: '删除成功',
      });
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '取消删除',
      });
    });
};

const onStatusChange = async (newVal: Number, row: UserVO) => {
  await updateUserStatusApi({ userId: row.id, status: newVal });
};

const [Grid, gridApi] = useVbenVxeGrid({
  formOptions: {
    schema: useGridFormSchema(),
  },
  gridOptions: {
    columns: useGridColumns(
      showForm,
      onStatusChange,
      onDel,
      showGenRole,
      showResetPassword,
      showDetailForm,
    ),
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
  } as VxeTableGridOptions<UserVO>,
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
  } as VxeGridListeners<UserVO>,
});
</script>
<template>
  <Page auto-content-height>
    <Grid table-title="用户列表" />
    <DetailFormDrawer />
    <FormDrawer />
    <GenRoleDrawer />
  </Page>
</template>

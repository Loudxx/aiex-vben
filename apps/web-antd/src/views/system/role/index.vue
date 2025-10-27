<script lang="ts" setup>
import type { RoleVO, UserDTO } from '@vben/types';

import type {
  VxeGridListeners,
  VxeTableGridOptions,
} from '#/adapter/vxe-table';

import { Page, useVbenDrawer } from '@vben/common-ui';

import { ElMessage, ElMessageBox } from 'element-plus';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteRoleByIdsApi,
  pageRoleListApi,
  updateRoleStatusApi,
} from '#/api';

import { useGridColumns, useGridFormSchema } from './data';
import detailFormDrawer from './modules/detail-form-drawer.vue';
import formDrawer from './modules/form-drawer.vue';
import genAuthDrawer from './modules/gen-auth-drawer.vue';

const [FormDrawer, formDrawerApi] = useVbenDrawer({
  connectedComponent: formDrawer,
});

const [DetailFormDrawer, detailFormDrawerApi] = useVbenDrawer({
  connectedComponent: detailFormDrawer,
});

const [GenAuthDrawer, genAuthDrawerApi] = useVbenDrawer({
  connectedComponent: genAuthDrawer,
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

const showGenAuthForm = (params: any) => {
  genAuthDrawerApi.setData(params.row).open();
};

const onDel = (id: Number) => {
  ElMessageBox.confirm('请确认是否删除当前行数据?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      await deleteRoleByIdsApi({ ids: [id] });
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
      await deleteRoleByIdsApi({ ids });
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

const onStatusChange = async (newVal: Number, row: RoleVO) => {
  await updateRoleStatusApi({ roleId: row.id, status: newVal });
};

const [Grid, gridApi] = useVbenVxeGrid({
  formOptions: {
    schema: useGridFormSchema(),
  },
  gridOptions: {
    columns: useGridColumns(
      showForm,
      onDel,
      showDetailForm,
      onStatusChange,
      showGenAuthForm,
    ),
    height: 'auto',
    keepSource: true,
    proxyConfig: {
      ajax: {
        query: async ({ page }, formValues) => {
          const res = await pageRoleListApi({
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
          onBatchDel();
          break;
        }
      }
    },
  } as VxeGridListeners<RoleVO>,
});
</script>
<template>
  <Page auto-content-height>
    <Grid table-title="角色列表" />
    <DetailFormDrawer />
    <FormDrawer />
    <GenAuthDrawer />
  </Page>
</template>

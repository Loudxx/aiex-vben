<script lang="ts" setup>
import type { MenuDTO, MenuVO } from '@vben/types';

import type {
  VxeGridListeners,
  VxeTableGridOptions,
} from '#/adapter/vxe-table';

import { Page, useVbenDrawer } from '@vben/common-ui';
import { IconifyIcon } from '@vben/icons';

import { MenuBadge } from '@vben-core/menu-ui';

import { ElMessage, ElMessageBox } from 'element-plus';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteMenuByIdsApi, getMenuListApi } from '#/api';
import { $t } from '#/locales';

import { useGridColumns, useGridFormSchema } from './data';
import detailFormDrawer from './modules/detail-form-drawer.vue';
import formDrawer from './modules/form-drawer.vue';

const [FormDrawer, formDrawerApi] = useVbenDrawer({
  connectedComponent: formDrawer,
});

const [DetailFormDrawer, detailFormDrawerApi] = useVbenDrawer({
  connectedComponent: detailFormDrawer,
});

const showAdd = () => {
  formDrawerApi.setData({});
  formDrawerApi.open();
};

const showAddSubMenu = (params: any) => {
  formDrawerApi.setData({ parentId: params.row.id });
  formDrawerApi.open();
};

const showForm = (params: any) => {
  formDrawerApi.setData(params.row).open();
};

const showDetailForm = (params: any) => {
  detailFormDrawerApi.setData(params.row).open();
};

const onDel = (id: Number) => {
  ElMessageBox.confirm('请确认是否删除当前行数据?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      await deleteMenuByIdsApi({ ids: [id] });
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
      await deleteMenuByIdsApi({ ids });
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

const [Grid, gridApi] = useVbenVxeGrid({
  formOptions: {
    schema: useGridFormSchema(),
  },
  gridOptions: {
    columns: useGridColumns(showForm, showDetailForm, onDel, showAddSubMenu),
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
          return res.map((item) => {
            return { ...item, title: $t(item?.meta?.title || '') };
          });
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
</script>
<template>
  <Page auto-content-height>
    <Grid table-title="权限列表">
      <template #title="{ row }">
        <div class="flex w-full items-center gap-1">
          <div class="size-5 flex-shrink-0">
            <IconifyIcon
              v-if="row.type === 'button'"
              icon="carbon:security"
              class="size-full"
            />
            <IconifyIcon
              v-else-if="row.meta?.icon"
              :icon="row.meta?.icon || 'carbon:circle-dash'"
              class="size-full"
            />
          </div>
          <span class="flex-auto">{{ $t(row.meta?.title) }}</span>
          <div class="items-center justify-end"></div>
        </div>
        <MenuBadge
          v-if="row.meta?.badgeType"
          class="menu-badge"
          :badge="row.meta.badge"
          :badge-type="row.meta.badgeType"
          :badge-variants="row.meta.badgeVariants"
        />
      </template>
    </Grid>
    <FormDrawer />
    <DetailFormDrawer />
  </Page>
</template>

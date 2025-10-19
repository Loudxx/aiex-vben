<script lang="ts" setup>
import type { MenuDTO, MenuVO } from '@vben/types';

import type {
  VxeGridListeners,
  VxeTableGridOptions,
} from '#/adapter/vxe-table';

import { Page, useVbenDrawer } from '@vben/common-ui';
import { IconifyIcon } from '@vben/icons';

import { MenuBadge } from '@vben-core/menu-ui';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getMenuListApi } from '#/api';
import { $t } from '#/locales';

import { useGridColumns, useGridFormSchema } from './data';
import formDrawer from './modules/form-drawer.vue';

const [FormDrawer, formDrawerApi] = useVbenDrawer({
  connectedComponent: formDrawer,
});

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

function showAdd() {
  formDrawerApi.open();
}

function onBatchDel() {
  throw new Error('Function not implemented.');
}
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
  </Page>
</template>

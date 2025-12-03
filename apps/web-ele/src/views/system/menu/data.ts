import type { DictVO, MenuDTO, Recordable } from '@vben/types';

import type { VbenFormSchema } from '#/adapter/form';
import type { VxeTableGridOptions } from '#/adapter/vxe-table';

import { h, ref } from 'vue';

import { IconifyIcon } from '@vben/icons';
import { $te } from '@vben/locales';
import { getPopupContainer } from '@vben/utils';

import { z } from '#/adapter/form';
import { $t } from '#/locales';
import { componentKeys } from '#/router/routes';

const titleSuffix = ref<string>();

/** 徽标颜色集合 */
export const BadgeVariants = [
  'default',
  'destructive',
  'primary',
  'success',
  'warning',
] as const;

export function getMenuTypeOptions() {
  return [
    {
      color: 'processing',
      label: $t('system.menu.typeCatalog'),
      value: 'catalog',
    },
    { color: 'default', label: $t('system.menu.typeMenu'), value: 'menu' },
    { color: 'error', label: $t('system.menu.typeButton'), value: 'button' },
    {
      color: 'success',
      label: $t('system.menu.typeEmbedded'),
      value: 'embedded',
    },
    { color: 'warning', label: $t('system.menu.typeLink'), value: 'link' },
  ];
}

/** 新增/修改的表单 */
export function useFormSchema(
  getMenuTreeList: () => Promise<MenuDTO[]>,
): VbenFormSchema[] {
  return [
    {
      fieldName: 'id',
      component: 'Input',
      dependencies: {
        triggerFields: [''],
        show: () => false,
      },
    },
    {
      component: 'RadioGroup',
      componentProps: {
        buttonStyle: 'solid',
        options: getMenuTypeOptions(),
        optionType: 'button',
      },
      defaultValue: 'menu',
      fieldName: 'type',
      formItemClass: 'col-span-2 md:col-span-2',
      label: $t('system.menu.type'),
    },
    {
      component: 'Input',
      fieldName: 'name',
      label: $t('system.menu.menuName'),
      rules: z
        .string()
        .min(2, $t('ui.formRules.minLength', [$t('system.menu.menuName'), 2]))
        .max(
          30,
          $t('ui.formRules.maxLength', [$t('system.menu.menuName'), 30]),
        ),
      // .refine(
      //   async (value: string) => {
      //     return !(await isMenuNameExists(value, formData.value?.id));
      //   },
      //   (value) => ({
      //     message: $t('ui.formRules.alreadyExists', [
      //       $t('system.menu.menuName'),
      //       value,
      //     ]),
      //   }),
      // ),
    },
    {
      component: 'ApiTreeSelect',
      componentProps: {
        api: getMenuTreeList,
        class: 'w-full',
        filterTreeNode(input: string, node: Recordable<any>) {
          if (!input || input.length === 0) {
            return true;
          }
          const title: string = node.meta?.title ?? '';
          if (!title) return false;
          return title.includes(input) || $t(title).includes(input);
        },
        getPopupContainer,
        labelField: 'meta.title',
        showSearch: true,
        treeDefaultExpandAll: true,
        valueField: 'id',
        childrenField: 'children',
        checkStrictly: true,
      },
      fieldName: 'parentId',
      label: $t('system.menu.parent'),
      renderComponentContent() {
        return {
          title({ label, meta }: { label: string; meta: Recordable<any> }) {
            const coms = [];
            if (!label) return '';
            if (meta?.icon) {
              coms.push(h(IconifyIcon, { class: 'size-4', icon: meta.icon }));
            }
            coms.push(h('span', { class: '' }, $t(label || '')));
            return h('div', { class: 'flex items-center gap-1' }, coms);
          },
        };
      },
    },
    {
      component: 'Input',
      componentProps() {
        // 不需要处理多语言时就无需这么做
        return {
          addonAfter: titleSuffix.value,
          onChange({ target: { value } }) {
            titleSuffix.value = value && $te(value) ? $t(value) : undefined;
          },
        };
      },
      fieldName: 'meta.title',
      label: $t('system.menu.menuTitle'),
      rules: 'required',
    },
    {
      component: 'Input',
      dependencies: {
        show: (values) => {
          return ['catalog', 'embedded', 'menu'].includes(values.type);
        },
        triggerFields: ['type'],
      },
      fieldName: 'path',
      label: $t('system.menu.path'),
      rules: z
        .string()
        .min(2, $t('ui.formRules.minLength', [$t('system.menu.path'), 2]))
        .max(100, $t('ui.formRules.maxLength', [$t('system.menu.path'), 100]))
        .refine(
          (value: string) => {
            return value.startsWith('/');
          },
          $t('ui.formRules.startWith', [$t('system.menu.path'), '/']),
        ),
      // .refine(
      //   async (value: string) => {
      //     return !(await isMenuPathExists(value, formData.value?.id));
      //   },
      //   (value) => ({
      //     message: $t('ui.formRules.alreadyExists', [
      //       $t('system.menu.path'),
      //       value,
      //     ]),
      //   }),
      // ),
    },
    {
      component: 'Input',
      dependencies: {
        show: (values) => {
          return ['embedded', 'menu'].includes(values.type);
        },
        triggerFields: ['type'],
      },
      fieldName: 'activePath',
      help: $t('system.menu.activePathHelp'),
      label: $t('system.menu.activePath'),
      rules: z
        .string()
        .min(2, $t('ui.formRules.minLength', [$t('system.menu.path'), 2]))
        .max(100, $t('ui.formRules.maxLength', [$t('system.menu.path'), 100]))
        .refine(
          (value: string) => {
            return value.startsWith('/');
          },
          $t('ui.formRules.startWith', [$t('system.menu.path'), '/']),
        ),
      // .refine(async (value: string) => {
      //   return await isMenuPathExists(value, formData.value?.id);
      // }, $t('system.menu.activePathMustExist'))
      // .optional(),
    },
    {
      component: 'IconPicker',
      componentProps: {
        prefix: 'carbon',
      },
      dependencies: {
        show: (values) => {
          return ['catalog', 'embedded', 'link', 'menu'].includes(values.type);
        },
        triggerFields: ['type'],
      },
      fieldName: 'meta.icon',
      label: $t('system.menu.icon'),
    },
    {
      component: 'IconPicker',
      componentProps: {
        prefix: 'carbon',
      },
      dependencies: {
        show: (values) => {
          return ['catalog', 'embedded', 'menu'].includes(values.type);
        },
        triggerFields: ['type'],
      },
      fieldName: 'meta.activeIcon',
      label: $t('system.menu.activeIcon'),
    },
    {
      component: 'AutoComplete',
      componentProps: {
        allowClear: true,
        class: 'w-full',
        fetchSuggestions(queryString: string, cb: any) {
          const createFilter = (queryString: string) => {
            return (restaurant: string) => {
              return (
                restaurant.toLowerCase().indexOf(queryString.toLowerCase()) ===
                0
              );
            };
          };
          const results = queryString
            ? componentKeys.filter(createFilter(queryString)).map((item) => {
                return { value: item };
              })
            : componentKeys.map((item) => {
                return { value: item };
              });
          // call callback function to return suggestions
          cb(results);
        },
      },
      dependencies: {
        rules: (values) => {
          return values.type === 'menu' ? 'required' : null;
        },
        show: (values) => {
          return values.type === 'menu';
        },
        triggerFields: ['type'],
      },
      fieldName: 'component',
      label: $t('system.menu.component'),
    },
    {
      component: 'Input',
      dependencies: {
        show: (values) => {
          return ['embedded', 'link'].includes(values.type);
        },
        triggerFields: ['type'],
      },
      fieldName: 'linkSrc',
      label: $t('system.menu.linkSrc'),
      rules: z.string().url($t('ui.formRules.invalidURL')),
    },
    {
      component: 'Input',
      dependencies: {
        rules: (values) => {
          return values.type === 'button' ? 'required' : null;
        },
        show: (values) => {
          return ['button', 'catalog', 'embedded', 'menu'].includes(
            values.type,
          );
        },
        triggerFields: ['type'],
      },
      fieldName: 'authCode',
      label: $t('system.menu.authCode'),
    },
    {
      component: 'RadioGroup',
      componentProps: {
        buttonStyle: 'solid',
        options: [
          { label: $t('common.enabled'), value: 1 },
          { label: $t('common.disabled'), value: 0 },
        ],
        optionType: 'button',
      },
      defaultValue: 1,
      fieldName: 'status',
      label: $t('system.menu.status'),
    },
    {
      component: 'Select',
      componentProps: {
        allowClear: true,
        class: 'w-full',
        options: [
          { label: $t('system.menu.badgeType.dot'), value: 'dot' },
          { label: $t('system.menu.badgeType.normal'), value: 'normal' },
        ],
      },
      dependencies: {
        show: (values) => {
          return values.type !== 'button';
        },
        triggerFields: ['type'],
      },
      fieldName: 'meta.badgeType',
      label: $t('system.menu.badgeType.title'),
    },
    {
      component: 'Input',
      componentProps: (values) => {
        return {
          allowClear: true,
          class: 'w-full',
          disabled: values.meta?.badgeType !== 'normal',
        };
      },
      dependencies: {
        show: (values) => {
          return values.type !== 'button';
        },
        triggerFields: ['type'],
      },
      fieldName: 'meta.badge',
      label: $t('system.menu.badge'),
    },
    {
      component: 'Select',
      componentProps: {
        allowClear: true,
        class: 'w-full',
        options: BadgeVariants.map((v) => ({
          label: v,
          value: v,
        })),
      },
      dependencies: {
        show: (values) => {
          return values.type !== 'button';
        },
        triggerFields: ['type'],
      },
      fieldName: 'meta.badgeVariants',
      label: $t('system.menu.badgeVariants'),
    },
    {
      component: 'Divider',
      dependencies: {
        show: (values) => {
          return !['button', 'link'].includes(values.type);
        },
        triggerFields: ['type'],
      },
      fieldName: 'divider1',
      formItemClass: 'col-span-2 md:col-span-2 pb-0',
      hideLabel: true,
      renderComponentContent() {
        return {
          default: () => $t('system.menu.advancedSettings'),
        };
      },
    },
    {
      component: 'Checkbox',
      dependencies: {
        show: (values) => {
          return ['menu'].includes(values.type);
        },
        triggerFields: ['type'],
      },
      fieldName: 'meta.keepAlive',
      renderComponentContent() {
        return {
          default: () => $t('system.menu.keepAlive'),
        };
      },
    },
    {
      component: 'Checkbox',
      dependencies: {
        show: (values) => {
          return ['embedded', 'menu'].includes(values.type);
        },
        triggerFields: ['type'],
      },
      fieldName: 'meta.affixTab',
      renderComponentContent() {
        return {
          default: () => $t('system.menu.affixTab'),
        };
      },
    },
    {
      component: 'Checkbox',
      dependencies: {
        show: (values) => {
          return !['button'].includes(values.type);
        },
        triggerFields: ['type'],
      },
      fieldName: 'meta.hideInMenu',
      renderComponentContent() {
        return {
          default: () => $t('system.menu.hideInMenu'),
        };
      },
    },
    {
      component: 'Checkbox',
      dependencies: {
        show: (values) => {
          return ['catalog', 'menu'].includes(values.type);
        },
        triggerFields: ['type'],
      },
      fieldName: 'meta.hideChildrenInMenu',
      renderComponentContent() {
        return {
          default: () => $t('system.menu.hideChildrenInMenu'),
        };
      },
    },
    {
      component: 'Checkbox',
      dependencies: {
        show: (values) => {
          return !['button', 'link'].includes(values.type);
        },
        triggerFields: ['type'],
      },
      fieldName: 'meta.hideInBreadcrumb',
      renderComponentContent() {
        return {
          default: () => $t('system.menu.hideInBreadcrumb'),
        };
      },
    },
    {
      component: 'Checkbox',
      dependencies: {
        show: (values) => {
          return !['button', 'link'].includes(values.type);
        },
        triggerFields: ['type'],
      },
      fieldName: 'meta.hideInTab',
      renderComponentContent() {
        return {
          default: () => $t('system.menu.hideInTab'),
        };
      },
    },
  ];
}

/** 列表的搜索表单 */
export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      fieldName: 'title',
      label: '菜单标题',
      component: 'Input',
      componentProps: {
        placeholder: '请输入用户名称',
        allowClear: true,
      },
    },
  ];
}

/** 列表的字段 */
export function useGridColumns(
  showForm: (params: any) => void,
  showDetailForm: (params: any) => void,
  onDel: (id: number) => void,
  showAddSubMenu: (params: any) => void,
): VxeTableGridOptions['columns'] {
  return [
    {
      type: 'checkbox',
      width: 40,
    },
    {
      align: 'left',
      field: 'title',
      title: '标题',
      minWidth: 120,
      treeNode: true,
      cellRender: { name: 'CellTitle' },
    },
    {
      align: 'center',
      cellRender: { name: 'CellTag', options: getMenuTypeOptions() },
      field: 'type',
      title: '类型',
      width: 100,
    },
    {
      field: 'meta.order',
      title: '排序',
      minWidth: 120,
    },
    {
      align: 'left',
      field: 'path',
      title: '路由地址',
      width: 200,
    },
    {
      align: 'left',
      field: 'component',
      formatter: ({ row }) => {
        switch (row.type) {
          case 'catalog':
          case 'menu': {
            return row.component ?? '';
          }
          case 'embedded': {
            return row.meta?.iframeSrc ?? '';
          }
          case 'link': {
            return row.meta?.link ?? '';
          }
        }
        return '';
      },
      minWidth: 200,
      title: '组件地址',
    },
    {
      cellRender: { name: 'CellTag' },
      field: 'status',
      title: '状态',
      width: 100,
    },
    {
      title: '操作',
      width: 300,
      fixed: 'right',
      cellRender: {
        name: 'CellButtonGroup',
        props: {},
        options: [
          { content: '新增下级', name: 'addSubMenu', code: 'onAddSubMenu' },
          { content: '编辑', name: 'edit', code: 'onEdit' },
          { content: '查看', name: 'view', code: 'onShow' },
          { content: '删除', status: 'error', name: 'del', code: 'onDel' },
        ],
        events: {
          onAddSubMenu: (params) => {
            showAddSubMenu?.(params);
          },
          onEdit: (params) => {
            showForm?.(params);
          },
          onShow: (params) => {
            showDetailForm?.(params);
          },
          onDel: (params) => {
            onDel?.(params?.row?.id);
          },
        },
      },
    },
  ];
}

/** 详情的表单 */
export function useDetailFormSchema(
  getUserStatusOptions: () => DictVO[] | undefined,
): VbenFormSchema[] {
  return [
    {
      component: 'Descriptions',
      fieldName: 'content',
      hideLabel: true,
      componentProps: {
        border: true,
        column: 2,
        options: [
          {
            label: $t('system.menu.type'),
            name: 'type',
            options: getMenuTypeOptions(),
          },
          { label: $t('system.menu.menuName'), name: 'name' },
          { label: $t('system.menu.menuTitle'), name: 'meta.title' },
          { label: $t('system.menu.path'), name: 'path' },
          { label: $t('system.menu.activePath'), name: 'activePath' },
          { label: $t('system.menu.icon'), name: 'meta.icon' },
          { label: $t('system.menu.activeIcon'), name: 'meta.activeIcon' },
          { label: $t('system.menu.component'), name: 'component' },
          { label: $t('system.menu.linkSrc'), name: 'linkSrc' },
          { label: $t('system.menu.authCode'), name: 'authCode' },
          {
            label: $t('system.menu.status'),
            name: 'status',
            options: getUserStatusOptions(),
          },
          { label: $t('system.menu.badgeType.title'), name: 'meta.badgeType' },
          { label: $t('system.menu.badge'), name: 'meta.badge' },
          {
            label: $t('system.menu.badgeVariants'),
            name: 'meta.badgeVariants',
          },
          {
            label: $t('system.menu.keepAlive'),
            name: 'meta.keepAlive',
          },
          {
            label: $t('system.menu.affixTab'),
            name: 'meta.affixTab',
          },
          {
            label: $t('system.menu.hideInMenu'),
            name: 'meta.affixThideInMenuab',
          },
          {
            label: $t('system.menu.hideChildrenInMenu'),
            name: 'meta.hideChildrenInMenu',
          },
          {
            label: $t('system.menu.hideInBreadcrumb'),
            name: 'meta.hideInBreadcrumb',
          },
          {
            label: $t('system.menu.hideInTab'),
            name: 'meta.hideInTab',
          },
        ],
      },
    },
  ];
}

import type { DictVO, MenuVO, RoleVO } from '@vben/types';

import type { VbenFormSchema } from '#/adapter/form';
import type { VxeTableGridOptions } from '#/adapter/vxe-table';

import { z } from '#/adapter/form';
import { CommonStatusEnum } from '#/utils';

/** 新增/修改的表单 */
export function useFormSchema(
  getUserStatusOptions: () => void,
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
      fieldName: 'name',
      label: '角色名称',
      component: 'Input',
      rules: 'required',
    },
    {
      fieldName: 'code',
      label: '角色标识',
      component: 'Input',
      rules: 'required',
    },
    {
      fieldName: 'status',
      label: '用户状态',
      component: 'RadioGroup',
      componentProps: {
        options: getUserStatusOptions(),
        buttonStyle: 'solid',
        optionType: 'button',
      },
      rules: z.number().default(CommonStatusEnum.ENABLE),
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
            label: '角色名称',
            name: 'name',
          },
          { label: '角色编码', name: 'code' },
          {
            label: '角色状态',
            name: 'status',
            options: getUserStatusOptions(),
          },
        ],
      },
    },
  ];
}

/** 分配权限的表单 */
export function useAssignAuthFormSchema(
  getMenuTreeList: () => Promise<MenuVO[]>,
): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      fieldName: 'id',
      dependencies: {
        triggerFields: [''],
        show: () => false,
      },
    },
    {
      fieldName: 'menuIds',
      label: '',
      component: 'ApiVbenTree',
      componentProps: {
        api: getMenuTreeList,
        labelField: 'meta.title',
        valueField: 'id',
        modelPropName: 'treeData',
        mode: 'multiple',
        multiple: true,
        defaultExpandedLevel: 2,
      },
    },
  ];
}

/** 用户导入的表单 */
export function useImportFormSchema(): VbenFormSchema[] {
  return [
    {
      fieldName: 'file',
      label: '用户数据',
      component: 'Upload',
      rules: 'required',
      help: '仅允许导入 xls、xlsx 格式文件',
    },
    {
      fieldName: 'updateSupport',
      label: '是否覆盖',
      component: 'Switch',
      componentProps: {
        checkedChildren: '是',
        unCheckedChildren: '否',
      },
      rules: z.boolean().default(false),
      help: '是否更新已经存在的用户数据',
    },
  ];
}

/** 列表的搜索表单 */
export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      fieldName: 'username',
      label: '用户名称',
      component: 'Input',
      componentProps: {
        placeholder: '请输入用户名称',
        allowClear: true,
      },
    },
    {
      fieldName: 'mobile',
      label: '手机号码',
      component: 'Input',
      componentProps: {
        placeholder: '请输入手机号码',
        allowClear: true,
      },
    },
  ];
}

/** 列表的字段 */
export function useGridColumns(
  showForm: (params: any) => void,
  onDel: (id: number) => void,
  showDetailForm: (params: any) => void,
  onStatusChange: (newVal: number, row: RoleVO) => Promise<void>,
  showGenAuthForm: (params: any) => void,
): VxeTableGridOptions['columns'] {
  return [
    {
      type: 'checkbox',
      width: 40,
    },
    {
      field: 'id',
      title: '角色编号',
      minWidth: 100,
    },
    {
      field: 'code',
      title: '角色编码',
      minWidth: 120,
    },
    {
      field: 'name',
      title: '角色名称',
      minWidth: 120,
    },
    {
      field: 'status',
      title: '状态',
      minWidth: 100,
      align: 'center',
      cellRender: {
        attrs: { beforeChange: onStatusChange },
        name: 'CellSwitch',
        props: {
          checkedValue: CommonStatusEnum.ENABLE,
          unCheckedValue: CommonStatusEnum.DISABLE,
        },
      },
    },
    {
      title: '操作',
      width: 300,
      fixed: 'right',
      cellRender: {
        name: 'CellButtonGroup',
        props: {},
        options: [
          { content: '分配权限', name: 'gentAuth', code: 'onGentAuth' },
          { content: '编辑', name: 'edit', code: 'onEdit' },
          { content: '查看', name: 'view', code: 'onShow' },
          { content: '删除', status: 'error', name: 'del', code: 'onDel' },
        ],
        events: {
          onGentAuth: (params) => {
            showGenAuthForm?.(params);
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

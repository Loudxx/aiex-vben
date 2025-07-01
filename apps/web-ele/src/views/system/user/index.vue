<script lang="ts" setup>
import type { VxeTableGridOptions } from '@vben/plugins/vxe-table';
import type { PageData, RoleDTO, UserDTO, UserQuery } from '@vben/types';

import { onMounted, reactive, ref, toRefs } from 'vue';

import { Page } from '@vben/common-ui';
import { useVbenVxeGrid } from '@vben/plugins/vxe-table';

import { getRoleListApi, getUserListApi } from '#/api';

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
          return await getUserListApi({
            pageNo: page.currentPage,
            pageSize: page.pageSize,
            ...formValues,
          });
        },
      },
    },
    rowConfig: {
      keyField: 'id',
    },
    toolbarConfig: {
      refresh: { code: 'query' },
      search: true,
    },
  } as VxeTableGridOptions<UserDTO>,
  gridEvents: {
    // checkboxAll: handleRowCheckboxChange,
    // checkboxChange: handleRowCheckboxChange,
  },
});

const initFormData: UserDTO = {};
const initData: PageData<UserDTO, UserQuery> = {
  form: { ...initFormData },
  queryParams: {
    pageNumber: 1,
    pageSize: 10,
  },
  rules: {
    username: [
      { required: true, message: '用户名称不能为空', trigger: 'blur' },
      {
        min: 2,
        max: 20,
        message: '用户名称长度必须介于 2 和 20 之间',
        trigger: 'blur',
      },
    ],
    nickname: [
      { required: true, message: '用户昵称不能为空', trigger: 'blur' },
    ],
    sex: [{ required: true, message: '性别不能为空', trigger: 'blur' }],
    email: [
      {
        type: 'email',
        message: '请输入正确的邮箱地址',
        trigger: ['blur', 'change'],
      },
    ],
    mobile: [
      {
        pattern: /^1[3-9|]\d{9}$/,
        message: '请输入正确的手机号码',
        trigger: 'blur',
      },
    ],
    roleIds: [{ required: true, message: '用户角色不能为空', trigger: 'blur' }],
  },
};
const data = reactive<PageData<UserDTO, UserQuery>>(initData);
const { queryParams } = toRefs<PageData<UserDTO, UserQuery>>(data);
const userList = ref<UserDTO[]>();
const roleOptions = ref<RoleDTO[]>();
const dateRange = ref<[string, string]>();
const loading = ref(true);
const total = ref(0);

/** 查询用户列表 */
const getList = async () => {
  loading.value = true;
  const res = await getUserListApi({
    ...queryParams.value,
    createTimeStart: dateRange.value?.[0],
    createTimeEnd: dateRange.value?.[1],
  });
  loading.value = false;
  userList.value = res.tableData;
  total.value = res.count;
};

const getRoleList = async () => {
  const res = await getRoleListApi({
    pageNumber: 1,
    pageSize: 100,
  });
  roleOptions.value = res.tableData;
};

onMounted(() => {
  // 初始化列表数据
  getList();
  // 初始化角色数据
  getRoleList();
});
</script>
<template>
  <Page auto-content-height>
    <Grid table-title="用户列表">
      <template #toolbar-tools>
        <TableAction
          :actions="[
            // {
            //   label: $t('ui.actionTitle.create', ['用户']),
            //   type: 'primary',
            //   icon: ACTION_ICON.ADD,
            //   auth: ['system:user:create'],
            //   onClick: onCreate,
            // },
            // {
            //   label: $t('ui.actionTitle.export'),
            //   type: 'primary',
            //   icon: ACTION_ICON.DOWNLOAD,
            //   auth: ['system:user:export'],
            //   onClick: onExport,
            // },
            // {
            //   label: $t('ui.actionTitle.import', ['用户']),
            //   type: 'primary',
            //   icon: ACTION_ICON.UPLOAD,
            //   auth: ['system:user:import'],
            //   onClick: onImport,
            // },
            // {
            //   label: $t('ui.actionTitle.deleteBatch'),
            //   type: 'danger',
            //   icon: ACTION_ICON.DELETE,
            //   disabled: isEmpty(checkedIds),
            //   auth: ['system:user:delete'],
            //   onClick: onDeleteBatch,
            // },
          ]"
        />
      </template>
      <template #actions="">
        <TableAction
          :actions="[
            // {
            //   label: $t('common.edit'),
            //   type: 'text',
            //   icon: ACTION_ICON.EDIT,
            //   auth: ['system:user:update'],
            //   onClick: onEdit.bind(null, row),
            // },
            // {
            //   label: $t('common.delete'),
            //   type: 'danger',
            //   text: true,
            //   icon: ACTION_ICON.DELETE,
            //   auth: ['system:user:delete'],
            //   popConfirm: {
            //     title: $t('ui.actionMessage.deleteConfirm', [row.name]),
            //     confirm: onDelete.bind(null, row),
            //   },
            // },
          ]"
          :drop-down-actions="[
            // {
            //   label: '分配角色',
            //   type: 'text',
            //   auth: ['system:permission:assign-user-role'],
            //   onClick: onAssignRole.bind(null, row),
            // },
            // {
            //   label: '重置密码',
            //   type: 'text',
            //   auth: ['system:user:update-password'],
            //   onClick: onResetPassword.bind(null, row),
            // },
          ]"
        />
      </template>
    </Grid>
    <!-- <ElCard shadow="never" class="mb20">
      <ElForm
        ref="queryFormRef"
        :model="queryParams"
        :inline="true"
        :rules="rules"
      >
        <ElRow>
          <ElCol :span="6">
            <ElFormItem label="用户名称" prop="username">
              <ElInput
                v-model="queryParams.username"
                placeholder="请输入用户名称"
                clearable
                @keyup.enter="handleQuery"
              />
            </ElFormItem>
          </ElCol>
          <ElCol :span="6">
            <ElFormItem label="手机号码" prop="phonenumber">
              <ElInput
                v-model="queryParams.mobile"
                placeholder="请输入手机号码"
                clearable
                @keyup.enter="handleQuery"
              />
            </ElFormItem>
          </ElCol>

          <ElCol :span="6">
            <ElFormItem label="状态" prop="status">
              <ElSelect
                v-model="queryParams.status"
                placeholder="用户状态"
                clearable
                style="width: 200px"
              >
                <ElOption
                  v-for="dict in statusOptions"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
              </ElSelect>
            </ElFormItem>
          </ElCol>
          <ElCol :span="6">
            <ElFormItem label="创建时间" style="width: 308px">
              <ElDatePicker
                v-model="dateRange"
                value-format="YYYY-MM-DD HH:mm:ss"
                type="daterange"
                range-separator="-"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                :default-time="[
                  new Date(2000, 1, 1, 0, 0, 0),
                  new Date(2000, 1, 1, 23, 59, 59),
                ]"
              />
            </ElFormItem>
          </ElCol>
          <ElCol :span="6">
            <ElButton type="primary" icon="Search" @click="handleQuery">
              搜索
            </ElButton>
            <ElButton icon="Refresh" @click="resetQuery">重置</ElButton>
          </ElCol>
        </ElRow>
      </ElForm>
    </ElCard>
    <ElCard shadow="never">
      <div style="margin-bottom: 10px">
        <ElButton type="primary" @click="showAdd"> 新增 </ElButton>
      </div>
      <ElTable
        size="small"
        :data="userList"
        :border="true"
        :height="350"
        :header-cell-style="{ background: '#f4f6f8', color: '#000000' }"
        v-loading="loading"
      >
        <ElTableColumn label="id" prop="id" sortable />
        <ElTableColumn label="用户名" prop="username" sortable />
        <ElTableColumn label="昵称" prop="nickname" sortable />
        <ElTableColumn label="性别" prop="sex" sortable>
          <template #default="scope">
            {{ scope.row.sex === 0 ? '男' : '女' }}
          </template>
        </ElTableColumn>
        <ElTableColumn label="手机号" prop="mobile" sortable />
        <ElTableColumn label="状态" prop="status" sortable>
          <template #default="scope">
            {{ scope.row.status === 0 ? '启用' : '禁用' }}
          </template>
        </ElTableColumn>
        <ElTableColumn label="操作" fixed="right">
          <template #default="scope">
            <ElButton type="text" @click="showEdit(scope.row)"> 编辑 </ElButton>
            <ElButton type="text" @click="showDetail(scope.row)">
              详情
            </ElButton>
          </template>
        </ElTableColumn>
      </ElTable>
      <div style="display: flex; justify-content: flex-end; margin-top: 10px">
        <ElPagination
          v-model:current-page="queryParams.pageNumber"
          v-model:page-size="queryParams.pageSize"
          :page-sizes="[10, 20, 50, 100]"
          size="small"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </ElCard>
    <ElDrawer v-model="addDrawerVisable" title="新增用户" size="50%">
      <ElForm
        ref="addFormRef"
        :model="addFormData"
        :inline="true"
        :rules="rules"
        label-width="80"
      >
        <ElCard shadow="never" class="mb20">
          <template #header>
            <span>基本信息</span>
          </template>

          <ElRow>
            <ElCol :span="12">
              <ElFormItem class="w100" label="用户名" prop="username">
                <ElInput v-model="addFormData.username" />
              </ElFormItem>
            </ElCol>
            <ElCol :span="12">
              <ElFormItem class="w100" label="昵称" prop="nickname">
                <ElInput class="w100" v-model="addFormData.nickname" />
              </ElFormItem>
            </ElCol>
            <ElCol :span="12">
              <ElFormItem class="w100" label="性别" prop="sex">
                <ElRadioGroup v-model="addFormData.sex">
                  <ElRadio value="0" label="男" />
                  <ElRadio value="1" label="女" />
                </ElRadioGroup>
              </ElFormItem>
            </ElCol>
            <ElCol :span="12">
              <ElFormItem class="w100" label="手机号" prop="mobile">
                <ElInput v-model="addFormData.mobile" />
              </ElFormItem>
            </ElCol>
            <ElCol :span="12">
              <ElFormItem class="w100" label="邮箱" prop="email">
                <ElInput v-model="addFormData.email" />
              </ElFormItem>
            </ElCol>
          </ElRow>
        </ElCard>
        <ElCard shadow="never">
          <template #header>
            <span>用户角色</span>
          </template>
          <ElFormItem class="w100" label="角色" prop="roles">
            <ElSelect
              v-model="addFormData.roles"
              clearable
              multiple
              value-key="id"
            >
              <ElOption
                v-for="dict in roleOptions"
                :key="dict.id"
                :label="dict.name"
                :value="dict"
              />
            </ElSelect>
          </ElFormItem>
        </ElCard>
      </ElForm>
      <template #footer>
        <ElButton type="primary" @click="add"> 确认 </ElButton>
        <ElButton @click="addDrawerVisable = false"> 取消 </ElButton>
      </template>
    </ElDrawer>
    <ElDrawer v-model="detailDrawerVisable" title="用户详情" size="50%">
      <ElDescriptions title="基本信息" :column="2" :border="true" class="mb20">
        <ElDescriptionsItem label="用户名">
          {{ detailFormData.username }}
        </ElDescriptionsItem>
        <ElDescriptionsItem label="昵称">
          {{ detailFormData.nickname }}
        </ElDescriptionsItem>
        <ElDescriptionsItem label="性别">
          {{ detailFormData.sex === 0 ? '男' : '女' }}
        </ElDescriptionsItem>
        <ElDescriptionsItem label="手机号">
          {{ detailFormData.mobile }}
        </ElDescriptionsItem>
        <ElDescriptionsItem label="邮箱">
          {{ detailFormData.email }}
        </ElDescriptionsItem>
      </ElDescriptions>
      <ElDescriptions title="用户角色" :column="2" :border="true">
        <ElDescriptionsItem label="角色">
          {{ detailFormData.roles?.map((item) => item.name)?.join(',') }}
        </ElDescriptionsItem>
      </ElDescriptions>
    </ElDrawer>
    <ElDrawer v-model="editDrawerVisable" title="编辑用户" size="50%">
      <ElForm
        ref="editFormRef"
        :model="editFormData"
        :inline="true"
        :rules="rules"
        label-width="100"
      >
        <ElCard shadow="never" class="mb20">
          <template #header>
            <span>基本信息</span>
          </template>

          <ElRow>
            <ElCol :span="12">
              <ElFormItem class="w100" label="用户名" prop="username">
                <ElInput v-model="editFormData.username" />
              </ElFormItem>
            </ElCol>
            <ElCol :span="12">
              <ElFormItem class="w100" label="昵称" prop="nickname">
                <ElInput class="w100" v-model="editFormData.nickname" />
              </ElFormItem>
            </ElCol>
            <ElCol :span="12">
              <ElFormItem class="w100" label="性别" prop="sex">
                <ElRadioGroup v-model="editFormData.sex">
                  <ElRadio :value="0" label="男" />
                  <ElRadio :value="1" label="女" />
                </ElRadioGroup>
              </ElFormItem>
            </ElCol>
            <ElCol :span="12">
              <ElFormItem class="w100" label="手机号" prop="mobile">
                <ElInput v-model="editFormData.mobile" />
              </ElFormItem>
            </ElCol>
            <ElCol :span="12">
              <ElFormItem class="w100" label="邮箱" prop="email">
                <ElInput v-model="editFormData.email" />
              </ElFormItem>
            </ElCol>
          </ElRow>
        </ElCard>
        <ElCard shadow="never">
          <template #header>
            <span>用户角色</span>
          </template>
          <ElFormItem class="w100" label="角色" prop="roles">
            <ElSelect
              v-model="editFormData.roles"
              clearable
              multiple
              value-key="id"
            >
              <ElOption
                v-for="dict in roleOptions"
                :key="dict.id"
                :label="dict.name"
                :value="dict"
              />
            </ElSelect>
          </ElFormItem>
        </ElCard>
      </ElForm>
      <template #footer>
        <ElButton type="primary" @click="edit"> 确认 </ElButton>
        <ElButton @click="editDrawerVisable = false"> 取消 </ElButton>
      </template>
    </ElDrawer> -->
  </Page>
</template>

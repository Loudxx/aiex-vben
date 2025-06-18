<script lang="ts" setup>
import type { FormInstance } from 'element-plus';

import type {
  PageData,
  RoleDTO,
  RoleQuery,
  RoleVO,
  SelectDTO,
} from '@vben/types';

import { onMounted, reactive, ref, toRefs } from 'vue';

import { Page } from '@vben/common-ui';

import {
  ElButton,
  ElCard,
  ElCol,
  ElDescriptions,
  ElDescriptionsItem,
  ElDrawer,
  ElForm,
  ElFormItem,
  ElInput,
  ElOption,
  ElPagination,
  ElRow,
  ElSelect,
  ElTable,
  ElTableColumn,
} from 'element-plus';

import { getRoleByIdApi, getRoleListApi, saveRoleApi } from '#/api/core/role';

const initFormData: RoleDTO = {
  id: undefined,
  code: '',
  name: '',
  status: '',
};
const initData: PageData<RoleDTO, RoleQuery> = {
  form: { ...initFormData },
  queryParams: {
    pageNumber: 1,
    pageSize: 10,
    name: '',
    code: '',
    status: '',
  },
  rules: {
    code: [{ required: true, message: '角色编码不能为空', trigger: 'blur' }],
    name: [{ required: true, message: '角色名称不能为空', trigger: 'blur' }],
  },
};
const data = reactive<PageData<RoleDTO, RoleQuery>>(initData);
const { queryParams, rules } = toRefs<PageData<RoleDTO, RoleQuery>>(data);
const userList = ref<RoleVO[]>();
const statusOptions = ref<SelectDTO[]>([
  { label: '启用', value: '0' },
  { label: '禁用', value: '1' },
]);
const dateRange = ref<[string, string]>();
const queryFormRef = ref<FormInstance>();
const loading = ref(true);
const total = ref(0);
const addDrawerVisable = ref(false);
const detailDrawerVisable = ref(false);
const editDrawerVisable = ref(false);
const addFormRef = ref<FormInstance>();
const addFormData = ref<RoleDTO>({
  id: undefined,
  code: '',
  name: '',
  status: '',
});
const editFormRef = ref<FormInstance>();
const editFormData = ref<RoleDTO>({
  id: undefined,
  code: '',
  name: '',
  status: '',
});
const detailFormData = ref<RoleDTO>({
  id: undefined,
  code: '',
  name: '',
  status: '',
});

/** 查询用户列表 */
const getList = async () => {
  loading.value = true;
  const res = await getRoleListApi({
    ...queryParams.value,
  });
  loading.value = false;
  userList.value = res.tableData;
  total.value = res.count;
};
/** 搜索按钮操作 */
const handleQuery = () => {
  queryParams.value.pageNumber = 1;
  getList();
};
/** 重置按钮操作 */
const resetQuery = () => {
  dateRange.value = ['', ''];
  queryFormRef.value?.resetFields();
  queryParams.value.pageNumber = 1;
  handleQuery();
};

const showAdd = () => {
  addDrawerVisable.value = true;
};

const showDetail = async (row: RoleDTO) => {
  const res = await getRoleByIdApi({
    id: row.id,
  });
  detailFormData.value = res;
  detailDrawerVisable.value = true;
};

const showEdit = async (row: RoleDTO) => {
  const res = await getRoleByIdApi({
    id: row.id,
  });
  editFormData.value = res;
  editDrawerVisable.value = true;
};

const add = async () => {
  addFormRef.value?.validate();
  await saveRoleApi({
    ...addFormData.value,
  });
  addDrawerVisable.value = false;
  getList();
};

const edit = async () => {
  editFormRef.value?.validate();
  await saveRoleApi({
    ...editFormData.value,
  });
  editDrawerVisable.value = false;
  getList();
};

const handleSizeChange = () => {
  getList();
};
const handleCurrentChange = () => {
  getList();
};

onMounted(() => {
  getList(); // 初始化列表数据
});
</script>
<template>
  <Page>
    <ElCard shadow="never" class="mb20">
      <ElForm ref="queryFormRef" :model="queryParams" :inline="true">
        <ElRow>
          <ElCol :span="6">
            <ElFormItem label="角色编码" prop="code">
              <ElInput
                v-model="queryParams.code"
                placeholder="请输入角色编码"
                clearable
                @keyup.enter="handleQuery"
              />
            </ElFormItem>
          </ElCol>
          <ElCol :span="6">
            <ElFormItem label="角色名称" prop="name">
              <ElInput
                v-model="queryParams.name"
                placeholder="请输入角色名称"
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
                @change="handleQuery"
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
        :height="400"
        :header-cell-style="{ background: '#f4f6f8', color: '#000000' }"
        v-loading="loading"
      >
        <ElTableColumn label="id" prop="id" sortable />
        <ElTableColumn label="角色编码" prop="code" sortable />
        <ElTableColumn label="角色名称" prop="name" sortable />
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
      <ElCard shadow="never">
        <template #header>
          <span>基本信息</span>
        </template>
        <ElForm
          ref="addFormRef"
          :model="addFormData"
          :inline="true"
          :rules="rules"
          label-width="80"
        >
          <ElRow>
            <ElCol :span="12">
              <ElFormItem class="w100" label="角色编码" prop="code">
                <ElInput class="w100" v-model="addFormData.code" />
              </ElFormItem>
            </ElCol>
            <ElCol :span="12">
              <ElFormItem class="w100" label="角色名" prop="name">
                <ElInput v-model="addFormData.name" />
              </ElFormItem>
            </ElCol>
          </ElRow>
        </ElForm>
      </ElCard>
      <template #footer>
        <ElButton type="primary" @click="add"> 确认 </ElButton>
        <ElButton @click="addDrawerVisable = false"> 取消 </ElButton>
      </template>
    </ElDrawer>
    <ElDrawer v-model="detailDrawerVisable" title="用户详情" size="50%">
      <ElDescriptions title="基本信息" :column="2" :border="true">
        <ElDescriptionsItem label="角色编码">
          {{ detailFormData.code }}
        </ElDescriptionsItem>
        <ElDescriptionsItem label="角色名称">
          {{ detailFormData.name }}
        </ElDescriptionsItem>
        <ElDescriptionsItem label="状态">
          {{ detailFormData.status === 0 ? '启用' : '禁用' }}
        </ElDescriptionsItem>
      </ElDescriptions>
    </ElDrawer>
    <ElDrawer v-model="editDrawerVisable" title="编辑用户" size="50%">
      <ElCard shadow="never">
        <template #header>
          <span>基本信息</span>
        </template>
        <ElForm
          ref="editFormRef"
          :model="editFormData"
          :inline="true"
          :rules="rules"
          label-width="100"
        >
          <ElRow>
            <ElCol :span="12">
              <ElFormItem class="w100" label="角色编码" prop="code">
                <ElInput v-model="editFormData.code" />
              </ElFormItem>
            </ElCol>
            <ElCol :span="12">
              <ElFormItem class="w100" label="角色名称" prop="name">
                <ElInput class="w100" v-model="editFormData.name" />
              </ElFormItem>
            </ElCol>
          </ElRow>
        </ElForm>
      </ElCard>
      <template #footer>
        <ElButton type="primary" @click="edit"> 确认 </ElButton>
        <ElButton @click="editDrawerVisable = false"> 取消 </ElButton>
      </template>
    </ElDrawer>
  </Page>
</template>

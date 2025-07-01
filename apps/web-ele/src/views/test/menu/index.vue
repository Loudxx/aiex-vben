<script lang="ts" setup>
import type { FormInstance } from 'element-plus';

import type { MenuDTO, MenuQuery, MenuVO, PageData } from '@vben/types';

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
  ElPagination,
  ElRow,
  ElTable,
  ElTableColumn,
} from 'element-plus';

import { getMenuByIdApi, getMenuListApi, saveMenuApi } from '#/api';

const initFormData: MenuDTO = {};
const initData: PageData<MenuDTO, MenuQuery> = {
  form: { ...initFormData },
  queryParams: {
    pageNumber: 1,
    pageSize: 10,
  },
  rules: {
    username: [
      { required: true, message: '菜单名称不能为空', trigger: 'blur' },
      {
        min: 2,
        max: 20,
        message: '菜单名称长度必须介于 2 和 20 之间',
        trigger: 'blur',
      },
    ],
    nickname: [
      { required: true, message: '菜单昵称不能为空', trigger: 'blur' },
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
    roleIds: [{ required: true, message: '菜单角色不能为空', trigger: 'blur' }],
  },
};
const data = reactive<PageData<MenuDTO, MenuQuery>>(initData);
const { queryParams, rules } = toRefs<PageData<MenuDTO, MenuQuery>>(data);
const menuList = ref<MenuVO[]>();
const queryFormRef = ref<FormInstance>();
const loading = ref(true);
const total = ref(0);
const addDrawerVisable = ref(false);
const detailDrawerVisable = ref(false);
const editDrawerVisable = ref(false);
const addFormRef = ref<FormInstance>();
const addFormData = ref<MenuDTO>({});
const editFormRef = ref<FormInstance>();
const editFormData = ref<MenuDTO>({});
const detailFormData = ref<MenuDTO>({});

/** 查询菜单列表 */
const getList = async () => {
  loading.value = true;
  const res = await getMenuListApi({
    ...queryParams.value,
  });
  loading.value = false;
  menuList.value = res;
  total.value = res.length;
};
/** 搜索按钮操作 */
const handleQuery = () => {
  queryParams.value.pageNumber = 1;
  getList();
};
/** 重置按钮操作 */
const resetQuery = () => {
  queryFormRef.value?.resetFields();
  queryParams.value.pageNumber = 1;
  handleQuery();
};

const showAdd = () => {
  addDrawerVisable.value = true;
};

const showDetail = async (row: MenuDTO) => {
  const res = await getMenuByIdApi({
    id: row.id,
  });
  detailFormData.value = res;
  detailDrawerVisable.value = true;
};

const showEdit = async (row: MenuDTO) => {
  const res = await getMenuByIdApi({
    id: row.id,
  });
  editFormData.value = res;
  editDrawerVisable.value = true;
};

const add = async () => {
  addFormRef.value?.validate();
  await saveMenuApi({
    ...addFormData.value,
  });
  addDrawerVisable.value = false;
  getList();
};

const edit = async () => {
  editFormRef.value?.validate();
  await saveMenuApi({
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
      <ElForm
        ref="queryFormRef"
        :model="queryParams"
        :inline="true"
        :rules="rules"
      >
        <ElRow>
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
        :data="menuList"
        :border="true"
        :height="400"
        :header-cell-style="{ background: '#f4f6f8', color: '#000000' }"
        v-loading="loading"
      >
        <ElTableColumn label="id" prop="id" sortable />
        <ElTableColumn label="编码" prop="code" sortable />
        <ElTableColumn label="名称" prop="name" sortable />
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
    <ElDrawer v-model="addDrawerVisable" title="新增菜单" size="50%">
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
              <ElFormItem class="w100" label="编码" prop="code">
                <ElInput v-model="addFormData.code" />
              </ElFormItem>
            </ElCol>
            <ElCol :span="12">
              <ElFormItem class="w100" label="名称" prop="name">
                <ElInput class="w100" v-model="addFormData.name" />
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
    <ElDrawer v-model="detailDrawerVisable" title="菜单详情" size="50%">
      <ElDescriptions title="基本信息" :column="2" :border="true">
        <ElDescriptionsItem label="编码">
          {{ detailFormData.code }}
        </ElDescriptionsItem>
        <ElDescriptionsItem label="名称">
          {{ detailFormData.name }}
        </ElDescriptionsItem>
      </ElDescriptions>
    </ElDrawer>
    <ElDrawer v-model="editDrawerVisable" title="编辑菜单" size="50%">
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
              <ElFormItem class="w100" label="编码" prop="code">
                <ElInput v-model="editFormData.code" />
              </ElFormItem>
            </ElCol>
            <ElCol :span="12">
              <ElFormItem class="w100" label="名称" prop="name">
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

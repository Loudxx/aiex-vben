<script lang="ts" setup>
import type { FormInstance } from 'element-plus';

import type {
  PageData,
  SelectDTO,
  UserDTO,
  UserQuery,
  UserVO,
} from '@vben/types';

import { onMounted, reactive, ref, toRefs } from 'vue';

import { Page } from '@vben/common-ui';

import {
  ElButton,
  ElCard,
  ElCol,
  ElDatePicker,
  ElForm,
  ElFormItem,
  ElInput,
  ElOption,
  ElRow,
  ElSelect,
  ElTable,
} from 'element-plus';

import { getUserListApi } from '#/api';

const initFormData: UserDTO = {
  username: '',
  nickname: '',
  mobile: '',
  email: '',
  sex: '',
  status: '0',
  id: '',
  avatar: '',
};
const initData: PageData<UserDTO, UserQuery> = {
  form: { ...initFormData },
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    username: '',
    mobile: '',
    status: '',
  },
  rules: {
    userName: [
      { required: true, message: '用户名称不能为空', trigger: 'blur' },
      {
        min: 2,
        max: 20,
        message: '用户名称长度必须介于 2 和 20 之间',
        trigger: 'blur',
      },
    ],
    nickName: [
      { required: true, message: '用户昵称不能为空', trigger: 'blur' },
    ],
    password: [
      { required: true, message: '用户密码不能为空', trigger: 'blur' },
      {
        min: 5,
        max: 20,
        message: '用户密码长度必须介于 5 和 20 之间',
        trigger: 'blur',
      },
      {
        pattern: /^[^<>"'|\\]+$/,
        message: String.raw`不能包含非法字符：< > " ' \ |`,
        trigger: 'blur',
      },
    ],
    email: [
      {
        type: 'email',
        message: '请输入正确的邮箱地址',
        trigger: ['blur', 'change'],
      },
    ],
    phonenumber: [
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
const { queryParams, rules } = toRefs<PageData<UserDTO, UserQuery>>(data);
const userList = ref<UserVO[]>();
const statusOptions = ref<SelectDTO[]>();
const dateRange = ref<String[]>();
const queryFormRef = ref<FormInstance>();
const loading = ref(true);
const total = ref(0);

/** 查询用户列表 */
const getList = async () => {
  loading.value = true;
  const res = await getUserListApi({ pageNumber: 1, pageSize: 10 });
  loading.value = false;
  userList.value = res.tableData;
  total.value = res.count;
};
/** 搜索按钮操作 */
const handleQuery = () => {
  queryParams.value.pageNum = 1;
  getList();
};
/** 重置按钮操作 */
const resetQuery = () => {
  dateRange.value = ['', ''];
  queryFormRef.value?.resetFields();
  queryParams.value.pageNum = 1;
  handleQuery();
};

const showAdd = () => {};

onMounted(() => {
  getList(); // 初始化列表数据
});
</script>
<template>
  <Page>
    <ElCard shadow="hover" class="mb20">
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
    <ElCard shadow="hover">
      <div>
        <ElButton type="primary" icon="Add" @click="showAdd"> 新增 </ElButton>
      </div>
      <ElTable :height="400" />
    </ElCard>
  </Page>
</template>

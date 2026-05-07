<script setup>
import { defineProps } from 'vue'
import { computed, reactive } from 'vue'
const handleClose=()=>{

}
const props=defineProps({
    modelValue: {
        type: Boolean,
        default: false
    }
})
const dialogVisible=computed({
    get(){
        return props.modelValue
    },
    set(val){
        emit('update:modelValue',val)
    }
})
const emit=defineEmits(['update:modelValue'])
//表单数据
const formData=reactive({
    "title": "",
    "content": "",
    "coverImage": "",
    "categoryId": 0,
    "summary": "",
    "tags": "",
    "id": ""
})
const rules=reactive({
    title: [
        { required: true, message: '请输入文章标题', trigger: 'blur' },
        {max: 200, message: '文章标题最多200个字符', trigger: 'blur'}
    ]
  

})

</script>

<template>
    <el-dialog
    title="文章详情"
    v-model="dialogVisible"
    width="50%"
    @close="handleClose"
    >
        <el-form :model="formData" :rules="rules" label-position="top">
            <el-form-item label="文章标题" prop="title">
                <el-input v-model="formData.title" size="large" placeholder="请输入文章标题" maxlength="200" show-word-limit clearable />
            </el-form-item>
        </el-form>
    </el-dialog>
</template>
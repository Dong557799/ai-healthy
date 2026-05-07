<script setup>
import { defineProps } from 'vue'
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
const handleClose=()=>{

}
const props=defineProps({
    modelValue: {
        type: Boolean,
        default: false
    },
    categories: {
        type: Array,
        default: () => []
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
    "categoryId": 1,
    "summary": "",
    "tags": "",
    "id": ""
})
const rules=reactive({
    title: [
        { required: true, message: '请输入文章标题', trigger: 'blur' },
        {max: 200, message: '文章标题最多200个字符', trigger: 'blur'}
    ],
    categoryId: [
        { required: true, message: '请选择文章分类', trigger: 'change' }
    ],
  

})
const commonTags = [ '情绪管理', '焦虑', '抑郁', '压力', '睡眠', '冥想', '正念', '放松', '心理健康', '自我成长', '人际关系', '工作压力', '学习方法', '生活技巧' ]
//上传
const beforeUpload=(file)=>{
    //校验
    console.log(file)
    if(!file.type.startsWith('image/')){
        ElMessage.error('请上传图片文件')
        return false
    }
    if(file.size/1024/1024>=5){
        ElMessage.error('图片大小不能超过5MB')
        return false
    }
    return true
}
//上传请求
const handleUploadRequest=()=>{

}
//上传封面
const imgUrl=ref('')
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
            <el-form-item label="文章分类" prop="categoryId">
                <el-select v-model="formData.categoryId" size="large" placeholder="请选择文章分类">
                    <el-option v-for="item in props.categories" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
            </el-form-item>
            <el-form-item label="文章摘要" prop="summary">
                <el-input   v-model="formData.summary" placeholder="请输入文章摘要(可选)" type="textarea" maxlength="2000" :rows="4" show-word-limit />
            </el-form-item>
            <el-form-item label="标签" prop="tags">
                <el-select v-model="formData.tagArray" size="large" placeholder="请输入文章标签(可选)" multiple filterable allow-create style="width:100%">
                    <el-option v-for="tag in commonTags" :key="tag" :label="tag" :value="tag" />
                </el-select>
            </el-form-item>
            <el-form-item label="文章封面">
                <div class="cover-upload">
                    <el-upload
                        class="avatar-uploader"
                        action="#"
                        :before-upload="beforeUpload"
                        :http-request="handleUploadRequest"
                        accept="image/*"
                        >
                        <div v-if="!imgUrl" class="cover-placeholder">
                            <p>点击上传封面</p>
                        </div>
                        <img v-else :src="imgUrl" alt="封面" class="cover-image" />
                    </el-upload>
                </div>
                
            </el-form-item>
        </el-form>
    </el-dialog>
</template>
<style lang="scss" scoped>
.cover-placeholder{
    width:200px;
    height:120px;
    display:flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color:#8b949e;
    background:#f6f8fa;
}
</style>
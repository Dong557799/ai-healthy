<script setup>
import { ref,reactive,computed,nextTick,watch } from 'vue'
import { defineProps } from 'vue'
import { ElMessage } from 'element-plus'
import { uploadFile} from '@/api/admin'
import { fileBaseUrl } from '@/config/indexjs'
import RichTextEditor from '@/components/RichTextEditor.vue'
import { createArticle,updateArticle } from '@/api/admin'

const imgUrl=ref('')
const businessId=ref(null)
const props=defineProps({
    modelValue: {
        type: Boolean,
        default: false
    },
    categories: {
        type: Array,
        default: () => []
    },
    article:{
        type:Object,
        default:null
    }
})
const emit=defineEmits(['update:modelValue','success'])
const dialogVisible=computed({
    get(){
        return props.modelValue
    },
    set(val){
        emit('update:modelValue',val)
    }
})
//判断属于新增还是编辑
const isEdit=computed(()=>!!props.article?.id)

//监听编辑数据
watch(()=>props.article,(newVal) => {
    if(newVal){
        nextTick(()=>{
            Object.assign(formData,newVal)
            //使用现有ID
            businessId.value=newVal.id
            //封面URL
            //出错创建文章时显示碎图因为没有imgUrl而需要赋值为空字符串
            if(newVal.coverImage){
                imgUrl.value=fileBaseUrl + newVal.coverImage
            }else{
                imgUrl.value=''
            }
        })
        
    }
})
const handleClose=()=>{
    //重置表单
    formRef.value.resetFields()
    //重置ID
    businessId.value=null
    //重置标签
    formData.tagArray=[]
    //图片和数据重置
    handleRemove()
    
    emit('update:modelValue',false)
}

//表单数据
const formData=reactive({
    "title": "",
    "content": "",
    "coverImage": "",
    "categoryId": "",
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
    content: [
        { required: true, message: '请输入文章内容', trigger: 'blur' },
        {max:5000,message:'文章内容最多5000个字符',trigger:'blur'}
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
//上传封面


const handleUploadRequest=async({file})=>{
    businessId.value=crypto.randomUUID()
    const fileRes=await uploadFile(file,{
        businessId:businessId.value
    })
    console.log(fileRes)
    //拼接图片
    imgUrl.value=fileBaseUrl+fileRes.filePath
    formData.coverImage=fileRes.filePath
}
//移除封面按钮
const handleRemove=()=>{
    imgUrl.value=''
    formData.coverImage=''
}
//富文本编辑器
const handleCountChange=(data)=>{
    console.log(data,'富文本内容')
    formData.content=data.html

}
const editorInstance=ref(null)
const handleEditorCreated=(editor)=>{
    editorInstance.value=editor
    if(formData.content && editor){
        nextTick(()=>{
            editor.setHTML(formData.content)
        })
    }
}

const btnPreview=ref(false)

//提交
const formRef=ref()
const loading=ref(false)
const handleSubmit=()=>{
    formRef.value.validate((valid,fields)=>{
        if(valid){
            loading.value=true
        }
        console.log(formData,'FormData')
        const submitData={
            ...formData,
            tags:formData.tagArray.join(',')
        }
        delete submitData.tagArray

        if(!isEdit.value){
            submitData.id=businessId.value
            createArticle(submitData).then(res=>{
            loading.value=false
            emit('success')
        })
        }else{
            updateArticle(props.article.id,submitData).then(res=>{
                loading.value=false
                emit('success')
            })
        }
        


    })
}
</script>

<template>
    <el-dialog
    :title="isEdit?'编辑文章': '新增文章'"
    v-model="dialogVisible"
    width="50%"
    @close="handleClose"
    >
        <el-form :model="formData" :rules="rules" label-width="120px" ref="formRef">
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
                        :show-file-list="false"
                        >
                        <div v-if="!imgUrl" class="cover-placeholder">
                            <p>点击上传封面</p>
                        </div>
                        <img v-else :src="imgUrl" alt="封面" class="cover-image" />
                    </el-upload>
                    <div v-if="imgUrl" class="cover-remove">
                        <el-button type="danger" @click="handleRemove">删除</el-button>
                    </div>
                </div>
                
            </el-form-item>
            <el-form-item label="文章内容" prop="content">
                <RichTextEditor 
                v-model="formData.content" 
                placeholder="请输入文章内容,最多5000个字符" 
                :maxCharCount="5000"
                :change="handleCountChange"
                @created="handleEditorCreated"
                min-height="400px"
                />
            </el-form-item>
        </el-form>
        <div v-if="btnPreview">
            <h3>文章内容预览</h3>
            <div v-html="formData.content"></div>
        </div>
        <template #footer>
            <el-button type="warning" @click="btnPreview=!btnPreview">{{ btnPreview?'关闭预览':'预览' }}</el-button>
            <el-button type="warning" @click="handleClose">取消</el-button>
            <el-button type="warning" @click="handleSubmit()" :loading="loading">{{ isEdit?'更新文章': '创建文章' }}</el-button>
        </template>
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
.cover-image{
    width:200px;
    height:120px;
    object-fit: cover;
}

</style>
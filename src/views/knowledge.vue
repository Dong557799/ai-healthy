<script setup>
import PageHead from "@/components/PageHead.vue"
import TableSearch from "@/components/TableSearch.vue"
import { categoryTree, articlePage } from "@/api/admin"
import { onMounted, ref, reactive } from 'vue'

import ArticleDialog from "@/components/ArticleDialog.vue"
import { getArticleDetail } from "@/api/admin"

const formItem = [
    { comp: 'input', prop: 'title', label: '文章标题', placeholder: '请输入文章标题' },
    { comp: 'select', prop: 'categoryId', label: '分类', placeholder: '请选择分类' },
    {
        comp: 'select', prop: 'status', label: '状态', placeholder: '请选择状态', options: [{
            label: '草稿',
            value: 0
        },
        {
            label: '已发布',
            value: 1
        },
        {
            label: '已下线',
            value: 2
        }

        ]
    }
]
//分页参数
const pagination = reactive({
    currentPage: 1,
    size: 10,
    total: 0
})
const tableData = ref([])

const handleSearch = async (formData) => {
    console.log(formData, '查询参数')
    const params={
        ...pagination,
        ...formData
    }
    const {records,total}=await articlePage(params)
    tableData.value=records
    pagination.total=total
}
const handleChange=(page)=>{
    pagination.currentPage=page
    handleSearch()
}
const categoryMap = reactive({})
const categories = ref([])

//新增编辑
const dialogVisible = ref(false)
const currentArticle=ref(null)

onMounted(async () => {
    const data = await categoryTree()
    categories.value = data.map(item => {
        categoryMap[item.id] = item.categoryName
        return {
            label: item.categoryName,
            value: item.id
        }
    })
    console.log(categories.value)
    formItem[1].options = categories.value
    //获取列表
    handleSearch({})
})
const handleSuccess=()=>{
    //先关弹窗然后刷新列表
    dialogVisible.value=false
    handleSearch({})
}
const handleEdit=(row)=>{
    if(!row.id){
        //新增
        currentArticle.value={}
        dialogVisible.value=true
    }else{
    getArticleDetail(row.id).then(res=>{
        console.log(res,'编辑详情')
        currentArticle.value=res
        dialogVisible.value=true
    })
}
}
</script>
<template>
    <div>
        <PageHead title="知识文章">
            <template #buttons>
                <el-button @click="handleEdit({})" type="warning">新增</el-button>
            </template>
        </PageHead>
        <TableSearch :formItem="formItem" @search="handleSearch"></TableSearch>
        <el-table :data="tableData" style="width:100%;margin-top:25px;">
            <el-table-column width="450" label="文章标题" fixed="left">
                <template #default="scope">
                    <div style="display:flex; align-items:center">
                        <el-icon><timer /></el-icon>
                        <span>{{scope.row.title}}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="分类" width="200">
                <template #default="scope">
                    <div style="display:flex; align-items:center">
                        <el-icon><timer /></el-icon>
                        <span>{{categoryMap[scope.row.categoryId]}}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="authorName" width="150" label="作者"></el-table-column>
            <el-table-column prop="readCount" width="150" label="阅读量"></el-table-column>
            <el-table-column prop="updatedAt" width="150" label="发布时间"></el-table-column>
            <el-table-column label="操作" width="240" fixed="right">
                <template #default="scope">
                    <el-button @click="handleEdit(scope.row)" text type="primary">编辑</el-button>
                    <el-button v-if="scope.row.status===0||scope.row.status===2" text type="success">发布</el-button>
                    <el-button v-else text type="warning">下线</el-button>
                    <el-button text type="danger">删除</el-button>
                </template>
            </el-table-column>

        </el-table>
        <el-pagination
        style="margin-top:25px"
        layout="prev,pager,next"
        :page-size="pagination.size"
        :total="pagination.total"
        @change="handleChange"
        >
        
        </el-pagination>
        <ArticleDialog v-model:modelValue="dialogVisible" :article="currentArticle" :categories="categories" @success="handleSuccess"></ArticleDialog>
    </div>
</template>
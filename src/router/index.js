import { createRouter, createWebHistory } from 'vue-router'
import BackendLayout from '@/components/BackendLayout.vue'
import dashboard from '@/views/dashboard.vue'
import knowledge from '@/views/knowledge.vue'
import consultations from '@/views/consultations.vue'
import emotional from '@/views/emotional.vue'
//路由配置
const backendRoutes=[{
    path:'/back',
    component:BackendLayout,
    children:[
        {
            path:'dashboard',
            component:dashboard,
            meta:{
                title:'数据分析',
                icon:'PieChart'
            }
        },
        {
            path:'knowledge',
            component:knowledge,
            meta:{
                title:'知识文章',
                icon:'Document'
            }

        },
        {
            path:'consultations',
            component:consultations,
            meta:{
                title:'咨询记录',
                icon:'Message'
            }

        },
        {
            path:'emotional',
            component:emotional,
            meta:{
                title:'情绪日志',
                icon:'User'
            }

        }
    ]
}]

const router=createRouter({
    history:createWebHistory(),
    routes:backendRoutes
})

export default router
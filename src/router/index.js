import { createRouter, createWebHistory } from 'vue-router'
import BackendLayout from '@/components/BackendLayout.vue'
import dashboard from '@/views/dashboard.vue'
import knowledge from '@/views/knowledge.vue'
import consultations from '@/views/consultations.vue'
import emotional from '@/views/emotional.vue'
import AuthLayout from '@/components/AuthLayout.vue'
import Login from '@/views/login.vue'
import register from '@/views/register.vue'
//路由配置
const backendRoutes = [
    {
        path: '/back',
        redirect:'/back/dashboard',
        component: BackendLayout,
        children: [
            {
                path: 'dashboard',
                component: dashboard,
                meta: {
                    title: '数据分析',
                    icon: 'PieChart'
                }
            },
            {
                path: 'knowledge',
                component: knowledge,
                meta: {
                    title: '知识文章',
                    icon: 'Document'
                }

            },
            {
                path: 'consultations',
                component: consultations,
                meta: {
                    title: '咨询记录',
                    icon: 'Message'
                }

            },
            {
                path: 'emotional',
                component: emotional,
                meta: {
                    title: '情绪日志',
                    icon: 'User'
                }

            }
        ]
    },
    {
        path: '/auth',
        component: AuthLayout,
        children: [
            {
                path: 'login',
                component: Login,
                meta: {
                    title: '登录'
                }
            },
            {
                path:'register',
                component:register,
                meta:{
                    title:'注册'
                }

            }
        ]
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes: backendRoutes
})
//路由前置守卫
router.beforeEach((to,from,next)=>{
    const token=localStorage.getItem('token')
    if(token){
        const userInfo=JSON.parse(localStorage.getItem('userInfo'))
        if(userInfo.userType==2){
            if(to.path.startsWith('/back')){
                next()
            }else{
                next('/back/dashboard')
            }
        }else if (userInfo.userType==1){
            
        }
    }else{
        if(to.path.startsWith('/back')){
            next('/auth/login')
        }else{
            next()
        }
    }
})
export default router
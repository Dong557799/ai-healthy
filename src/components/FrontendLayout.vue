<script setup>
import { ref } from 'vue'
import { onMounted } from 'vue'
import { lgout } from '@/api/admin'
import { useRouter } from 'vue-router'
const router = useRouter()


const iconUrl = new URL('/src/assets/images/豆包.png', import.meta.url).href
const isLogin = ref(false)
const handleLogout=()=>{
    lgout().then(()=>{
        localStorage.removeItem('token')
        localStorage.removeItem('userInfo')
        router.push('/auth/login')
    })
}
onMounted(()=>{
    isLogin.value = localStorage.getItem('token') !== null
})
</script>
<template>
    <div class="frontend-layout">
        <div class="navbar-container">
            <div class="brand-section">
                <el-image style="width: 50px; height: 50px;" :src="iconUrl" alt="bot" class="brand-logo" />
                <h1 class="brand-name">
                    心理健康AI助手
                </h1>
            </div>
            <div class="nav-section">
                <router-link class="nav-link" to="/">首页</router-link>
                <router-link class="nav-link" to="/consultation" v-if="isLogin">AI咨询</router-link>
                <router-link class="nav-link" to="/emotion-diary" v-if="isLogin">情绪日志</router-link>
                <router-link class="nav-link" to="/knowledge">知识库</router-link>
                <el-button class="logout-btn" v-if="isLogin" @click="handleLogout">退出登录</el-button>
                <template v-else>
                    <router-link to="/auth/login" class="nav-link">登录</router-link>
                    <router-link to="/auth/register" class="nav-link">
                        <el-button type="warning">注册</el-button>
                    </router-link>
                </template>
            </div>
        </div>
        <div class="main-container">
            <router-view></router-view>
        </div>
        <div class="footer-container">
            <div class="footer-bottom">
                <p>
                    &copy; 2026 心理健康AI助手. YOU CAN DO EVERYTHING.
                </p>
            </div>
        </div>
    </div>
</template>
<style lang="scss" scoped>
.frontend-layout {
    background-color: #fff;

    .navbar-container {
        max-width: 1200px;
        height: 100%;
        margin: 0 auto;
        padding: 10px;
        display: flex;
        align-items: center;
        justify-content: space-between;

        .brand-section {
            display: flex;
            align-items: center;

            .brand-name {
                margin-left: 10px;
                font-size: 24px;
                font-weight: 600;
                color: #333;
            }
        }

        .nav-section {
            display: flex;
            align-items: center;
            gap: 40px;

            .nav-link {
                color: #4b5563;
                font-size: 16px;
                font-weight: 500;

                &:hover {
                    color: #4A90E2;
                }
            }
        }
    }

    .footer-container {
        background: #1f2937;
        color: white;
        padding: 15px 0;
        margin-top: auto;

        .footer-bottom {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 10px;
            text-align: center;
        }
    }
}
</style>
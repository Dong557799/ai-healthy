import axios from 'axios'
import { ElMessage } from 'element-plus'
import router from '@/router'

const service = axios.create({
    baseURL: '/api',//请求前缀
    timeout:5000,//超时时间
})
//请求拦截
service.interceptors.request.use(
    config => {
        //请求拦截
        const token = localStorage.getItem('token')
        if (token) {
            config.headers['token'] = token
        }
        return config
    },
    error => {
        return Promise.reject(error)
    }
)

//响应拦截
service.interceptors.response.use(
    response => {
        //响应拦截
        const { data, config } = response
        //处理业务状态码
        if(data.code==='200'){
            return data.data
        } else {
            if(data.code==='-1'){
                if (!config.url?.includes('/login')) {
                    ElMessage.error(data.msg || '登录过期请重新登陆')

                    localStorage.removeItem('token')
                    localStorage.removeItem('userInfo')
                    window.location.href = '/auth/login'
                } else {
                    ElMessage.error(data.msg || '登录过期请重新登陆')
                    return Promise.reject('网络请求失败')
                }
            }
        }
        return response
    },
    error => {
        return Promise.reject(error)
    }
)
export default service
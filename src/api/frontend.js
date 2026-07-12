import service from '@/utils/request'
export function register(data){
    return service.post('/user/add',data)
}
export const startSession=(data)=>{
    return service.post('/psychological-chat/session/start',data)
}
export function getSessionList(params){
    return service.get('/psychological-chat/sessions',{params})
}

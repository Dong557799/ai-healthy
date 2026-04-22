<script setup>
import { ref, reactive, computed } from 'vue'


const emit = defineEmits(['search'])
const formData = reactive({})
const props = defineProps({
    formItem: {
        type: Array,
        default: () => []
    }
})
const formItemAttrs = computed(() => {
    const { formItem } = props
    formItem.forEach(item => {
        item.col = { xs: 24, sm: 12, md: 8, lg: 6, xl: 6 }
    })
    return formItem
})
const isComp = (comp) => {
    return {
        input: 'elInput',
        select: 'elSelect'
    }[comp]
}
const handleSearch = () => {
    emit('search', formData)
    
}
const handleReset = (r) => {
    //先重置在查询
    if(!r){
        return
    }
    r.resetFields()
    emit('search',formData)
}
const ruleFromRef=ref()
</script>
<template>
    <el-form ref="ruleFromRef" :model="formData">
        <el-row :gutter="24">
            <template v-for="item in formItemAttrs" :key="item.prop">
                <el-col v-bind="item.col">
                    <el-form-item :label="item.label" :prop="item.prop">
                        <component v-model="formData[item.prop]" :is="isComp(item.comp)"
                            :placeholder="item.placeholder">
                            <template v-if="item.comp === 'select'">
                                <el-option label="全部" value=""></el-option>
                                <el-option v-for="opt in item.options" :key="opt.value" :label="opt.label"
                                    :value="opt.value">
                                </el-option>
                            </template>
                        </component>
                    </el-form-item>
                </el-col>
            </template>
        </el-row>
        <el-row>
            <el-button type="warning" @click="handleSearch">查询</el-button>
            <el-button type="warning" plain @click="handleReset(ruleFromRef)">重置</el-button>
        </el-row>
    </el-form>
</template>
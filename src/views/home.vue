<script setup>
const iconUrl = new URL("@/assets/images/首页图.jpg", import.meta.url).href
</script>
<template>
    <div class="home-container">
        <div class="content">
            <div class="text">
                <h2 class="title">
                    一次温暖的对话<br />
                    <span>化孤独为慰藉</span>
                </h2>
                <p class="description">
                    与AI助手进行一次温暖的对话,分享你的情感,获得支持。
                </p>
                <div class="hero-actions">
                    <el-button size="large" class="register-btn">开始倾诉，获得陪伴</el-button>
                    <el-button size="large" class="register-btn" style="border-color:#fff" color="transparent">记录心情，释放情感</el-button>
                </div>
            </div>
            <div class="robot">
                <img :src="iconUrl" alt="心理健康AI助手"
                    style="width: 250px; height: 250px; border-radius: 50%; overflow: hidden;">
            </div>
        </div>
    </div>
</template>
<style scoped lang="scss">
.home-container {
    background: linear-gradient(90deg, rgb(203, 186, 160) 0%, rgb(191, 127, 63) 100%) rgba(207, 166, 95, 0.95);
    color: white;
    padding: 5rem 0;
    height: calc(100vh - 285px);
    display: flex;
    align-items: center;
    justify-content: center;

    .content {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 30px;

        .text {
            width: 500px;

            .title {
                font-size: 45px;
                font-weight: bold;
                // line-height: 1.2;
                margin-bottom: 15px;

                .highlight-text {
                    color: #ffd700;
                }
            }

            .hero-actions {
                margin-top: 30px;
                display: flex;
                gap: 16px;

                // 注册按钮专属特效
                .register-btn {
                    position: relative;
                    overflow: hidden;
                    border: none;
                    transition: all 0.3s ease;

                    // 流动光条
                    &::before {
                        content: '';
                        position: absolute;
                        top: 0;
                        left: -100%;
                        width: 100%;
                        height: 100%;
                        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
                        animation: btnLightFlow 2.5s linear infinite;
                    }

                    // hover放大+金色外发光
                    &:hover {
                        transform: scale(1.06);
                        box-shadow: 0 0 20px rgba(255, 215, 0, 0.6);
                    }
                }
            }

            // 按钮流光动画
            @keyframes btnLightFlow {
                0% {
                    left: -100%;
                }

                100% {
                    left: 100%;
                }
            }
        }

        .robot {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 260px;
            height: 260px;
            border-radius: 50%;
            border: 2px solid rgba(255, 255, 255, 0.2);
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 100%);
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.3);
        }
    }
}
</style>
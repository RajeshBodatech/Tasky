<template>
  <div v-if="show" class="splash-screen">
    <div class="splash-content">
      <img src="https://cdn-icons-png.flaticon.com/512/3176/3176363.png" alt="Tasky Todo" class="splash-img" />
      <h1 class="splash-title animated-title">Welcome to Tasky</h1>
      <p class="splash-subtitle animated-subtitle">Turn your plan into actions</p>
      <div class="loader animated-loader"></div>
    </div>
  </div>
</template>

<script>
import Lottie from 'vue-lottie';

export default {
  name: 'SplashScreen',
  components: { lottie: Lottie },
  data() {
    return {
      show: true
    };
  },
  mounted() {
    // Animate splash out after 2.2s
    setTimeout(() => {
      this.show = false;
    }, 2200);
    // Animate title and subtitle
    setTimeout(() => {
      const title = document.querySelector('.animated-title');
      const subtitle = document.querySelector('.animated-subtitle');
      if (title) title.classList.add('pop-in');
      if (subtitle) subtitle.classList.add('fade-in');
    }, 300);
  }
};
</script>

<style scoped>
.splash-screen {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: linear-gradient(120deg, #f8fafc 0%, #a7c7e7 50%, #f7b267 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: fadeInBg 0.7s;
}
@keyframes fadeInBg {
  from { opacity: 0; }
  to { opacity: 1; }
}
.splash-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: rgba(255,255,255,0.92);
  padding: 40px 32px 32px 32px;
  border-radius: 24px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.12);
  animation: popInCard 0.7s;
}
@keyframes popInCard {
  0% { transform: scale(0.8); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}
.splash-img {
  width: 140px;
  height: 140px;
  margin-bottom: 18px;
  object-fit: contain;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(74,144,226,0.08);
  background: #eaf6ff;
  animation: floatImg 2.2s infinite alternate ease-in-out;
}
@keyframes floatImg {
  0% { transform: translateY(0); }
  100% { transform: translateY(-18px); }
}
.splash-title {
  font-size: 2.2rem;
  font-weight: 700;
  color: #2d3a4a;
  margin-bottom: 8px;
  letter-spacing: 1px;
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.5s cubic-bezier(.68,-0.55,.27,1.55);
}
.pop-in {
  opacity: 1 !important;
  transform: translateY(0) scale(1.08);
}
.splash-subtitle {
  font-size: 1.1rem;
  color: #4a6073;
  margin-bottom: 24px;
  text-align: center;
  opacity: 0;
  transition: opacity 0.7s;
}
.fade-in {
  opacity: 1 !important;
}
.loader {
  border: 5px solid #e3eaf2;
  border-top: 5px solid #4a90e2;
  border-radius: 50%;
  width: 38px;
  height: 38px;
  animation: spin 1s linear infinite;
  margin-top: 8px;
  box-shadow: 0 2px 8px rgba(74,144,226,0.08);
}
.animated-loader {
  animation: spin 0.7s linear infinite, bounce 1.2s infinite alternate;
}
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
@keyframes bounce {
  0% { transform: translateY(0); }
  100% { transform: translateY(-10px); }
}
</style>

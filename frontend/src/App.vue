
<template>
  <SplashScreen v-if="showSplash" />
  <router-view v-else />
</template>

<script>
import SplashScreen from './components/SplashScreen.vue';

export default {
  name: 'App',
  components: {
    SplashScreen
  },
  data() {
    return {
      showSplash: true
    };
  },
  mounted() {
    setTimeout(() => {
      this.showSplash = false;
    }, 2000); // Match SplashScreen duration
  }
}
</script>

<style>
#app {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>

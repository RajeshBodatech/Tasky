import Vue from 'vue/dist/vue.esm.js'
import App from './App.vue'
import VueRouter from 'vue-router';
import Signup from './components/Signup.vue';
import Signin from './components/Signin.vue';
import Dashboard from './components/Dashboard.vue';

Vue.use(VueRouter);

const routes = [
    { path: '/signup', component: Signup },
    { path: '/signin', component: Signin },
    { path: '/dashboard', component: Dashboard },
    { path: '/', redirect: '/signin' }
];

const router = new VueRouter({
    mode: 'history',
    routes
});

new Vue({
    router,
    render: h => h(App)
}).$mount('#app');

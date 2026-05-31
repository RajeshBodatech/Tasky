<template>
    <div>
        <div class="container">
        <div class="card">
        <h1>Create Account</h1>
        <p>Start organising your life today</p>
        <form @submit.prevent="handleSignup">
        <div class="input-container">
            <i class="fas fa-envelope icon"></i>
            <input type="email" v-model="emailAddress" placeholder="Email address" required />
        </div>
        <div class="input-container">
            <i class="fas fa-lock icon"></i>
            <input type="password" v-model="password" placeholder="Password" required />
        </div>
        <button type="submit" :disabled="loading">{{ loading ? 'Creating...' : 'Create Account' }}</button>
        <p v-if="error" class="error">{{ error}}</p>
        <p v-if="success" class="success">{{ success }}</p>
        <h5>Already have an account? <router-link to="/signin">Sign in</router-link></h5>
        </form>
        </div>
        </div>
    </div>
</template>

<script>
     export default {
         name : 'Signup',
         data() {
                return {
                    emailAddress:'',
                    password:'',
                    loading:false,
                    error:'',
                    success:''
                }
         },
         methods: {
            async handleSignup() {
                this.error = '';
                this.success = '';
                
                if(!this.emailAddress || !this.password) {
                    this.error = 'Email and Password are required';
                    return;
                }
                this.loading = true;
                try {
                    // Simulate an API call with a delay
                    const response = await fetch('http://localhost:1337/api/v1/users/signup', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            emailAddress: this.emailAddress,
                            password: this.password
                        })
                    });
                    const data = await response.json();
                    if(!response.ok) {
                        this.error = data.message || 'Signup failed';
                        return;
                    }
                    this .success = 'Account created successfully! Redirecting to sign in...';
                    setTimeout(() => {
                        this.$router.push('/signin');
                    }, 2000);
                } catch (err) {
                    this.error = 'Network error: ' + err.message;
                } finally {
                    this.loading = false;
            }
         }
     }
    }
</script>
<style>
    .container
    {
        margin-top: 200px;
    }
.card{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 16px 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border: 1px solid #e5e7eb;
  transition: box-shadow 0.3s ease, transform 0.2s ease;
      width: 400px;
    margin: 0 auto;    display: flex;
    flex-direction: column;
    align-items: center;}
    .card h1
    {
    font-size: 30px;
    font-style: italic;
    font-family: system-ui;
    font-weight: 700;
    }
    .card p{
    color: maroon;
    font-size: 17px;
    font-weight: 200;
    margin-top:-10px;
    }
    .card input{
     width: 300px;
    height: 40px;
    display: block;
    margin: auto;
    border-radius: 5px;
    line-height: 2px;
    font-size: 15px;
    font-weight: 400;
    color: black;
    --background: 0 10% 100%;
    background-color: hsl(var(--background));
    border:1px solid gray;
    padding-left: 40px;
    transition: border-color 0.3s ease, box-shadow 0.3s ease;

    }
    .input-container {
        position: relative;
        width: 300px;
        margin: auto;
        margin-bottom: 20px;
    }
    .icon {
        position: absolute;
        left: 10px;
        top: 50%;
        transform: translateY(-50%);
        color: gray;
    }
    .card input:focus {
        border-color: #dc4d1a;
        box-shadow: 0 0 5px rgba(220, 77, 26, 0.5);
    }
    .card button{
    width: 290px;
    height: 40px;
    border-radius: 10px;
    border: 1px solid;
    color: white;
    background: #dc4d1a;
    margin-left:20px;;
    }
    .card button:hover{
        cursor: pointer;
    }
    .card h5{
    margin-top: 20px;
    }
    .error{
        color:red;
        font-size:14px;
        margin-top:10px;
    }
    .success{
        color:green;
        font-size:14px;
        margin-top:10px;
    }
</style>
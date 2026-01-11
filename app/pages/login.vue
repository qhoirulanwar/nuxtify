<template>
  <v-container fluid class="login-container pa-0">
    <v-row no-gutters class="fill-height">
      <!-- Left Side - Login Form -->
      <v-col cols="12" md="6" class="d-flex align-center justify-center pa-6">
        <div class="login-form-wrapper">
          <!-- Logo/Brand -->
          <div class="text-center mb-8">
            <BaseIcon icon="mdi-shield-lock" size="64" color="primary" class="mb-4" />
            <h1 class="text-h4 font-weight-bold mb-2">Welcome Back</h1>
            <p class="text-body-1 text-medium-emphasis">
              Sign in to your account to continue
            </p>
          </div>

          <!-- Login Form Card -->
          <BaseCard class="pa-8 login-card">
            <v-form @submit.prevent="handleLogin">
              <!-- Email Field -->
              <div class="mb-4">
                <label class="text-body-2 font-weight-medium mb-2 d-block">
                  Email Address
                </label>
                <BaseTextField
                  v-model="email"
                  type="email"
                  placeholder="Enter your email"
                  prepend-inner-icon="mdi-email-outline"
                  :rules="[rules.required, rules.email]"
                  required
                />
              </div>

              <!-- Password Field -->
              <div class="mb-4">
                <label class="text-body-2 font-weight-medium mb-2 d-block">
                  Password
                </label>
                <BaseTextField
                  v-model="password"
                  :type="showPassword ? 'text' : 'password'"
                  placeholder="Enter your password"
                  prepend-inner-icon="mdi-lock-outline"
                  :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
                  :rules="[rules.required]"
                  required
                  @click:append-inner="showPassword = !showPassword"
                />
              </div>

              <br>
              <!-- Remember Me & Forgot Password -->
              <!-- <div class="d-flex align-center justify-space-between mb-6">
                <v-checkbox
                  v-model="rememberMe"
                  label="Remember me"
                  color="primary"
                  density="compact"
                  hide-details
                />
                <a href="#" class="text-primary text-decoration-none text-body-2 font-weight-medium">
                  Forgot Password?
                </a>
              </div> -->

              <!-- Login Button -->
              <BaseButton
                type="submit"
                color="primary"
                size="large"
                block
                :loading="loading"
                class="mb-4"
              >
                Sign In
              </BaseButton>

              <!-- Divider -->
              <!-- <div class="d-flex align-center my-6">
                <v-divider />
                <span class="px-4 text-body-2 text-medium-emphasis">OR</span>
                <v-divider />
              </div> -->

              <!-- Social Login Buttons -->
              <!-- <div class="d-flex gap-3 mb-6">
                <BaseButton
                  variant="outlined"
                  color="grey-darken-1"
                  block
                  @click="handleSocialLogin('google')"
                >
                  <BaseIcon icon="mdi-google" class="mr-2" />
                  Google
                </BaseButton>
              </div> -->

              <!-- Sign Up Link -->
              <!-- <div class="text-center">
                <span class="text-body-2 text-medium-emphasis">
                  Don't have an account?
                </span>
                <a href="#" class="text-primary text-decoration-none text-body-2 font-weight-medium ml-1">
                  Sign Up
                </a>
              </div> -->
            </v-form>
          </BaseCard>

          <!-- Footer -->
          <div class="text-center mt-6">
            <p class="text-body-2 text-medium-emphasis">
              © {{ new Date().getFullYear() }} Modern Dashboard. All rights reserved.
            </p>
          </div>
        </div>
      </v-col>

      <!-- Right Side - Decorative Background -->
      <v-col cols="12" md="6" class="d-none d-md-flex login-container pa-0">
        <div class="login-hero">
          <div class="hero-content">
            <BaseIcon icon="mdi-view-dashboard" size="120" color="white" class="mb-6 hero-icon" />
            <h2 class="text-h3 font-weight-bold text-white mb-4">
              Modern Dashboard
            </h2>
            <p class="text-h6 text-white text-opacity-90">
              Manage your business with powerful analytics and insights
            </p>
            
            <!-- Feature List -->
            <div class="mt-8">
              <div v-for="feature in features" :key="feature.title" class="feature-item mb-4">
                <BaseIcon :icon="feature.icon" color="white" size="24" class="mr-3" />
                <div>
                  <div class="text-white font-weight-medium">{{ feature.title }}</div>
                  <div class="text-white text-opacity-75 text-body-2">{{ feature.description }}</div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Decorative Elements -->
          <div class="hero-decoration decoration-1"></div>
          <div class="hero-decoration decoration-2"></div>
          <div class="hero-decoration decoration-3"></div>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseCard from '~/components/ui/BaseCard.vue'
import BaseTextField from '~/components/ui/BaseTextField.vue'
import BaseButton from '~/components/ui/BaseButton.vue'
import BaseIcon from '~/components/ui/BaseIcon.vue'

// Use auth layout (no sidebar/app bar)
definePageMeta({
  layout: 'auth'
})

// Form state
const email = ref('')
const password = ref('')
const showPassword = ref(false)
const rememberMe = ref(false)
const loading = ref(false)

// Validation rules
const rules = {
  required: (value: string) => !!value || 'This field is required',
  email: (value: string) => {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return pattern.test(value) || 'Invalid email address'
  }
}

// Features for hero section
const features = [
  {
    icon: 'mdi-chart-line',
    title: 'Real-time Analytics',
    description: 'Track your metrics in real-time'
  },
  {
    icon: 'mdi-shield-check',
    title: 'Secure & Reliable',
    description: 'Enterprise-grade security'
  },
  {
    icon: 'mdi-lightning-bolt',
    title: 'Lightning Fast',
    description: 'Optimized for performance'
  }
]

// Handle login
const handleLogin = async () => {
  loading.value = true
  try {
    // TODO: Implement actual login logic
    await new Promise(resolve => setTimeout(resolve, 1500))
    console.log('Login:', { email: email.value, password: password.value, rememberMe: rememberMe.value })
    // Navigate to dashboard after successful login
    // navigateTo('/')
  } catch (error) {
    console.error('Login failed:', error)
  } finally {
    loading.value = false
  }
}

// Handle social login
const handleSocialLogin = (provider: string) => {
  console.log('Social login with:', provider)
  // TODO: Implement social login logic
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
}

.login-form-wrapper {
  width: 100%;
  max-width: 480px;
}

.login-card {
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.login-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.12);
}

.login-hero {
  position: relative;
  width: 100%;
  background: linear-gradient(135deg, #e66d62 0%, #d45a50 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4rem;
  overflow: hidden;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 500px;
}

.hero-icon {
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

.feature-item {
  display: flex;
  align-items: flex-start;
  animation: slideInRight 0.6s ease-out;
}

.feature-item:nth-child(1) {
  animation-delay: 0.1s;
}

.feature-item:nth-child(2) {
  animation-delay: 0.2s;
}

.feature-item:nth-child(3) {
  animation-delay: 0.3s;
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.hero-decoration {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
}

.decoration-1 {
  width: 400px;
  height: 400px;
  top: -100px;
  right: -100px;
  animation: pulse 4s ease-in-out infinite;
}

.decoration-2 {
  width: 300px;
  height: 300px;
  bottom: -50px;
  left: -50px;
  animation: pulse 5s ease-in-out infinite;
  animation-delay: 1s;
}

.decoration-3 {
  width: 200px;
  height: 200px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: pulse 6s ease-in-out infinite;
  animation-delay: 2s;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 0.3;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.5;
  }
}

/* Gap utility for older browsers */
.gap-3 {
  gap: 12px;
}

/* Smooth transitions */
* {
  transition: all 0.2s ease;
}

/* Focus states */
:deep(.v-field--focused) {
  box-shadow: 0 0 0 3px rgba(230, 109, 98, 0.1);
}

/* Button hover effects */
:deep(.v-btn) {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

:deep(.v-btn:hover) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

:deep(.v-btn:active) {
  transform: translateY(0);
}
</style>

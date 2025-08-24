<template>
  <div class="profile-container">
    <h2>Profile</h2>
    
    <div v-if="user">
      <div class="profile-card">
        <h3>User Profile</h3>
        <div class="profile-info">
          <p><strong>Name:</strong> {{ user.name }}</p>
          <p><strong>Email:</strong> {{ user.email }}</p>
          <p><strong>Role:</strong> {{ user.role }}</p>
        </div>
      </div>
      <p>You are logged in and your profile information is shared across all micro frontends.</p>
    </div>
    
    <div v-else class="login-section">
      <p>Please log in to view your profile.</p>
      <ui-button @click="login" class="login-button">Login</ui-button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Profile',
  data() {
    return {
      user: null,
      authStore: null,
      unsubscribe: null
    };
  },
  async mounted() {
    try {
      // Import the shared state
      const stateModule = await import('sharedState/store');
      this.authStore = stateModule.authStore;
      
      // Get initial state
      this.user = this.authStore.getState().user;
      
      // Subscribe to changes
      this.unsubscribe = this.authStore.subscribe(
        state => {
          this.user = state.user;
        }
      );
    } catch (error) {
      console.error('Failed to load auth store:', error);
    }
  },
  beforeUnmount() {
    // Clean up subscription
    if (this.unsubscribe) {
      this.unsubscribe();
    }
  },
  methods: {
    login() {
      // Sample user data for login
      const user = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        role: 'User'
      };
      
      if (this.authStore) {
        this.authStore.login(user);
      }
    }
  }
};
</script>

<style scoped>
.profile-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.profile-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
  background-color: #f9f9f9;
}

.profile-info {
  margin-top: 15px;
}

.login-section {
  text-align: center;
  margin-top: 30px;
}

.login-button {
  margin-top: 15px;
}
</style>

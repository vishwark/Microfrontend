<template>
  <div class="app-container">
    <Profile />
  </div>
</template>

<script>
import Profile from './components/Profile.vue';

export default {
  name: 'App',
  components: {
    Profile
  }
};
</script>

<style>
.app-container {
  font-family: Arial, sans-serif;
  padding: 20px;
}
</style>

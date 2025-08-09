<template>
  <div id="app">
    <nav>
      <router-link to="/">Home</router-link> |
      <router-link to="/about">About</router-link>
    </nav>
    <router-view />
  </div>
</template>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}

nav {
  margin-bottom: 2rem;
}

nav a {
  margin: 0 0.5rem;
  color: #42b983;
  text-decoration: none;
}

nav a.router-link-exact-active {
  color: #35495e;
  font-weight: bold;
}
</style>
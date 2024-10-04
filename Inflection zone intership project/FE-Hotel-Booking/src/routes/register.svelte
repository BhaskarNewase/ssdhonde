<script>
	import Header from "../lib/components/Header.svelte";

    let email = '';
    let password = '';
  </script>
  
  <Header activePage="register" />
  
  <div class="container mx-auto mt-8">
    <div class="max-w-md mx-auto bg-white p-6 rounded-md shadow-md">
      <h2 class="text-2xl font-bold mb-4">Register</h2>
      <form>
        <input type="email" placeholder="Email" bind:value={email} class="border p-2 rounded w-full mb-4">
        <input type="password" placeholder="Password" bind:value={password} class="border p-2 rounded w-full mb-4">
        <button class="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-600 w-full">Register</button>
      </form>
    </div>
  </div>
  
<script context="module" lang="ts">
  import type { PageLoad } from '@sveltejs/kit';
  import Header from '../../lib/components/Header.svelte'; // Ensure the correct path

  export const load: PageLoad = async ({ params }) => {
    const response = await fetch(`http://localhost:7272/api/v1/hotel/${params.id}`);
    const data = await response.json();
    return {
      props: {
        hotel: data.Data.Hotel
      }
    };
  };
</script>

<script lang="ts">
  export let hotel: {
    id: string;
    Name: string;
    Description: string;
    Email: string;
    AddressId: string;
    CheckInTime: string;
    CheckOutTime: string;
    OwnerUserId: string;
    Photos: string;
    Phone: string;
  };
</script>

<Header activePage="stays" />

<div class="container mx-auto mt-4">
  <div class="flex flex-col md:flex-row">
    <div class="md:w-2/3 p-4">
      <h1 class="text-3xl font-bold mb-4">{hotel.Name}</h1>
      <div class="grid grid-cols-2 gap-4 mb-4">
        <img src="/images/hotel-placeholder.jpg" alt={hotel.Name} class="w-full h-64 object-cover rounded-md">
        <img src="/images/hotel-placeholder.jpg" alt={hotel.Name} class="w-full h-64 object-cover rounded-md">
        <!-- Add more images as needed -->
      </div>
      <p class="text-gray-700">{hotel.Description}</p>
    </div>
    <div class="md:w-1/3 p-4">
      <div class="bg-white shadow-md rounded-md p-4 mb-4">
        <h2 class="text-xl font-bold mb-2">Good 7.7</h2>
        <p>5311 reviews</p>
      </div>
      <div class="bg-white shadow-md rounded-md p-4">
        <h2 class="text-xl font-bold mb-2">Reserve</h2>
        <p>9 nights, 2 adults, 1 child</p>
        <p class="text-blue-700 text-2xl font-bold">₹ 136,920</p>
        <p class="text-sm text-gray-500">+ ₹ 24,646 taxes and charges</p>
        <button class="bg-blue-700 text-white px-4 py-2 rounded mt-4 hover:bg-blue-600 w-full">Reserve</button>
      </div>
    </div>
  </div>
</div>

<script lang="ts">
	import { hotels } from '../stores/hotels';
	import Header from '../lib/components/Header.svelte';
	import Search from '../lib/components/Search.svelte';
	import HotelCard from '../lib/components/HotelCard.svelte';
	import { onMount } from 'svelte';
	import type { Writable } from 'svelte/store';
  
	interface Hotel {
	  id: number;
	  Name: string;
	  Description: string;
	  Email: string;
	  AddressId: string;
	  CheckInTime: string;
	  CheckOutTime: string;
	  OwnerUserId: string;
	  Photos: string;
	  Phone: string;
	}
  
	let hotelList: Hotel[] = [];
  
	hotels.subscribe((value: Hotel[]) => {
	  hotelList = value;
	});
  
	onMount(async () => {
	  try {
		const response = await fetch(`http://localhost:7272/api/v1/hotel/search`);
		const data = await response.json();
		if (data.Status === "success" && Array.isArray(data.Data?.HotelRecords?.Items)) {
		  hotels.set(data.Data.HotelRecords.Items);
		} else {
		  console.error('Expected an array of hotels but received:', data);
		  hotels.set([]); // Set to an empty array in case of failure
		}
	  } catch (error) {
		console.error('Error fetching hotels:', error);
		hotels.set([]); // Set to an empty array in case of error
	  }
	});
  </script>
  
  <Header activePage="home" />
  <Search />
  
  <div class="container mx-auto mt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
	{#if Array.isArray(hotelList) && hotelList.length > 0}
	  {#each hotelList as hotel}
		<HotelCard {hotel} />
	  {/each}
	{:else}
	  <p>No hotels found.</p>
	{/if}
  </div>
  
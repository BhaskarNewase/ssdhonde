<script>
    import "../app.css";
  </script>
  
  <slot />
  

<footer class="flex justify-between h-10 items-center px-10 fixed bottom-0 bg-white w-screen">
	<div class="flex text-sm font-base space-x-2">
		<p>© 2024 Hotel.Booking, Inc.</p>
		<p>.</p>
		<p>Privacy</p>
		<p>Terms</p>
		<p>.</p>
		<p>Sitemap</p>
		<p>Company details</p>
	</div>
	<div class="flex text-sm font-medium space-x-2">
		<span>
			<svg class="h-8 w-8 p-1 text-black-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
				/>
			</svg>
		</span>
		<p>English (IN)</p>
		<div class="flex justify-around items-center">
			<svg
				class="h-6 w-6 text-Black-500"
				width="24"
				height="24"
				viewBox="0 0 24 24"
				stroke-width="2"
				stroke="currentColor"
				fill="none"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<path stroke="none" d="M0 0h24v24H0z" />
				<path d="M18 6h-11h3a4 4 0 0 1 0 8h-3l6 6" />
				<line x1="7" y1="10" x2="18" y2="10" /></svg
			>
			<p>INR</p>
		</div>
		<p>Support & Resources</p>
	</div>
</footer>

<style>
	@import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@1,500&display=swap');

	:global(*) {
		margin: -0;
		padding: -0;
		box-sizing: border-box;
		text-decoration: none;
	}

	:root{
		--primary:#0077b6;
		--secondary:#48cae4
	}
</style>

<script>
    export let activePage = 'home';
</script>

<header class="bg-blue-700 text-white p-4 sticky top-0 z-50">
    <div class="container mx-auto flex justify-between items-center">
        <div class="text-2xl font-bold">DreamStay.com</div>
        <nav class="space-x-4 flex items-center">
        <a href="/" class="hover:underline {activePage === 'home' ? 'underline' : ''} flex items-center">
            <span class="material-icons">hotel</span>
        </a>
        <a href="/flights" class="hover:underline {activePage === 'flights' ? 'underline' : ''}">Flights</a>
        <a href="/car-rentals" class="hover:underline {activePage === 'car-rentals' ? 'underline' : ''}">Car Rentals</a>
        <a href="/attractions" class="hover:underline {activePage === 'attractions' ? 'underline' : ''}">Attractions</a>
        <a href="/airport-taxis" class="hover:underline {activePage === 'airport-taxis' ? 'underline' : ''}">Airport Taxis</a>
        </nav>
        <div class="flex items-center">
        <span class="mr-4">INR</span>
        <a href="/login" class="mr-4 hover:underline">Login</a>
        <a href="/register" class="bg-white text-blue-700 px-4 py-2 rounded hover:bg-gray-200">Register</a>
        </div>
    </div>
</header>
  
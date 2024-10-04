
<body>
    
<div class="relative bg-white ">
    <!-- Header -->
    <header class="flex justify-between items-center p-4">
        <a href="" class="gap-2 items-center flex fixed top-0 left-0 right-0  ">
            <svg
				class="h-8 w-8 text-red-500 object-cover max-w-12 max-h-12 "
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
				<line x1="3" y1="21" x2="21" y2="21" />
				<path d="M5 21v-14l8 -4v18" /> <path d="M19 21v-10l-6 -4" />
				<line x1="9" y1="9" x2="9" y2="9.01" />
				<line x1="9" y1="12" x2="9" y2="12.01" />
				<line x1="9" y1="15" x2="9" y2="15.01" />
				<line x1="9" y1="18" x2="9" y2="18.01" /></svg
                
			>
            <span class=" text-lg font-medium font-display cursor-pointer">DreamStay</span>

        </a>
            <div class="text-gray-700  fixed top-0 right-0 "> DreamStay place</div>
    </header>

    <!-- Main Content -->
    <div class="relative flex items-center justify-center h-screen bg-cover bg-center">
        <div class="absolute inset-0 bg-white bg-opacity-70"></div>
        <div class="relative z-10 p-8 bg-white rounded-lg shadow-lg">
            <h1 class="text-3xl font-bold mb-2">Holiday rentals in Tucson</h1>
            <p class="text-gray-700 mb-4">Find and book unique accommodation on Airbnb</p>
            <form class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700" for="location">LOCATION</label>
                    <input class="w-full p-2 border border-gray-300 rounded" id="location" type="text" value="Tucson, AZ" readonly>
                </div>
                <div class="flex space-x-4">
                    <div class="flex-1">
                        <label class="block text-sm font-medium text-gray-700" for="checkin">CHECK IN</label>
                        <input class="w-full p-2 border border-gray-300 rounded" id="checkin" type="text" placeholder="Add Date">
                    </div>
                    <div class="flex-1">
                        <label class="block text-sm font-medium text-gray-700" for="checkout">CHECK OUT</label>
                        <input class="w-full p-2 border border-gray-300 rounded" id="checkout" type="text" placeholder="Add Date">
                    </div>
                </div>
                <button type="submit" class="w-full bg-pink-500 text-white py-2 rounded font-semibold">Search</button>
            </form>
        </div>
    </div>
</div>

<!-- holiday rental -->

<div class="max-w-6xl mx-auto py-2">
    <h2 class="text-3xl font-bold text-gray-900 mb-4">Holiday rentals for every style</h2>
    <p class="text-gray-600 mb-8">Get the amount of space that is right for you</p>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Card 1 -->
        <div class="bg-white shadow-lg rounded-lg overflow-hidden">
            <img class="w-full h-64 object-cover" src="rentalT1.png" alt="Villas">
            <div class="p-4">
                <h3 class="text-lg font-semibold">Villas</h3>
                <p class="text-gray-600 mt-2">Luxurious estates for the ultimate escape</p>
            </div>
        </div>
        <!-- Card 2 -->
        <div class="bg-white shadow-lg rounded-lg overflow-hidden">
            <img class="w-full h-64 object-cover" src="rentalT1.png" alt="Cottages">
            <div class="p-4">
                <h3 class="text-lg font-semibold">Cottages</h3>
                <p class="text-gray-600 mt-2">Quaint homes, peaceful surroundings</p>
            </div>
        </div>
        <!-- Card 3 -->
        <div class="bg-white shadow-lg rounded-lg overflow-hidden">
            <img class="w-full h-64 object-cover" src="rentalT1.png" alt="Houses">
            <div class="p-4">
                <h3 class="text-lg font-semibold">Houses</h3>
                <p class="text-gray-600 mt-2">A space that's all yours, with room for everyone</p>
            </div>
        </div>
    </div>
</div>
<!-- end -->

<!-- amenities -->
<div class="max-w-6xl mx-auto py-12">
    <h2 class="text-2xl font-bold text-gray-900 mb-6">Popular amenities for Tucson holiday rentals</h2>
    
    <div class="grid grid-cols-1 md:grid-cols-5 gap-6">
        <!-- Card 1 -->
        <div class="flex items-center justify-center bg-white shadow-md rounded-lg p-4">
            <div class="text-center">
                <svg class="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 1v4m-6.12.88l1.41 1.41M4 12H1m3.88 6.12l1.41-1.41M12 19v4m6.12-1.88l-1.41-1.41M20 12h3M17.12 6.12l-1.41 1.41M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                <p class="text-gray-700 font-semibold">Kitchen</p>
            </div>
        </div>
        <!-- Card 2 -->
        <div class="flex items-center justify-center bg-white shadow-md rounded-lg p-4">
            <div class="text-center">
                <svg class="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M9 16h6M8 20h8M12 4V1m-4 3v4M8 5h.01M4 12h.01M4 8h.01M4 16h.01M4 20h.01M8 12h.01M12 12h.01M16 12h.01M20 12h.01M16 8h.01M20 8h.01M20 16h.01M20 20h.01M16 16h.01M12 16h.01"></path>
                </svg>
                <p class="text-gray-700 font-semibold">Wifi</p>
            </div>
        </div>
        <!-- Card 3 -->
        <div class="flex items-center justify-center bg-white shadow-md rounded-lg p-4">
            <div class="text-center">
                <svg class="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 14.87A2.5 2.5 0 1019 18h-4.5l3.16-3.13L15.8 13l-.8.73M10.38 8.59c.4.25.62.72.62 1.2a1.37 1.37 0 11-2.75 0c0-.48.22-.95.62-1.2M14.38 8.59c.4.25.62.72.62 1.2a1.37 1.37 0 11-2.75 0c0-.48.22-.95.62-1.2M7 15.5h10M8.16 17.87L6 20m6 1h4.5m-1.62-5.27L12 15.5l-1.62 1.24"></path>
                </svg>
                <p class="text-gray-700 font-semibold">Pool</p>
            </div>
        </div>
        <!-- Card 4 -->
        <div class="flex items-center justify-center bg-white shadow-md rounded-lg p-4">
            <div class="text-center">
                <svg class="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 13a4 4 0 01-8 0H6.4C5.599 13 5 12.401 5 11.6V6.4C5 5.599 5.599 5 6.4 5h11.2C18.401 5 19 5.599 19 6.4v5.2c0 .801-.599 1.4-1.4 1.4H16m-3-5v3"></path>
                </svg>
                <p class="text-gray-700 font-semibold">Free parking on premises</p>
            </div>
        </div>
        <!-- Card 5 -->
        <div class="flex items-center justify-center bg-white shadow-md rounded-lg p-4">
            <div class="text-center">
                <svg class="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4V1m0 0v3m0 0h.01M12 20v-3m0 0v3m0 0h-.01M4 12H1m0 0h3m0 0v.01M20 12h3m0 0h-3m0 0v-.01M16.242 7.757l2.121-2.121m0 0l-2.121 2.121M7.757 16.242l-2.121 2.121m0 0l2.121-2.121M16.242 16.242l2.121 2.121m0 0l-2.121-2.121M7.757 7.757L5.636 5.636m0 0l2.121 2.121M12 8v8m4-4H8m0 0h8"></path>
                </svg>
                <p class="text-gray-700 font-semibold">Air conditioning</p>
            </div>
        </div>
    </div>
</div>

<!-- quick stats -->
<div class="max-w-6xl mx-auto py-12">
    <h2 class="text-2xl font-bold text-gray-900 mb-6">Quick stats about holiday rentals in Tucson</h2>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Card 1 -->
        <div class="bg-white shadow-md rounded-lg p-6">
            <div class="flex items-center space-x-3">
                <svg class="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l-3-1-2 2m0 0l3-1 3 1m-3-1l-3-1m0 0v-1a4 4 0 110-8h7a4 4 0 110 8v1M9 4h.01M15 4h.01M4 7h.01M20 7h.01M9 16h.01M15 16h.01"></path>
                </svg>
                <div>
                    <h3 class="text-lg font-semibold text-gray-900">Total rentals</h3>
                    <p class="text-gray-600">4.8T properties</p>
                </div>
            </div>
        </div>
        <!-- Card 2 -->
        <div class="bg-white shadow-md rounded-lg p-6">
            <div class="flex items-center space-x-3">
                <svg class="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 12V8m0 0l2 2m-2-2L10 10m4 4H8m0 0l-2 2m2-2l2 2m-4-4v4m8-4v4m4-4H4m8-4V8m0 0h.01"></path>
                </svg>
                <div>
                    <h3 class="text-lg font-semibold text-gray-900">Total number of reviews</h3>
                    <p class="text-gray-600">1.8L reviews</p>
                </div>
            </div>
        </div>
        <!-- Card 3 -->
        <div class="bg-white shadow-md rounded-lg p-6">
            <div class="flex items-center space-x-3">
                <svg class="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 17.75L5.226 20H18.774L16 17.75m-8 0H2V2h20v15.75h-6m-2 0v5H10v-5z"></path>
                </svg>
                <div>
                    <h3 class="text-lg font-semibold text-gray-900">Family-friendly rentals</h3>
                    <p class="text-gray-600">2.7T properties are a good fit for families</p>
                </div>
            </div>
        </div>
        <!-- Card 4 -->
        <div class="bg-white shadow-md rounded-lg p-6">
            <div class="flex items-center space-x-3">
                <svg class="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <div>
                    <h3 class="text-lg font-semibold text-gray-900">Pet-friendly rentals</h3>
                    <p class="text-gray-600">1.8T properties allow pets</p>
                </div>
            </div>
        </div>
        <!-- Card 5 -->
        <div class="bg-white shadow-md rounded-lg p-6">
            <div class="flex items-center space-x-3">
                <svg class="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <div>
                    <h3 class="text-lg font-semibold text-gray-900">Rentals with a pool</h3>
                    <p class="text-gray-600">1.8T properties have a pool</p>
                </div>
            </div>
        </div>
        <!-- Card 6 -->
        <div class="bg-white shadow-md rounded-lg p-6">
            <div class="flex items-center space-x-3">
                <svg class="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <div>
                    <h3 class="text-lg font-semibold text-gray-900">Rentals with dedicated workspaces</h3>
                    <p class="text-gray-600">2.9T properties have a dedicated workspace</p>
                </div>
            </div>
        </div>
    </div>
</div>
</body>

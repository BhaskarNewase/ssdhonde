<body>
    <div class="relative bg-white">
        <!-- Header -->
        <header class="flex justify-between items-center p-4">
            <a href="/" class="gap-2 items-center flex  fixed top-0 left-0 right-0 ">
            <svg
				class="h-8 w-8 text-red-500 object-cover max-w-12 max-h-12"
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
            <div class="text-gray-700 fixed top-0 right-0 "> DreamStay place</div>
        </header>

        <!-- Main Content -->
        <div class="relative flex items-center justify-center h-screen bg-cover bg-center" style="background-image: url('path/to/your-image.jpg');">
            <div class="absolute inset-0 bg-white bg-opacity-70"></div>
            <div class="relative z-10 p-8 bg-white rounded-lg shadow-lg">
                <h1 class="text-3xl font-bold mb-2">Pet-friendly holiday rentals in Canmore</h1>
                <p class="text-gray-700 mb-4">Find and book unique pet-friendly homes on Airbnb</p>
                <form class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700" for="location">LOCATION</label>
                        <input class="w-full p-2 border border-gray-300 rounded" id="location" type="text" value="Canmore, Canada" readonly>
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
          <!-- hotel rental -->
    <div class="max-w-6xl mx-auto py-12">
        <h1 class="text-3xl font-bold text-gray-900">Holiday rentals for every style</h1>
        <p class="text-gray-600 mb-8">Get the amount of space that is right for you</p>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-white shadow-lg rounded-lg overflow-hidden">
                <img class="w-full h-48 object-cover" src="rental1.png" alt="Cabins">
                <div class="p-4">
                    <h2 class="text-xl font-semibold">Cabins</h2>
                    <p class="text-gray-600 mt-2">Kick off your hiking boots at these rustic lodgings</p>
                </div>
            </div>
            <div class="bg-white shadow-lg rounded-lg overflow-hidden">
                <img class="w-full h-48 object-cover" src="rental2.png" alt="Flats">
                <div class="p-4">
                    <h2 class="text-xl font-semibold">Flats</h2>
                    <p class="text-gray-600 mt-2">Convenient locations with everyday essentials</p>
                </div>
            </div>
            <div class="bg-white shadow-lg rounded-lg overflow-hidden">
                <img class="w-full h-48 object-cover" src="rental3.png" alt="Houses">
                <div class="p-4">
                    <h2 class="text-xl font-semibold">Houses</h2>
                    <p class="text-gray-600 mt-2">A space that's all yours, with room for everyone</p>
                </div>
            </div>
        </div>
    </div>

    <!-- amenities -->
    <div class="max-w-6xl mx-auto py-12">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">Popular amenities for Canmore pet-friendly home rentals</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div class="flex items-center justify-center bg-white shadow-md rounded-lg p-4">
                <div class="text-center">
                    <svg class="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 1v4m-6.12.88l1.41 1.41M4 12H1m3.88 6.12l1.41-1.41M12 19v4m6.12-1.88l-1.41-1.41M20 12h3M17.12 6.12l-1.41 1.41M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                    <p class="text-gray-700 font-semibold">Kitchen</p>
                </div>
            </div>
            <div class="flex items-center justify-center bg-white shadow-md rounded-lg p-4">
                <div class="text-center">
                    <svg class="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M9 16h6M8 20h8M12 4V1m-4 3v4M8 5h.01M4 12h.01M4 8h.01M4 16h.01M4 20h.01M8 12h.01M12 12h.01M16 12h.01M20 12h.01M16 8h.01M20 8h.01M20 16h.01M20 20h.01M16 16h.01M12 16h.01"></path>
                    </svg>
                    <p class="text-gray-700 font-semibold">Wifi</p>
                </div>
            </div>
            <div class="flex items-center justify-center bg-white shadow-md rounded-lg p-4">
                <div class="text-center">
                    <svg class="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 14.87A2.5 2.5 0 1019 18h-4.5l3.16-3.13L15.8 13l-.8.73M10.38 8.59c.4.25.62.72.62 1.2a1.37 1.37 0 11-2.75 0c0-.48.22-.95.62-1.2M14.38 8.59c.4.25.62.72.62 1.2a1.37 1.37 0 11-2.75 0c0-.48.22-.95.62-1.2M7 15.5h10M8.16 17.87L6 20m6 1h4.5m-1.62-5.27L12 15.5l-1.62 1.24"></path>
                    </svg>
                    <p class="text-gray-700 font-semibold">Pool</p>
                </div>
            </div>
            <div class="flex items-center justify-center bg-white shadow-md rounded-lg p-4">
                <div class="text-center">
                    <svg class="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 13a4 4 0 01-8 0H6.4C5.599 13 5 12.401 5 11.6V6.4C5 5.599 5.599 5 6.4 5h11.2C18.401 5 19 5.599 19 6.4v5.2c0 .801-.599 1.4-1.4 1.4H16m-3-5v3"></path>
                    </svg>
                    <p class="text-gray-700 font-semibold">Free parking on premises</p>
                </div>
            </div>
            <div class="flex items-center justify-center bg-white shadow-md rounded-lg p-4">
                <div class="text-center">
                    <svg class="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12h.01M12 4V1m-4 3v4M8 5h.01M4 12h.01M4 8h.01M4 16h.01M4 20h.01M8 12h.01M12 12h.01M16 12h.01M20 12h.01M16 8h.01M20 8h.01M20 16h.01M20 20h.01M16 16h.01M12 16h.01"></path>
                    </svg>
                    <p class="text-gray-700 font-semibold">Air conditioning</p>
                </div>
            </div>
        </div>
    </div>
    <!-- amenities  end-->

    <!-- pet-friendly house rental -->
    <div class="max-w-6xl mx-auto py-12">
        <h2 class="text-3xl font-bold text-gray-900 mb-6">Pet-friendly house rentals</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
            <!-- Card 1 -->
            <div class="bg-white shadow-lg rounded-lg overflow-hidden">
                <div class="relative">
                    <img class="w-full h-48 object-cover" src="petf1.png" alt="Home in Canmore">
                    <span class="absolute top-2 left-2 bg-gray-800 text-white text-xs font-semibold px-2 py-1 rounded">Superhost</span>
                </div>
                <div class="p-4">
                    <h3 class="text-lg font-semibold">Home in Canmore</h3>
                    <p class="text-gray-600 text-sm">*Outdoor Pool/Hot Tub* Poolside*Pet Friendly*</p>
                    <div class="flex items-center mt-2">
                        <span class="text-yellow-500">★</span>
                        <span class="text-gray-700 ml-1">4.89</span>
                        <span class="text-gray-600 ml-1">(183)</span>
                    </div>
                </div>
            </div>
            <!-- Card 2 -->
            <div class="bg-white shadow-lg rounded-lg overflow-hidden">
                <div class="relative">
                    <img class="w-full h-48 object-cover" src="petf2.png" alt="Home in Banff">
                    <span class="absolute top-2 left-2 bg-gray-800 text-white text-xs font-semibold px-2 py-1 rounded">Guest favourite</span>
                </div>
                <div class="p-4">
                    <h3 class="text-lg font-semibold">Home in Banff</h3>
                    <p class="text-gray-600 text-sm">Bright & Cozy One Bedroom Suite</p>
                    <div class="flex items-center mt-2">
                        <span class="text-yellow-500">★</span>
                        <span class="text-gray-700 ml-1">5.0</span>
                        <span class="text-gray-600 ml-1">(18)</span>
                    </div>
                </div>
            </div>
            <!-- Card 3 -->
            <div class="bg-white shadow-lg rounded-lg overflow-hidden">
                <div class="relative">
                    <img class="w-full h-48 object-cover" src="petf3.png" alt="Home in Canmore">
                    <span class="absolute top-2 left-2 bg-gray-800 text-white text-xs font-semibold px-2 py-1 rounded">Guest favourite</span>
                </div>
                <div class="p-4">
                    <h3 class="text-lg font-semibold">Home in Canmore</h3>
                    <p class="text-gray-600 text-sm">Resort Retreat</p>
                    <div class="flex items-center mt-2">
                        <span class="text-yellow-500">★</span>
                        <span class="text-gray-700 ml-1">4.95</span>
                        <span class="text-gray-600 ml-1">(58)</span>
                    </div>
                </div>
            </div>
            <!-- Card 4 -->
            <div class="bg-white shadow-lg rounded-lg overflow-hidden">
                <div class="relative">
                    <img class="w-full h-48 object-cover" src="petf4.png" alt="Home in Harvie Heights">
                    <span class="absolute top-2 left-2 bg-gray-800 text-white text-xs font-semibold px-2 py-1 rounded">Superhost</span>
                </div>
                <div class="p-4">
                    <h3 class="text-lg font-semibold">Home in Harvie Heights</h3>
                    <p class="text-gray-600 text-sm">Luxurious Retreat/Mountain View/4 Beds</p>
                    <div class="flex items-center mt-2">
                        <span class="text-yellow-500">★</span>
                        <span class="text-gray-700 ml-1">4.54</span>
                        <span class="text-gray-600 ml-1">(13)</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- end -->

    <!-- quicks holiday -->
    <div class="max-w-6xl mx-auto py-12">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">Quick stats about holiday rentals that are pet-friendly in Canmore</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <!-- Card 1 -->
            <div class="bg-white shadow-md rounded-lg p-6">
                <div class="flex items-center space-x-3">
                    <svg class="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l-3-1-2 2m0 0l3-1 3 1m-3-1l-3-1m0 0v-1a4 4 0 110-8h7a4 4 0 110 8v1M9 4h.01M15 4h.01M4 7h.01M20 7h.01M9 16h.01M15 16h.01"></path>
                    </svg>
                    <div>
                        <h3 class="text-lg font-semibold text-gray-900">Total rentals</h3>
                        <p class="text-gray-600">320 properties</p>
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
                        <h3 class="text-lg font-semibold text-gray-900">Nightly prices starting at</h3>
                        <p class="text-gray-600">₹1,671 before taxes and fees</p>
                    </div>
                </div>
            </div>
            <!-- Card 3 -->
            <div class="bg-white shadow-md rounded-lg p-6">
                <div class="flex items-center space-x-3">
                    <svg class="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 1.567-3 3.5S10.343 15 12 15s3-1.567 3-3.5S13.657 8 12 8zM6.339 18a1.018 1.018 0 01-.723-.292l-1.017-1.017a1.016 1.016 0 01.064-1.47c.182-.148.411-.263.64-.337l.986-.256M21.683 16.5c.182.148.411.263.64.337l.986.256a1.017 1.017 0 01-.658 1.93l-1.017-1.017a1.017 1.017 0 01-.686-.56M5.757 5.757l12.485 12.485M7.05 9.95l3.95 3.95M16.243 16.243L12 12m-4.243-4.243L9.95 7.05"></path>
                    </svg>
                    <div>
                        <h3 class="text-lg font-semibold text-gray-900">Total number of reviews</h3>
                        <p class="text-gray-600">35T reviews</p>
                    </div>
                </div>
            </div>
            <!-- Card 4 -->
            <div class="bg-white shadow-md rounded-lg p-6">
                <div class="flex items-center space-x-3">
                    <svg class="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 17.75L5.226 20H18.774L16 17.75m-8 0H2V2h20v15.75h-6m-2 0v5H10v-5z"></path>
                    </svg>
                    <div>
                        <h3 class="text-lg font-semibold text-gray-900">Family-friendly rentals</h3>
                        <p class="text-gray-600">210 properties are a good fit for families</p>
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
                        <p class="text-gray-600">70 properties have a pool</p>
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
                        <p class="text-gray-600">140 properties have a dedicated workspace</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- end -->
</body>
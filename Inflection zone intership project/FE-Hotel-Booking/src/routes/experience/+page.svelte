<div class="bg-rose-50 flex items-center justify-center h-screen">
    <div class="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        <div class="relative">
            <img src="img5.png" alt="Dream Vacation" class="w-full h-64 object-cover" />
            <div class="absolute inset-0 bg-black opacity-25"></div>
            <div class="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                <h1 class="text-4xl font-bold mb-2">Enjoy Your Dream Vacation</h1>
                <p class="text-xl">Book Hotels, Flights and stay packages at lowest price.</p>
            </div>
        </div>
        <div class="p-6">
            <form class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                    <label for="location" class="block text-gray-700">Location</label>
                    <input
                        type="text"
                        id="location"
                        class="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                        placeholder="Where are you going?"
                    />
                </div>
                <div>
                    <label for="checkin" class="block text-gray-700">Date</label>
                    <input
                        type="date"
                        id="checkin"
                        class="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                    />
                </div>
                <!-- <div>
                    <label for="checkout" class="block text-gray-700">Check Out</label>
                    <input
                        type="date"
                        id="checkout"
                        class="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                    />
                </div> -->
                <div>
                    <label for="guests" class="block text-gray-700">Guests</label>
                    <input
                        type="number"
                        id="guests"
                        class="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                        placeholder="Add guests"
                    />
                </div>
                <div class="sm:col-span-2 lg:col-span-4 flex justify-center mt-4">
                    <button
                        type="submit"
                        class="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Search</button
                    >
                </div>
            </form>
        </div>
    </div>
</div>
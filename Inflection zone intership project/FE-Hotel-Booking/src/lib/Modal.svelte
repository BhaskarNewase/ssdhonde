<script>
    export let showModal = false;
    export let onClose = () => {};
  
    const closeModal = () => {
      onClose();
    };
  </script>
  
  {#if showModal}
    <div class="fixed inset-0 bg-gray-500 bg-opacity-75 flex justify-center items-center z-50">
      <div class="bg-white rounded-lg shadow-xl transform transition-all w-11/12 md:w-1/3">
        <div class="px-4 py-5 sm:p-6">
          <div class="flex justify-between items-center border-b pb-3">
            <h3 class="text-lg leading-6  font-medium text-gray-900">Welcome to Dream Stay</h3>
            <button on:click={closeModal} class="text-gray-400 hover:text-gray-500">
              <span class="sr-only">Close</span>
              <svg class="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>

          <div class="input-box mt-2 text-sm ">
            <div class="input-field relative rounded-md shadow-sm">
              <input type="text"  name="FirstName" class="focus:ring-violet-200 focus:border-green-800 block h-8 w-full pl-7 pr-12 sm:text-sm border-gray-200 rounded-xl" placeholder="FirstName" required>
            </div>
            <div class="input-field  relative rounded-md shadow-sm mt-2 ">
              <input type="text"  name="LastName"  class="focus:ring-indigo-500 focus:border-indigo-500 block  h-8 w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-xl" placeholder="LastName" required>
            </div>
            <div class="input-field relative rounded-md shadow-sm mt-2 ">
              <input type="text"  name="Email"  class="focus:ring-indigo-500 focus:border-indigo-500 block  h-8 w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md" placeholder="Email" required>
            </div>
          </div>
        
          <div class="mt-2">
            <div class="mt-2 relative rounded-md shadow-sm">
              <input type="text" name="phone" id="phone" class="focus:ring-indigo-500 focus:border-indigo-500 block  h-8 w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md" placeholder="Phone number">
            </div>
          </div>
          
          <div class="mt-6">
            <button class="w-full bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700">Continue</button>
          </div>
          <div class="mt-4 text-center text-sm text-gray-500">
            
          </div>
         
        </div>
      </div>
    </div>
  {/if}
  
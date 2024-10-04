
 <script>
    	import SignInModal from '$lib/SignInModal.svelte';

        let showSignInModal = false;

        const openSignInModal = () => {
		showSignInModal = true;
	};

	const closeSignInModal = () => {
		showSignInModal = false;
	};

 </script>




<body>

    <SignInModal {showSignInModal} onCloseSignIn={closeSignInModal} />

    <header class="bg-pink-100 p-8 flex justify-between items-center ">
        <div class="flex items-center ">
            <a href="/">
                <svg
                    class="h-10 w-10 text-red-500 object-cover max-w-12 max-h-12 "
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
                    <line x1="9" y1="18" x2="9" y2="18.01" />
                    </svg>
                </a>
          <span class="ml-2 text-lg font-semibold text-pink-600 ">DreamStay</span>
        </div>
        <button class="bg-pink-500 text-white px-4 py-2 rounded-full ">Dream Setup</button>
      </header>

        <!-- Header -->
        
        <div class="flex flex-col items-center justify-center min-h-screen bg-red-100">
            <!-- Header -->
            
            
            <div class="bg-white p-8 rounded-lg shadow-lg w-full max-w-md text-center">
                <h1 class="text-3xl font-bold text-pink-600 mb-2">DREAM it.</h1>
                <h2 class="text-2xl font-semibold mb-4">You could earn</h2>
                <p class="text-5xl font-bold mb-4">₹24,537</p>
                <p class="text-gray-600 mb-6">
                    <a href="#" class="underline">7 nights</a> at an estimated ₹3,505 a night
                </p>
               
                <p class="mb-6">
                    <a href="#" class="underline">Learn how we estimate your earnings</a>
                </p>
                <div class="bg-gray-100 p-4 rounded-xl">
                    <div class="flex items-center space-x-2 mb-2">
                        <svg class="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-4a7 7 0 10-14 0 7 7 0 0014 0z"></path>
                        </svg>
                        <input type="text" placeholder="Pune" class="flex-1 bg-gray-100 border-none focus:ring-0">
                    </div>
                    <p class="text-gray-500">Entire place · 2 bedrooms</p>
                </div>
            </div>
        </div>

        <!-- protection -->

        

        <div class="bg-gray-100">
            <div class="max-w-6xl mx-auto py-8 px-4">
                <h1 class="text-3xl font-bold mb-6 text-center">DREAM Stay it with top-to-bottom protection</h1>
                <div class="flex justify-between items-center border-b border-gray-300 pb-2 mb-6">
                    <div></div>
                    <!-- <div class="flex space-x-16">
                        <span class="font-semibold">Airbnb</span>
                        <span class="font-semibold">Competitors</span>
                    </div> -->
                </div>
                <div class="space-y-6">
                    <div class="flex justify-between items-center border-b border-gray-300 pb-4">
                        <div>
                            <h2 class="text-xl font-semibold">Guest identity verification</h2>
                            <!-- <p class="text-gray-600">Our comprehensive verification 
                                system checks details such as name,
                                 address, government ID and more to confirm the identity </p> -->
                        </div>
                        <div class="flex space-x-16">
                            <svg class="h-8 w-8 text-red-500"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"> 
                                 <path stroke="none" d="M0 0h24v24H0z"/>
                                  <path d="M5 12l5 5l10 -10" /></svg>                          
                                <svg class="h-8 w-8 text-red-500"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" 
                                    stroke-linecap="round" stroke-linejoin="round">  <path stroke="none" d="M0 0h24v24H0z"/> 
                                     <path d="M5 12l5 5l10 -10" /></svg>
                        </div>
                    </div>
                    <div class="flex justify-between items-center border-b border-gray-300 pb-4">
                        <div>
                            <h2 class="text-xl font-semibold">Reservation screening</h2>
                            <!-- <p class="text-gray-600">Our proprietary technology analyses hundreds of factors in each reservation and blocks certain booking that show a high </p> -->
                        </div>
                        <div class="flex space-x-16">
                            <svg class="h-8 w-8 text-red-500"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                  <path stroke="none" d="M0 0h24v24H0z"/> 
                                 <path d="M5 12l5 5l10 -10" /></svg>                           
                                  <svg class="h-8 w-8 text-black-500"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" 
                                    stroke-linejoin="round">  <path stroke="none" d="M0 0h24v24H0z"/>  <line x1="18" y1="6" x2="6" y2="18" />  
                                    <line x1="6" y1="6" x2="18" y2="18" /></svg>
                        </div>
                    </div>
                    <div class="flex justify-between items-center border-b border-gray-300 pb-4">
                        <div>
                            <h2 class="text-xl font-semibold">Art & valuables</h2>
                        </div>
                        <div class="flex space-x-16">
                            <svg class="h-8 w-8 text-red-500"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"> 
                                 <path stroke="none" d="M0 0h24v24H0z"/> 
                                 <path d="M5 12l5 5l10 -10" /></svg>                
                                 <svg class="h-8 w-8 text-black-500"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" 
                                    stroke-linecap="round" stroke-linejoin="round">  <path stroke="none" d="M0 0h24v24H0z"/>  <line x1="18" y1="6" x2="6" y2="18" />  
                                    <line x1="6" y1="6" x2="18" y2="18" /></svg>
                        </div>
                    </div>
                    <div class="flex justify-between items-center border-b border-gray-300 pb-4">
                        <div>
                            <h2 class="text-xl font-semibold">Auto & boat</h2>
                        </div>
                        <div class="flex space-x-16">
                            <svg class="h-8 w-8 text-red-500"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2" 
                            stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                  <path stroke="none" d="M0 0h24v24H0z"/>  
                                  <path d="M5 12l5 5l10 -10" /></svg>             
                                   <svg class="h-8 w-8 text-black-500"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" 
                                    stroke-linejoin="round">  <path stroke="none" d="M0 0h24v24H0z"/>  <line x1="18" y1="6" x2="6" y2="18" /> 
                                     <line x1="6" y1="6" x2="18" y2="18" /></svg>
                        </div>
                    </div>
                    <div class="flex justify-between items-center border-b border-gray-300 pb-4">
                        <div>
                            <h2 class="text-xl font-semibold">Pet damage</h2>
                        </div>
                        <div class="flex space-x-16">
                            <svg class="h-8 w-8 text-red-500"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"> 
                                 <path stroke="none" d="M0 0h24v24H0z"/> 
                                 <path d="M5 12l5 5l10 -10" /></svg>                        
                                 <svg class="h-8 w-8 text-black-500"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"> 
                                     <path stroke="none" d="M0 0h24v24H0z"/>  <line x1="18" y1="6" x2="6" y2="18" /> 
                                     <line x1="6" y1="6" x2="18" y2="18" /></svg>                
                            </div>
                    </div>
                    <div class="flex justify-between items-center border-b border-gray-300 pb-4">
                        <div>
                            <h2 class="text-xl font-semibold">Income loss</h2>
                        </div>
                        <div class="flex space-x-16">
                            <svg class="h-8 w-8 text-red-500"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2" 
                            stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">  
                                <path stroke="none" d="M0 0h24v24H0z"/>  <path d="M5 12l5 5l10 -10" /></svg>              
                                <svg class="h-8 w-8 text-black-500"  width="24" height="24" viewBox="0 0 24 24"
                                 stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"> 
                                  <path stroke="none" d="M0 0h24v24H0z"/>  <line x1="18" y1="6" x2="6" y2="18" />
                                      <line x1="6" y1="6" x2="18" y2="18" /></svg>        
                                                    </div>
                    </div>
                    <div class="flex justify-between items-center border-b border-gray-300 pb-4">
                        <div>
                            <h2 class="text-xl font-semibold">Deep cleaning</h2>
                        </div>
                        <div class="flex space-x-16">
                            <svg class="h-8 w-8 text-red-500"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2" 
                            stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"> 
                             <path stroke="none" d="M0 0h24v24H0z"/> 
                            <path d="M5 12l5 5l10 -10" /></svg>                 
                            <svg class="h-8 w-8 text-black-500"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" 
                            stroke-linecap="round" stroke-linejoin="round"> 
                             <path stroke="none" d="M0 0h24v24H0z"/>  <line x1="18" y1="6" x2="6" y2="18" />  
                                <line x1="6" y1="6" x2="18" y2="18" /></svg>            
                              </div>
                    </div>
                    <div class="flex justify-between items-center border-b border-gray-300 pb-4">
                        <div>
                            <h2 class="text-xl font-semibold">24-hour safety line</h2>
                        </div>
                        <div class="flex space-x-16">
                            <svg class="h-8 w-8 text-red-500"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2"
                             stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"> 
                              <path stroke="none" d="M0 0h24v24H0z"/>  <path d="M5 12l5 5l10 -10" /></svg>                     
                              <svg class="h-8 w-8 text-black-500"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2" 
                              stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"> 
                               <path stroke="none" d="M0 0h24v24H0z"/>  <line x1="18" y1="6" x2="6" y2="18" />
                                  <line x1="6" y1="6" x2="18" y2="18" /></svg>            
                       </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- your questions -->

        <div class="bg-gray-100">
            <div class="max-w-6xl mx-auto py-8 px-4">
                <h1 class="text-3xl font-bold mb-6">Your questions, answered</h1>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div></div>
                    <div class="space-y-4">
                        <div class="flex justify-between items-center border-b border-gray-300 py-4 cursor-pointer">
                            <span class="text-lg">Is my place right for Dream Stay?</span>
                            <svg class="h-8 w-8 text-black-500"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2"
                             stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">  <path stroke="none" d="M0 0h24v24H0z"/>  
                                <polyline points="6 9 12 15 18 9" /></svg>                     
                               </div>
                        <div class="flex justify-between items-center border-b border-gray-300 py-4 cursor-pointer">
                            <span class="text-lg">Do I have to host all the time?</span>
                            <svg class="h-8 w-8 text-black-500"  width="24" height="24" viewBox="0 0 24 24" 
                            stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">  <path stroke="none" d="M0 0h24v24H0z"/>  
                                <polyline points="6 9 12 15 18 9" /></svg>       
                                             </div>
                        <div class="flex justify-between items-center border-b border-gray-300 py-4 cursor-pointer">
                            <span class="text-lg">How much should I interact with guests?</span>
                            <svg class="h-8 w-8 text-black-500"  width="24" height="24" viewBox="0 0 24 24"
                             stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">  <path stroke="none" d="M0 0h24v24H0z"/> 
                                 <polyline points="6 9 12 15 18 9" /></svg>             
                                           </div>
                        <div class="flex justify-between items-center border-b border-gray-300 py-4 cursor-pointer">
                            <span class="text-lg">Any tips on being a great Dream Stay Host?</span>
                            <svg class="h-8 w-8 text-black-500"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2"
                             stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">  <path stroke="none" d="M0 0h24v24H0z"/> 
                                 <polyline points="6 9 12 15 18 9" /></svg>     
                                                   </div>
                        <div class="flex justify-between items-center border-b border-gray-300 py-4 cursor-pointer">
                            <span class="text-lg">What are Dream Stay fees?</span>
                            <svg class="h-8 w-8 text-black-500"  width="24" height="24" viewBox="0 0 24 24" 
                            stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">  <path stroke="none" d="M0 0h24v24H0z"/>  
                                <polyline points="6 9 12 15 18 9" /></svg>   
                              </div>
                    </div>
                </div>
            </div>
        </div>

         <!-- footer -->
        <div class="mg: grid grid-cols-3 md:flex-col mx-8  mt-8 gap-20">
            <div class="flex flex-col gap-4">
                <h1 class="font-semibold">Support</h1>
                <div class="flex justify-between">
                    <a href="Help Center" class="hover:text-blue-900 hover:underline text-sm"
                        >Help Center</a
                    >
                </div>
                <div>
                    <a href="Air Cover" class="hover:text-blue-900 hover:underline text-sm">Air Cover</a>
                </div>
                <div>
                    <a href="Anti-discrimination" class="hover:text-blue-900 hover:underline"
                        >Anti-discrimination</a
                    >
                </div>
                <div>
                    <a href="Disability Support" class="hover:text-blue-900 hover:underline text-sm"
                        >Disability Support</a
                    >
                </div>
                <div>
                    <a href="Cancellation options" class="hover:text-blue-900 hover:underline text-sm"
                        >Cancellation options</a
                    >
                </div>
                <div>
                    <a
                        href="Report neighbourhood concern"
                        class="hover:text-blue-900 hover:underline text-sm">Report neighbourhood concern</a
                    >
                </div>
            </div>

            <!-- second -->
            <div class="flex flex-col gap-4">
                <h1 class="font-semibold">Hoisting</h1>
                <div class="flex justify-between">
                    <a href="DreamStay your home" class="hover:text-blue-900 hover:underline text-sm"
                        >DreamStay your home</a
                    >
                </div>
                <div>
                    <a href="Air Cover for Hosts" class="hover:text-blue-900 hover:underline text-sm"
                        >Air Cover for Hosts</a
                    >
                </div>
                <div>
                    <a href="Hoisting resources" class="hover:text-blue-900 hover:underline text-sm"
                        >Hoisting resources</a
                    >
                </div>
                <div>
                    <a href="Community forum" class="hover:text-blue-900 hover:underline text-sm"
                        >Community forum</a
                    >
                </div>
                <div>
                    <a href="Hosting responsibly" class="hover:text-blue-900 hover:underline text-sm"
                        >Hosting responsibly</a
                    >
                </div>
                <div>
                    <a
                        href="Join a free Hosting class"
                        class="hover:text-blue-900 hover:underline text-sm">Join a free Hosting class</a
                    >
                </div>
            </div>

            <!-- 3rd -->
            <div class="flex flex-col gap-4">
                <h1 class="font-semibold">DreamStay</h1>
                <div class="flex justify-between">
                    <a href="Newsroom" class="hover:text-blue-900 hover:underline text-sm">Newsroom</a>
                </div>
                <div>
                    <a href="New features" class="hover:text-blue-900 hover:underline text-sm"
                        >New features</a
                    >
                </div>
                <div>
                    <a href="Careers" class="hover:text-blue-900 hover:underline text-sm">Careers</a>
                </div>
                <div>
                    <a href="Investors" class="hover:text-blue-900 hover:underline text-sm">Investors</a>
                </div>
            </div>
        </div>

        <!-- line -->

        <div class="h-[1px] bg-gray-300 mt-14"></div>
</body>
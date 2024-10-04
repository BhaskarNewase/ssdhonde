<script>
	export let showSignInModal = false;
	export let onCloseSignIn = () => {};

	const closeSignInModal = () => {
		onCloseSignIn();
	};
</script>

{#if showSignInModal}
	<div class="fixed inset-0 bg-gray-500 bg-opacity-75 flex justify-center items-center z-50">
		<div class="bg-white rounded-lg shadow-xl transform transition-all w-11/12 md:w-1/3">
			<div class="px-4 py-2 sm:p-6"><div>
				

          <!-- modal -->
            <!-- Modal -->
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <div class="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
                <div class="flex justify-between items-center mb-4">
                  <button on:click={closeSignInModal} class="text-2xl">&times;</button>
                  <h2 class="text-lg font-semibold">Log in or sign up</h2>
                </div>
                <h1 class="text-2xl font-bold mb-6">Welcome to Dream Stay</h1>
                <form>
                  <div class="mb-4">
                    <div class="mb-6">
                      <input type="text" id="phone" name="phone" class="w-full border border-gray-300 rounded p-3 mt-1" placeholder="Username">
                    </div>
                  </div>
                  <div class="mb-6">
                    <input type="text" id="phone" name="phone" class="w-full border border-gray-300 rounded p-3 mt-1" placeholder="Password">
                  </div>
                  <button type="submit" class="w-full bg-pink-500 text-white font-semibold py-3 rounded-lg hover:bg-pink-600">Continue</button>
                </form>
              </div>
            </div>



           <!-- modal end -->
				</div>
			</div>
		</div>
	</div>
{/if}

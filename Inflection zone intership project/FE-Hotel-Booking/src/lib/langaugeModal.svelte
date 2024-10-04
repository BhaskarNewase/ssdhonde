<script>
	export let showlangaugeModal = false;
	export let onCloseLanguage = () => {};

	const closelangaugeModal = () => {
		onCloseLanguage();
	};
</script>

<!-- modal -->
<!-- Modal -->

{#if showlangaugeModal}
	<div class="fixed inset-0 bg-gray-500 bg-opacity-75 flex justify-center items-center z-50">
		<div class="bg-white rounded-lg shadow-xl transform transition-all md:w-1/3">
			<div class="px-4 py-2 sm:p-6">
				<div>
					<!-- modal -->

					<div
						class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center max-w-3xl"
					>
						<div class="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
							<div class="flex justify-between items-center mb-4">
								<h2 class="text-xl font-semibold">Select your language</h2>
								<button on:click={closelangaugeModal} class="text-gray-400 hover:text-gray-500">
									<span class="sr-only">Close</span>
									<svg
										class="h-6 w-6"
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
									>
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="2"
											d="M6 18L18 6M6 6l12 12"
										/>
									</svg>
								</button>
							</div>

							<div class="mt-2">
								<h3 class="text-lg font-medium">Suggested for you</h3>
								<div class="mt-2 grid grid-cols-3 gap-4">
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇮🇳</span>
										<span>हिंदी</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇮🇳</span>
										<span>English (US)</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇩🇪</span>
										<span>Deutsch</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇫🇷</span>
										<span>Français</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇨🇳</span>
										<span>简体中文</span>
									</div>
								</div>
							</div>

							<div class="mt-2">
								<h3 class="text-lg font-medium">All languages</h3>
								<div class="mt-2 grid grid-cols-3 gap-4">
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇮🇳</span>
										<span>English (UK)</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇮🇳</span>
										<span>English (US)</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇩🇪</span>
										<span>Deutsch</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇫🇷</span>
										<span>Français</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇪🇸</span>
										<span>Español</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇦🇷</span>
										<span>Español (AR)</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇳🇱</span>
										<span>Nederlands</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇲🇽</span>
										<span>Español (MX)</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇵🇹</span>
										<span>Português (PT)</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇧🇷</span>
										<span>Português (BR)</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇮🇹</span>
										<span>Italiano</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇩🇰</span>
										<span>Dansk</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇫🇮</span>
										<span>Suomi</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇸🇪</span>
										<span>Svenska</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇯🇵</span>
										<span>日本語</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇭🇺</span>
										<span>Magyar</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇨🇿</span>
										<span>Čeština</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇷🇴</span>
										<span>Română</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-lg">🇳🇴</span>
										<span>Norsk</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
{/if}

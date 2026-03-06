<script lang="ts">
	import { Input } from '$lib/components/ui/input';

	export let data;

	let search = '';

	$: filtered = data.objects.filter((o: any) =>
		o.title.toLowerCase().includes(search.toLowerCase())
	);
</script>

<div class="min-h-screen bg-stone-950 text-white">
	<!-- Header -->
	<div class="bg-stone-900 border-b border-stone-700 px-6 py-8">
		<div class="max-w-7xl mx-auto">
			<h1 class="text-4xl font-bold text-amber-400 mb-1">🏛️ Met Museum Cat Gallery</h1>
			<p class="text-stone-400 text-sm mb-6">Cats throughout art history</p>
			<Input
				bind:value={search}
				placeholder="Search by title..."
				class="max-w-md bg-stone-800 border-stone-600 text-white placeholder:text-stone-500"
			/>
		</div>
	</div>

	<!-- Gallery Grid -->
	<div class="max-w-7xl mx-auto px-6 py-8">
		{#if filtered.length === 0}
			<p class="text-stone-400 text-center mt-20 text-lg">No results found.</p>
		{:else}
			<p class="text-stone-500 text-sm mb-4">{filtered.length} items</p>
			<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
				{#each filtered as obj}
					<a href={`/${obj.objectID}`} class="group block">
						<div class="aspect-square overflow-hidden rounded-lg bg-stone-800 border border-stone-700 group-hover:border-amber-500 transition-all duration-200">
							<img
								src={obj.primaryImageSmall}
								alt={obj.title}
								class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
							/>
						</div>
						<p class="mt-2 text-xs text-stone-400 group-hover:text-amber-400 transition-colors line-clamp-2 leading-snug">
							{obj.title}
						</p>
						{#if obj.objectDate}
							<p class="text-xs text-stone-600">{obj.objectDate}</p>
						{/if}
					</a>
				{/each}
			</div>
		{/if}
	</div>
</div>

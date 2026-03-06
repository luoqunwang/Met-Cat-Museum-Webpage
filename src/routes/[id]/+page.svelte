<script lang="ts">
	import { Button } from '$lib/components/ui/button';

	export let data;
	const o = data.object;

	let selectedImage = o.primaryImage || o.primaryImageSmall;
	const allImages = [o.primaryImage || o.primaryImageSmall, ...(o.additionalImages || [])].filter(Boolean);
</script>

<div class="min-h-screen bg-stone-950 text-white">
	<div class="bg-stone-900 border-b border-stone-700 px-6 py-4">
		<div class="max-w-5xl mx-auto">
			<Button href="/" variant="outline" class="border-stone-600 text-stone-300 hover:text-white hover:border-amber-400 text-sm">
				← Back to Gallery
			</Button>
		</div>
	</div>

	<div class="max-w-5xl mx-auto px-6 py-10">
		<div class="grid md:grid-cols-2 gap-10">
			<div>
				<img src={selectedImage} alt={o.title} class="w-full rounded-xl border border-stone-700 shadow-2xl" />

				{#if allImages.length > 1}
					<div class="grid grid-cols-4 gap-2 mt-3">
						{#each allImages as img}
							<button on:click={() => selectedImage = img}>
								<img src={img} alt="" class="rounded-lg aspect-square object-cover border-2 transition-all {selectedImage === img ? 'border-amber-400' : 'border-stone-700 hover:border-stone-400'}" />
							</button>
						{/each}
					</div>
				{/if}
			</div>

			<div class="space-y-5">
				<div>
					<h1 class="text-2xl font-bold text-amber-400 leading-tight">{o.title}</h1>
					{#if o.objectDate}<p class="text-stone-400 mt-1">{o.objectDate}</p>{/if}
				</div>

				<div class="space-y-3 text-sm">
					{#if o.artistDisplayName}
						<div class="flex gap-2"><span class="text-stone-500 w-28 shrink-0">Artist</span><span class="text-stone-200">{o.artistDisplayName}</span></div>
					{/if}
					{#if o.medium}
						<div class="flex gap-2"><span class="text-stone-500 w-28 shrink-0">Medium</span><span class="text-stone-200">{o.medium}</span></div>
					{/if}
					{#if o.dimensions}
						<div class="flex gap-2"><span class="text-stone-500 w-28 shrink-0">Dimensions</span><span class="text-stone-200">{o.dimensions}</span></div>
					{/if}
					{#if o.classification}
						<div class="flex gap-2"><span class="text-stone-500 w-28 shrink-0">Classification</span><span class="text-stone-200">{o.classification}</span></div>
					{/if}
					{#if o.department}
						<div class="flex gap-2"><span class="text-stone-500 w-28 shrink-0">Department</span><span class="text-stone-200">{o.department}</span></div>
					{/if}
					{#if o.culture}
						<div class="flex gap-2"><span class="text-stone-500 w-28 shrink-0">Culture</span><span class="text-stone-200">{o.culture}</span></div>
					{/if}
					{#if o.period}
						<div class="flex gap-2"><span class="text-stone-500 w-28 shrink-0">Period</span><span class="text-stone-200">{o.period}</span></div>
					{/if}
					{#if o.creditLine}
						<div class="flex gap-2"><span class="text-stone-500 w-28 shrink-0">Credit</span><span class="text-stone-300 italic text-xs">{o.creditLine}</span></div>
					{/if}
					{#if o.accessionNumber}
						<div class="flex gap-2"><span class="text-stone-500 w-28 shrink-0">Accession #</span><span class="text-stone-400 font-mono text-xs">{o.accessionNumber}</span></div>
					{/if}
				</div>

				{#if o.objectURL}
					<a href={o.objectURL} target="_blank" rel="noreferrer" class="inline-block mt-4 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-lg text-sm transition-colors">
						View on Met Museum →
					</a>
				{/if}
			</div>
		</div>
	</div>
</div>
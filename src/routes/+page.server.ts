export const load = async () => {
	const searchRes = await fetch(
		'https://collectionapi.metmuseum.org/public/collection/v1/search?q=cat&hasImages=true'
	);
	const searchData = await searchRes.json();

	const ids: number[] = searchData.objectIDs;

	const objects = await Promise.all(
		ids.map(async (id) => {
			try {
				const r = await fetch(
					`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`
				);
				const text = await r.text();
				return JSON.parse(text);
			} catch {
				return null;
			}
		})
	);

	const filtered = objects.filter((o) => {
		if (!o || !o.primaryImageSmall) return false;

		const title = (o.title || '').toLowerCase();
		const classification = (o.classification || '').toLowerCase();
		const tags = (o.tags || []).map((t: any) => t.term?.toLowerCase() || '');

		const catWords = ['cat', 'feline', 'kitten', 'kitty'];

		return (
			catWords.some((w) => title.includes(w)) ||
			catWords.some((w) => classification.includes(w)) ||
			tags.some((t: string) => catWords.some((w) => t.includes(w)))
		);
	});

	return { objects: filtered };
};
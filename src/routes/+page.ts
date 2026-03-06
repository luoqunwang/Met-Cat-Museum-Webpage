export const load = async () => {
	const searchRes = await fetch(
		'https://collectionapi.metmuseum.org/public/collection/v1/search?q=cat&hasImages=true'
	);
	const searchData = await searchRes.json();

	// Only take first 24 IDs to avoid too many requests
	const ids: number[] = searchData.objectIDs.slice(0, 24);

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

	const filtered = objects.filter((o) => o && o.primaryImageSmall);

	return { objects: filtered };
};
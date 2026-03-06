import { error } from '@sveltejs/kit';

export const load = async ({ params }: { params: { id: string } }) => {
	const res = await fetch(
		`https://collectionapi.metmuseum.org/public/collection/v1/objects/${params.id}`
	);

	if (!res.ok) {
		throw error(404, 'Object not found');
	}

	const object = await res.json();
	return { object };
};

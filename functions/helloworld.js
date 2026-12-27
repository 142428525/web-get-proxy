export function onRequest(context) {
	let tmp = "";
	fetch(context.request.body.url)
		.then((response) => response.json())
		.then((data) => tmp = data)
		.catch((error) => console.error("Fetching Error:", error));
	return new Response(tmp);
}
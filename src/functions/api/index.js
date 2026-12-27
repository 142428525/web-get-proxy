export async function onRequest(context) {
	let tmp = await context.request.json();
	await fetch(`https://${tmp.url}`)
		.then((response) => response.text())
		.then((data) => tmp = data)
		.catch((error) => tmp = "");
	return new Response(tmp);
}
export async function onRequest(context) {
	let tmp = "https://";
	tmp = `${tmp}${context.params.url}`;
	await fetch(tmp)
		.then((response) => response.text())
		.then((data) => tmp = `${data}`)
		.catch((error) => tmp = "");
	return new Response(tmp);
}
export function onRequest(context) {
	let tmp = "https://";
	fetch(context.params.url)
		.then((response) => response.json())
		.then((data) => tmp = `${tmp}${context.params.url}\nData: ${data}`)
		.catch((error) => tmp = `${tmp}${context.params.url}\nError: ${error}`);
	return new Response(tmp);
}
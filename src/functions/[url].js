export function onRequest(context) {
	let tmp = "https://";
	tmp = `${tmp}${context.params.url}`;
	fetch(tmp)
		//.then((response) => response.json())
		.then((data) => tmp = `${tmp}\nData: ${data}`)
		.catch((error) => tmp = `${tmp}\nError: ${error}`);
	return new Response(tmp);
}
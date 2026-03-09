const api = 'https://api.aladhan.com/v1/asmaAlHusna';

async function getApi(api) {
    // Send a GET request to the API and wait for the response
    const connectApi = await fetch(api);

    // Parse the response body as JSON
    const jsonApi = await connectApi.json();

    // Log the response to see the structure
    console.log(jsonApi);

}

// Execute the function to initiate the fetch request
getApi(api)
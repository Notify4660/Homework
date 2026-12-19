const XMLHttpRequest = globalThis.XMLHttpRequest || require("xmlhttprequest").XMLHttpRequest;

class GetFetch {
    static async getData(item){
        const url = `https://hacker-news.firebaseio.com/v0/item/${item}.json?print=pretty`;

        try{    
            const response = await fetch(url);

            if(!response.ok){
                throw new Error(`Response status: ${response.status}`);
            }

            const result = await response.json();
            console.log(result);
            return result;
        }catch(e){
            console.error(e.message);
        }
    }
}

class GetXML {
    static async getData(item){
        const url = `https://hacker-news.firebaseio.com/v0/item/${item}.json?print=pretty`;
        const getResponse = (url) => 
            new Promise((resolve, reject) => {
                const xhr = new XMLHttpRequest();
                xhr.open('GET', url);
                xhr.onload = () => resolve(JSON.parse(xhr.responseText));
                xhr.onerror = () => reject(new Error(`Response status: ${xhr.status}`));
                xhr.send();
            })
        try{
            const data = await getResponse(url);
            console.log(data);
            return data;
        }catch(e){
            console.warn(e);
        }
    }
}

class ApiController {
    constructor(apiClient){
        this.apiClient = apiClient;
    }
    getData(item){
        return this.apiClient.getData(item);
    }
}
const getDataFetch = new ApiController(GetFetch).getData(1);
const getDataXML = new ApiController(GetXML).getData(8863);

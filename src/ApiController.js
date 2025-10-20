import axios from "axios";

export default class ApiController {
    static instance = ApiController.instance || new ApiController();
    source = null;

    API_BASE_URL = 'https://service.nicoder.ir/api';

    URL_LOGIN = "/login";
    URL_VERIFY = "/verify";
    URL_LOGOUT = "/account/logout";
    URL_PROFILE = "/profile/get";
    URL_PROFILE_UPDATE = "/profile/update"; 


    simpleRequest = (url, data, callbackFunction) => {
        const api = axios.create({
            baseURL: this.API_BASE_URL,
        });
        api.post(url, data)
            .then(response => {
                console.log(response.data);
                callbackFunction(response, null);
            })
            .catch(error => {
                console.log(error);
                callbackFunction(null, error);
            });
    }

    request = (url, data, token, callbackFunction) => {
        const api = axios.create({
            baseURL: this.API_BASE_URL,
        });
        api.post(url, data, {
                headers: {
                    Authorization: "Bearer " + token
                }
            })
            .then(response => {
                console.log(response.data);
                callbackFunction(response, null);
            })
            .catch(error => {
                console.log(error);
                callbackFunction(null, error);
            });
    }

    upload(url, file, apiToken, callbackFunction, percentCallback){
        const api = axios.create({
            baseURL: this.API_BASE_URL,
        });
        apiToken = 'Bearer ' + apiToken;
        const fileSize = file.size;
        console.log("file size: " + fileSize);
        var percent = 0;
        console.log("uploading 0%");
        let fileData = new FormData();
        fileData.append("media", file); 
        const CancelToken = axios.CancelToken;
        this.source = CancelToken.source();
        const config = {
            cancelToken: this.source.token,
            headers:{
                'Authorization': apiToken,
                'content-type': 'multipart/form-data',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET,PUT,POST,DELETE,PATCH,OPTIONS',
            },
            timeout: 60 * 10 * 1000,
            onUploadProgress: function(progressEvent){
                const loaded = progressEvent.loaded;
                percent = Math.floor((loaded / fileSize) * 100);
                console.log("uploading " + percent + " %");
                percentCallback(percent);
            }
        };
        api.post(url, fileData, config)
            .then(response => {
                console.log(response.data);
                callbackFunction(response, null);
            })
            .catch(error => {
                console.log(error);
                callbackFunction(null, error);
            });
    }




}

import axios, { AxiosResponse, AxiosError } from "axios";

export default class ApiController {
  private static _instance: ApiController;
  private source: any = null;

  private API_BASE_URL: string = "https://service.nicoder.ir/api";

  public URL_LOGIN = "/login";
  public URL_VERIFY = "/verify";
  public URL_LOGOUT = "/account/logout";
  public URL_PROFILE = "/profile/get";
  public URL_PROFILE_UPDATE = "/profile/update";
  public URL_DOCTORS_LIST = "/doctors/list";

  private constructor() {}

  public static get instance(): ApiController {
    if (!this._instance) {
      this._instance = new ApiController();
    }
    return this._instance;
  }

  public simpleRequest(
    url: string,
    data: any,
    callbackFunction: (
      response: AxiosResponse | null,
      error: AxiosError | null
    ) => void
  ): void {
    const api = axios.create({
      baseURL: this.API_BASE_URL,
    });

    api
      .post(url, data)
      .then((response) => {
        console.log(response.data);
        callbackFunction(response, null);
      })
      .catch((error) => {
        console.log(error);
        callbackFunction(null, error);
      });
  }

  public request(
    url: string,
    data: any,
    token: string,
    callbackFunction: (
      response: AxiosResponse | null,
      error: AxiosError | null
    ) => void
  ): void {
    const api = axios.create({
      baseURL: this.API_BASE_URL,
    });

    api
      .post(url, data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        console.log(response.data);
        callbackFunction(response, null);
      })
      .catch((error) => {
        console.log(error);
        callbackFunction(null, error);
      });
  }

  public upload(
    url: string,
    file: File,
    apiToken: string,
    callbackFunction: (
      response: AxiosResponse | null,
      error: AxiosError | null
    ) => void,
    percentCallback: (percent: number) => void
  ): void {
    const api = axios.create({
      baseURL: this.API_BASE_URL,
    });

    const fileSize = file.size;
    let percent = 0;
    console.log(`uploading 0%`);

    const fileData = new FormData();
    fileData.append("media", file);

    const CancelToken = axios.CancelToken;
    this.source = CancelToken.source();

    const config = {
      cancelToken: this.source.token,
      headers: {
        Authorization: `Bearer ${apiToken}`,
        "content-type": "multipart/form-data",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET,PUT,POST,DELETE,PATCH,OPTIONS",
      },
      timeout: 60 * 10 * 1000,
      onUploadProgress: (progressEvent: ProgressEvent) => {
        const loaded = progressEvent.loaded;
        percent = Math.floor((loaded / fileSize) * 100);
        console.log(`uploading ${percent}%`);
        percentCallback(percent);
      },
    };

    api
      .post(url, fileData)
      .then((response) => {
        console.log(response.data);
        callbackFunction(response, null);
      })
      .catch((error) => {
        console.log(error);
        callbackFunction(null, error);
      });
  }
}

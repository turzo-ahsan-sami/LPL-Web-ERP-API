import { Headers, RequestOptions } from "@angular/http";
export class Config {
    static get Site_URL() { return "https://www.lplmis.com/"; }
    // LIVE SERVER
    // public static get API_URL(): string  {return "https://www.lplmis.com/lplmis/api/";}
    // public static get getBaseUrl(): string  {return "https://www.lplmis.com/lplmis/";}
    // TEST SERVER
    //public static get API_URL(): string  {return "http://192.168.42.6:90/api/";}
    //public static get getBaseUrl(): string  {return "http://192.168.42.6:90/";}
    // LOCAL SERVER
    static get API_URL() { return "http://localhost:999/api/"; }
    static get getBaseUrl() { return "http://localhost:999/"; }
    // this is a test
    static get GRANT_TYPE() { return "password"; }
    ;
    static getAPI_URL(url) {
        if (url.indexOf('/') == 0)
            return this.API_URL + url.substr(1);
        else
            return this.API_URL + url;
    }
    static getSiteURL(url) {
        if (url.indexOf('/') == 0)
            return this.Site_URL + url.substr(1);
        else
            return this.Site_URL + url;
    }
    static getAPI(url) {
        var URL = "";
        if (url.indexOf('/') == 0)
            URL = this.API_URL + url.substr(1);
        else
            URL = this.API_URL + url;
        return URL;
    }
    static getApiUrlWithoutToken(url) {
        if (url.indexOf('/') == 0)
            return this.API_URL + url.substr(1);
        else
            return this.API_URL + url;
    }
    static getToken() {
        return "Bearer " + localStorage.getItem('token');
    }
    static isNullOrEmpty(str) {
        if (str == null || str == undefined || str == "undefined" || str == "")
            return true;
        else
            return false;
    }
    static log(response) {
        console.log(response);
        return response;
    }
    static getHeaders() {
        this.headers = new Headers({ 'X-Requested-With': 'XMLHttpRequest', 'Content-Type': 'application/json', "Authorization": this.getToken() });
        this.options = new RequestOptions({ headers: this.headers });
        return this.options;
    }
}
//# sourceMappingURL=config.js.map
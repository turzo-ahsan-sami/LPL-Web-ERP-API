import { HttpHeaders } from "@angular/common/http";
export class Config {
    static get Site_URL() { return "https://www.lplmis.com/"; }
    ;
    // LIVE SERVER
    // public static get API_URL(): string  {return "https://www.lplmis.com/lplmis/api/"};
    // public static get getBaseUrl(): string  {return "https://www.lplmis.com/lplmis/"};
    // public static get API_URL(): string  {return "https://www.lplmis.com/pro_test/api/"};
    // public static get getBaseUrl(): string  {return "https://www.lplmis.com/pro_test/"};
    // TEST SERVER
    //public static get API_URL(): string  {return "http://192.168.42.6:90/api/"};
    //public static get getBaseUrl(): string  {return "http://192.168.42.6:90/"}; 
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
        const httpOptions = {
            headers: new HttpHeaders({
                'X-Requested-With': 'XMLHttpRequest',
                'Content-Type': 'application/json',
                "Authorization": this.getToken()
            })
        };
        return httpOptions;
    }
    static setPermission(UserPrivilege) {
        this.UserPrivilege = UserPrivilege;
        this.HasView = UserPrivilege.HasView;
        this.HasInsert = UserPrivilege.HasInsert;
        this.HasUpdate = UserPrivilege.HasUpdate;
        this.HasDelete = UserPrivilege.HasDelete;
        this.HasPrint = UserPrivilege.HasPrint;
        this.HasFullAccess = UserPrivilege.HasFullAccess;
    }
    static getPermission() {
        return this.UserPrivilege;
    }
    static reset() {
        this.HasView = false;
        this.HasInsert = false;
        this.HasUpdate = false;
        this.HasDelete = false;
        this.HasPrint = false;
        this.HasFullAccess = false;
    }
}
// USER PERMISSION
Config.HasView = false;
Config.HasInsert = false;
Config.HasUpdate = false;
Config.HasDelete = false;
Config.HasPrint = false;
Config.HasFullAccess = false;
Config.UserPrivilege = {
    HasView: false,
    HasInsert: false,
    HasUpdate: false,
    HasDelete: false,
    HasPrint: false,
    HasFullAccess: false,
};
//# sourceMappingURL=config.js.map
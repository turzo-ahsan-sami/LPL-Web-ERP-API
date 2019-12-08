import { Headers, RequestOptions } from "@angular/http";

export class Config{

    public static headers : Headers;
    public static options: RequestOptions; 

    public static get Site_URL(): string  {return "https://www.lplmis.com/";}

    // LIVE SERVER
    // public static get API_URL(): string  {return "https://www.lplmis.com/lplmis/api/";}
    // public static get getBaseUrl(): string  {return "https://www.lplmis.com/lplmis/";}
        
    // TEST SERVER
    //public static get API_URL(): string  {return "http://192.168.42.6:90/api/";}
    //public static get getBaseUrl(): string  {return "http://192.168.42.6:90/";}

    // LOCAL SERVER
    public static get API_URL(): string  {return "http://localhost:999/api/"; }
    public static get getBaseUrl(): string  {return "http://localhost:999/"; }


    
    // this is a test
    
    public static get GRANT_TYPE(): string {return "password"};


    public static getAPI_URL(url: string){
        if(url.indexOf('/')==0) return this.API_URL + url.substr(1);
        else return this.API_URL + url;
    }
    public static getSiteURL(url: string){
        if(url.indexOf('/')==0) return this.Site_URL + url.substr(1);
        else return this.Site_URL + url;
    }


    public static getAPI(url: string){
        var URL = "";
        if(url.indexOf('/')==0) URL =  this.API_URL + url.substr(1);
        else URL = this.API_URL + url;

        return URL;
    }


    public static getApiUrlWithoutToken(url: string){
        if(url.indexOf('/')==0) return  this.API_URL + url.substr(1);
        else return this.API_URL + url;
    }

    public static getToken(){
        return "Bearer " + localStorage.getItem('token');
    }

    public static isNullOrEmpty(str: string){
        if(str==null || str== undefined || str == "undefined" || str == "") return true;
        else return false;
    }

    public static log(response: any){
        console.log(response);
        return response;
    }

   
    public static getHeaders(): RequestOptions{
        this.headers = new Headers({'X-Requested-With': 'XMLHttpRequest', 'Content-Type': 'application/json', "Authorization" : this.getToken()});
        this.options = new RequestOptions({ headers: this.headers });  
        return this.options;  
    }



}
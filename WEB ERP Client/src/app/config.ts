import { HttpHeaders } from "@angular/common/http";

export class Config{


    public static get Site_URL(): string  {return "https://www.lplmis.com/"};

    // LIVE SERVER
    // public static get API_URL(): string  {return "https://www.lplmis.com/lplmis/api/"};
    // public static get getBaseUrl(): string  {return "https://www.lplmis.com/lplmis/"};

    // public static get API_URL(): string  {return "https://www.lplmis.com/pro_test/api/"};
    // public static get getBaseUrl(): string  {return "https://www.lplmis.com/pro_test/"};

    
    // TEST SERVER
    //public static get API_URL(): string  {return "http://192.168.42.6:90/api/"};
    //public static get getBaseUrl(): string  {return "http://192.168.42.6:90/"}; 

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

   
    public static getHeaders(){
        const httpOptions = {
            headers: new HttpHeaders({
                'X-Requested-With': 'XMLHttpRequest', 
                'Content-Type': 'application/json',
                "Authorization" : this.getToken()
            })
          }; 
        return httpOptions;  
    }

    // USER PERMISSION

    public static HasView : boolean = false;
    public static HasInsert : boolean = false;
    public static HasUpdate : boolean = false;
    public static HasDelete : boolean = false;
    public static HasPrint : boolean = false;
    public static HasFullAccess : boolean = false;

    public static UserPrivilege: any = {
        HasView       : false,      
        HasInsert     : false,    
        HasUpdate     : false,   
        HasDelete     : false,  
        HasPrint      : false,  
        HasFullAccess : false,
    };

    public static setPermission(UserPrivilege: any){  
        this.UserPrivilege  = UserPrivilege;
        this.HasView        = UserPrivilege.HasView;
        this.HasInsert      = UserPrivilege.HasInsert;
        this.HasUpdate      = UserPrivilege.HasUpdate;
        this.HasDelete      = UserPrivilege.HasDelete;
        this.HasPrint       = UserPrivilege.HasPrint;
        this.HasFullAccess  = UserPrivilege.HasFullAccess;
    }

    public static getPermission(){
        return this.UserPrivilege;
    }

    public static reset(){
        this.HasView        = false;       
        this.HasInsert      = false;     
        this.HasUpdate      = false;    
        this.HasDelete      = false;   
        this.HasPrint       = false;   
        this.HasFullAccess  = false; 
    }



}
export class UserMenuPrivilege {
    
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



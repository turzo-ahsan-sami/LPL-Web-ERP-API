
export class AlertMessage{
    public static UserPermission : any = null;

    public static Error : any = null;
    public static Message : string = "";
    public static Warning : string = "";
    public static ClearAlert : boolean = false;

    public static RefCode : string = null;
    public static ModuleName : string = null;
    public static ClosePanelCode: string = "";

    

    public static setSuccessMessage(Message: string = "Successfully saved"){
        this.Message = Message;
        this.hideLoader();
    }

    public static setApproveSuccess(Message: string = "Successfully approved"){
        this.Message = Message;
        this.hideLoader();
    }

    public static setDeleteSuccess(Message: string = "Successfully deleted"){
        this.Message = Message;
        this.hideLoader();
    }
    
    public static setUpdateSuccess(Message: string = "Successfully updated"){
        this.Message = Message;
        this.hideLoader();
    }
   
    public static setInviteSuccess(Message: string = "Successfully invited"){
        this.Message = Message;
        this.hideLoader();
    }

    public static setCustomErrorMessage(Message: string, IsWarning: boolean = true){
        if(IsWarning) this.Warning = Message;
        else this.Error = { "message" : Message };
        this.hideLoader();
    }

    public static init(){
        this.Message = "";
        this.Warning = "";
        this.Error = null;
        setTimeout("showLoader()", 100);
        setTimeout("setCustomDateFormat()",100);
    }

    public static clear(){
        this.ClearAlert = true;
        this.Message = "";
        this.Warning = "";
        this.Error = null;
        this.hideLoader();        
    }

    public static setErrorMessage(Message: any){       
        var message = "Unable to process the request. Please try again. " + Message.message;
        this.Error = { "message" : message };
        this.hideLoader();
    }

    public static setWarningMessage(Message: string){        
        this.Warning = Message;
        this.hideLoader();
    }

    public static hideLoader(){
        setTimeout("hideLoader()", 100);
        setTimeout("hideProgress()", 100);
        setTimeout("initJS()", 2000);
        setTimeout("setCustomDateFormat()",100);
    }
    
}



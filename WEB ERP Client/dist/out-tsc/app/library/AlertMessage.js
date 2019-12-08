export class AlertMessage {
    static setSuccessMessage(Message = "Successfully saved") {
        this.Message = Message;
        this.hideLoader();
    }
    static setApproveSuccess(Message = "Successfully approved") {
        this.Message = Message;
        this.hideLoader();
    }
    static setDeleteSuccess(Message = "Successfully deleted") {
        this.Message = Message;
        this.hideLoader();
    }
    static setUpdateSuccess(Message = "Successfully updated") {
        this.Message = Message;
        this.hideLoader();
    }
    static setInviteSuccess(Message = "Successfully invited") {
        this.Message = Message;
        this.hideLoader();
    }
    static setCustomErrorMessage(Message, IsWarning = true) {
        if (IsWarning)
            this.Warning = Message;
        else
            this.Error = { "message": Message };
        this.hideLoader();
    }
    static init() {
        this.Message = "";
        this.Warning = "";
        this.Error = null;
        setTimeout("showLoader()", 100);
    }
    static clear() {
        this.ClearAlert = true;
        this.Message = "";
        this.Warning = "";
        this.Error = null;
        this.hideLoader();
    }
    static setErrorMessage(Message) {
        this.Error = "Unable to process the request. Please try again. " + Message.message;
        this.hideLoader();
    }
    static setWarningMessage(Message) {
        this.Warning = Message;
        this.hideLoader();
    }
    static hideLoader() {
        setTimeout("hideLoader()", 100);
        setTimeout("hideProgress()", 100);
        setTimeout("initJS()", 2000);
    }
}
AlertMessage.Error = null;
AlertMessage.Message = "";
AlertMessage.Warning = "";
AlertMessage.ClearAlert = false;
AlertMessage.RefCode = null;
AlertMessage.ModuleName = null;
AlertMessage.ClosePanelCode = "";
//# sourceMappingURL=AlertMessage.js.map
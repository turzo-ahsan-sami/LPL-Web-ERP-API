import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import 'rxjs/add/observable/throw';

import { Config } from "../config";
import { Library } from "../library/library";
import { User } from "../classes/user";
import { MasterService } from './masterService';




@Injectable()
export class UserService{
    
    constructor(private http: HttpClient, private masterService: MasterService){ }

    saveUser(firstname: string, lastname:string, email: string, mobile: string, password: string, usertypeid: string, areaid: string, address: string ){
        return this.masterService.post("/user/create",{
            firstname: firstname,
            lastname: lastname,
            email: email,
            mobile: mobile,
            password: password,
            usertypeid: usertypeid,
            areaid: areaid,
            address: address
        });
    }

    updateUser(userid: string, firstname: string, lastname:string, email: string, mobile: string, usertypeid: string, areaid: string, address: string  ){
        return this.masterService.post("/user/update/" + userid,{
            firstname: firstname,
            lastname: lastname,
            email: email,
            mobile: mobile,
            usertypeid: usertypeid,
            areaid: areaid,
            address: address
        });
    }  

    saveClientUser(firstname: string, lastname:string, email: string, mobile: string, password: string, usertypeid: string, areaid: string, companyname: string, address: string){
        return this.masterService.post("/client/user/create",{
            firstname: firstname,
            lastname: lastname,
            email: email,
            mobile: mobile,
            password: password,
            usertypeid: usertypeid,
            areaid: areaid,
            companyname: companyname,
            address: address
        });
    }

    changeUserPassword(userid: string, currentpassword:string, newpassword: string){
        return this.masterService.post("user/changepassword",{
            userid: userid,
            currentpassword: currentpassword,
            newpassword: newpassword,
        });
    }


    signIn(usercode: string, password: string, logDetails: string): any{
        Library.setLogout();
        let params: any = {  
            ClientId: logDetails,  
            grant_type: Config.GRANT_TYPE,  
            username: usercode,  
            password: password
        };  
        
        // Encodes the parameters.  
        let body: string = Library.encodeParams(params);  
        return this.masterService.login("token",body);
    }

    setToken(res){
        this.setLoggedUserData(res);
        localStorage.setItem(Config.LS_Token,res['access_token']);
    }

    getToken(){ return localStorage.getItem(Config.LS_Token); }

    getLoggedUser(){
        var user = localStorage.getItem(Config.LS_User);
        if(user==null || user==undefined || user==="undefined") return null;
        return Library.decode(user);        
    }

    deleteUser(userid) {return this.masterService.delete('user/' + userid);}
       
    updateLog(userid, GUID, DeviceInfo, LocationInfo) {
        return this.masterService.post('update/client/details', {
            UserID: userid,
            GUID : GUID,
            DeviceInfo: DeviceInfo,
            LocationInfo: LocationInfo
        });
    }
  
    // GET ALL TBLUSER
    getAllUser(){return this.masterService.get('user/');}
        
    getUser(userid){return this.masterService.get('user/' + userid);}
        
    getUserByType(userTypeId) {return this.masterService.get('user/type/' + userTypeId);}

    getSalesReport(year,month) {return this.masterService.get('sales/report/' + year + "/" + month );}

    getDepartmentList() {return this.masterService.get('employee/department/list');}

    getLocationList(){return this.masterService.get('office/location/list' );}

    getOfficeActiveEmployeesList(locationID: string){return this.masterService.get('employee/list/' + locationID);}

    getOfficeActiveEmployeesListWithImages(locationID: string){return this.masterService.get('employee/images/list/' + locationID);}

    getEmployee(employeeID: string){return this.masterService.get('employee/details/' + employeeID);}

    getEmployeeShortDetails(employeeID: string){return this.masterService.get('user/short/details/' + employeeID);}


    getEmployeeByLocationCode(locationID: string){return this.masterService.get('location/code/wise/employee/list/' + locationID);}
    
    searchEmployee(searchText: string){return this.masterService.get('employee/search/' + searchText);}

    getEmployeesNoUser(){return this.masterService.get("sales/employee/has/nouseraccount");}

    getUserPrivileges(userid: string){return this.masterService.get('user/privilege/list/' + userid);}

    getUserFavoriteMenus(userid: string){return this.masterService.get('user/favorite/menu/' + userid);}

    // SAVE USER PRIVILEGE
    saveUserPrivilege( Data : string){
		return this.masterService.post("/user/privilege/create",{Data: Data});
    }
    
    updateUserContact(userid: string, employeeid: string, employeename: string, department: string, designation: string, mobile: string, email: string ){
        return this.masterService.post("/hrms/employee/save",{
            userid: userid,
            employeeid: employeeid,
            employeename: employeename,
            department: department,
            designation: designation,
            mobile: mobile,
            email: email
        });
	}

    hasAuthentication(){
        const token = this.getToken();
        if(token!= undefined && token.length>15) return true;
        else return false;
    }


    errorHandler(error: Response){return Observable.throw(error || "Server Error");}

    setLoggedUserData(res){
        var user = new User();        
        user.userid = res['userid'];
        user.employeeid = res['employeeid'];
        user.firstname = res['firstname'];
        user.employeename = res['employeename'];
        user.usercode = res['usercode'];
        user.depotcode = res['depotcode'];
        user.locationcode = res['locationcode'];
        user.locationlevel = res['locationlevel'];
        user.locationname = res['locationname'];
        user.department = res['department'];
        user.designation = res['designation'];
        user.email = res['email'];
        user.profileimagename = res['profileimagename'];
        user.signaturefilename = res['signaturefilename'];
        user.isitlogin = res['isitlogin'];
        user.dob = res['dob'];
        localStorage.setItem(Config.LS_User, Library.encode(user));
    }

    loadEmployeeInfo(searchType: string, searchValue: String){
        searchValue = Library.encode(searchValue);
        return this.masterService.get('user/info/active/' + searchType + "/" + searchValue);}

    loadSalesManagerEmployees(){return this.masterService.get('sales/manager/employee/list');}

    loadSalesEmployees(){return this.masterService.get('sales/employee/list');}

    loadLocationWiseEmployees(LocationOrderNo: number, ParentLocationID: string){return this.masterService.get('location/wise/employee/list/' + LocationOrderNo + "/" + ParentLocationID);}

    loadLocationWiseSalesEmployees(LocationOrderNo: number, ParentLocationID: string){return this.masterService.get('sales/manager/organizational/chart/' + LocationOrderNo + "/" + ParentLocationID);}

    updateUserPassword(userid:string, currentpassword: string, newpassword: string){        
        return this.masterService.post("user/password/change/" + userid + "/" + currentpassword + "/" + newpassword,
        {})        
    }


    updatePasswordRegistry(userid:string, emailpassword: string){
        return this.masterService.post('user/email/password/change/' + userid,{
            Email: "",
            EmailPassword: emailpassword
        });        
    }

    
    sendSMS(RecipientMobileNo:string, RecipientEmployeeID: string, SMSContent: string, Reason: string, SenderEmployeeID: string){
        return this.masterService.post('user/sms/send',{
            RecipientMobileNo: RecipientMobileNo,
            RecipientEmployeeID: RecipientEmployeeID,
            SMSContent: SMSContent,
            Reason: Reason,
            SenderEmployeeID: SenderEmployeeID
        });        
    }


    ///////////////////////////////////////
    ///////////     File Upload Method
    //////////////////////////////////////

    uploadSignature(formData, userid){
        const signature = formData;
        const userID = userid;
        return this.http.post(Config.getAPI(""),{
            signature: signature,
            userID: userID
        },
        Config.getHeaders()
        );
    }


    checkUserThisMenuPrivilege( UserId : string, Route: string){
        return this.masterService.post("user/privilege/check/",{
            UserID: UserId,
            Route: Route
        });
    }


    // Password Registry
    getPasswordRegistry(EmployeeCode: string){return this.masterService.get('employee/password/registry/' + EmployeeCode);}
    
    setITLogin(EmployeeCode: string){return this.masterService.get('it/login/' + EmployeeCode);}

    setMultipleUserPrivileges( MenuID : string, UserIds :string, CreatedById :string){        
        return this.masterService.post("user/privilege/create/multiple",{
            MenuID : MenuID,
            UserIds : UserIds,
            CreatedById : CreatedById 
        });
    }

    saveCreateNewUser( UserCode : string, Password :string, EmployeeID : string, CreatedById :string){
        return this.masterService.post( "user/create/new",{
            UserCode : UserCode,
            Password : Password,
            EmployeeID : EmployeeID,
            CreatedById : CreatedById
        });
    }

    getUserLastNotification(UserID: string, LastNotificationID : Number, ActivatedRoute: string){return this.masterService.get('user/last/notification/' + UserID + "/" + LastNotificationID + "/" + ActivatedRoute);}
       
    getVacantLocationList() {return this.masterService.get("location/vacant/list");}
        
    getSalesLocationWiseEmployees(LocationLevel: string, ParentLocationCode: string ){return this.masterService.get("location/employee/" + LocationLevel + "/" +  ParentLocationCode);}
		    
    getSalesEmployeesLocationWise(LocationLevel: string, ParentLocationCode: string){return this.masterService.get("location/list/" + LocationLevel + "/" + ParentLocationCode);}

    getSearchResult(EmployeeCode: string, SearchText: string){return this.masterService.get("search/result/" + EmployeeCode + "/" +  btoa(SearchText));}

    getUserActiveTotal() {return this.masterService.get("user/active/total");}
    
    getActiveUserList() {return this.masterService.get("user/active/menu/list");}
    
    getUserActivitiesList(EmployeeCode: string) {return this.masterService.get("user/activities/list/" + EmployeeCode);}

}
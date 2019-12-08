export class User{    
    userid: string;
    usercode: string;
    firstname: string;
    employeename: string;
    employeeid: string;
    depotcode: string;
    locationcode: string;
    locationlevel: string;
    locationname: string;
    department: string;
    designation: string;
    email: string;
    profileimagename: string;
    signaturefilename: string;
    isitlogin: boolean;
    dob: string;
}

export interface TUser{    
    userid: string;
    usercode: string;
    employeename: string;
    employeeid: string;
    locationid: string;
    department: string;
}

export class UserPermission{
    HasView : boolean;
    HasInsert : boolean;
    HasUpdate : boolean;
    HasDelete : boolean;
    HasPrint : boolean;
    HasFullAccess : boolean;
}
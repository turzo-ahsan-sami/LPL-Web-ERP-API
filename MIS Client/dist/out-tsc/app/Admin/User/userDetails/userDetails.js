var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
//Service
import { UserService } from '../../../services/user.service';
import { Config } from "../../../config";
import { AlertMessage } from "../../../library/AlertMessage";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let UserDetails = class UserDetails {
    constructor(fb, http, userService, router, route, authGuard) {
        this.fb = fb;
        this.http = http;
        this.userService = userService;
        this.router = router;
        this.route = route;
        this.authGuard = authGuard;
        this.selectedLocationId = "";
        this.editPassword = false;
        this.editProfileImage = false;
        this.editSignature = false;
        this.whichModal = 0;
        this.apiUrl1 = "";
        this.email = "";
        this.emailPassword = "";
        this.showPass = false;
        // change password
        this.userPassword = {
            currentPassword: "",
            newPassword: "",
            retypePassword: "",
            isCurrentMatch: false,
            isRetypeMatch: true,
            newPasswordStrength: 0
        };
        this.commonPasswordPatterns = /passw.*|12345.*|09876.*|qwert.*|asdfg.*|zxcvb.*|footb.*|baseb.*|drago.*/;
    }
    ngOnInit() {
        AlertMessage.init();
        this.clear();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.selectedLocationId = this.user['locationcode'];
        this.initiateForm();
        this.loadUserAccount();
    }
    clear() {
        this.userPassword.currentPassword = "";
        this.userPassword.newPassword = "";
        this.userPassword.retypePassword = "";
        this.user = null;
    }
    initiateForm() {
        this.employeeForm = this.fb.group({
            'currentPassword': [null, Validators.compose([Validators.required, Validators.minLength(6), Validators.maxLength(50)])],
            'newPassword': [null, Validators.compose([Validators.required, Validators.minLength(6), Validators.maxLength(50)])],
            'retypePassword': [null, Validators.compose([Validators.required, Validators.minLength(6), Validators.maxLength(50)])],
        });
        this.passwordRegistryForm = this.fb.group({
            'EmailPassword': [null, Validators.compose([Validators.required, Validators.minLength(6), Validators.maxLength(50)])]
        });
    }
    getUserInfo() {
        this.userService.getUser(this.usercode)
            .subscribe(user => this.user = user, error => AlertMessage.Error = error);
    }
    loadUserAccount() {
        this.employeeInfo = null;
        this.userService.getEmployee(this.user['employeeid'])
            .subscribe(data => this.employeeInfo = Config.log(data), error => AlertMessage.Error = error);
    }
    EditPassword() {
        this.editPassword = !this.editPassword;
        if (this.editPassword)
            setTimeout("scrollToDiv2('divEditPassword',500)", 500);
    }
    EditProfileImage() {
        this.editProfileImage = !this.editProfileImage;
        if (this.editProfileImage) {
            this.whichModal = 1;
            setTimeout("scrollToDiv2('divEditProfileImage',500)", 500);
        }
    }
    EditSignature() {
        this.editSignature = !this.editSignature;
        if (this.editSignature) {
            this.whichModal = 2;
            setTimeout("scrollToDiv2('divEditSignature',500)", 500);
        }
    }
    saveEmployeeProfileImage() {
        this.uploadEmployeeSignature(this.employeeInfo['EmployeeID']);
    }
    fileChange(event) {
        console.log(event);
        this.fileList = event.target.files;
    }
    uploadEmployeeSignature(employeeID) {
        if (this.fileList.length > 0) {
            AlertMessage.Message = "Uploading profile image. Please wait ...";
            let formData = new FormData();
            for (var x = 0; x < this.fileList.length; x++) {
                let file = this.fileList[x];
                formData.append('uploadFile', file, file.name);
            }
            // let headers = new Headers()  
            // let options = new RequestOptions({ headers: headers });  
            if (this.whichModal == 1) {
                this.apiUrl1 = Config.getAPI("image/upload/" + employeeID + "/1");
            }
            else if (this.whichModal == 2) {
                this.apiUrl1 = Config.getAPI("image/upload/" + employeeID + "/0");
            }
            this.http.post(this.apiUrl1, formData, Config.getHeaders())
                .subscribe(data => this.setUploadSuccess(), error => AlertMessage.Error = error);
        }
    }
    setUploadSuccess() {
        AlertMessage.Message = "Successfully updated";
        $('#btnCloseModal').click();
    }
    uploadImage(number) {
        this.whichModal = number;
    }
    getPasswordRegistry() {
        this.userService.getPasswordRegistry(this.user['employeeid'])
            .subscribe(data => this.setPasswordRegistry(data), error => AlertMessage.Error = error);
    }
    setPasswordRegistry(data) {
        this.email = data['Email'];
        this.emailPassword = data['EmailPassword'];
        this.passwordRegistryForm = this.fb.group({
            'EmailPassword': [this.emailPassword, Validators.compose([Validators.required, Validators.minLength(6), Validators.maxLength(50)])]
        });
    }
    savePasswordRegistry(emailpass) {
        this.userService.updatePasswordRegistry(this.user['userid'], emailpass['EmailPassword'])
            .subscribe(data => this.setPasswordRegistrySaveSuccess(data), error => AlertMessage.Error = error);
    }
    setPasswordRegistrySaveSuccess(data) {
        AlertMessage.Message = "Successfully update";
    }
    showPassword() {
        this.showPass = !this.showPass;
    }
    // change password
    changePassword() {
        this.userService.updateUserPassword(this.user['userid'], this.userPassword.currentPassword, this.userPassword.newPassword)
            .subscribe(response => this.setPasswordChangeSuccess(), error => AlertMessage.setErrorMessage(error));
    }
    setPasswordChangeSuccess() {
        AlertMessage.setSuccessMessage('Successfully Updated Pssword');
        setTimeout(() => {
            AlertMessage.clear();
            this.EditPassword();
        }, 1000);
    }
    checkPasswordStrength() {
        var password = this.userPassword.newPassword;
        let numberOfElements = 0;
        numberOfElements = /.*[a-z].*/.test(password) ? ++numberOfElements : numberOfElements; // Lowercase letters
        numberOfElements = /.*[A-Z].*/.test(password) ? ++numberOfElements : numberOfElements; // Uppercase letters
        numberOfElements = /.*[0-9].*/.test(password) ? ++numberOfElements : numberOfElements; // Numbers
        numberOfElements = /[^a-zA-Z0-9]/.test(password) ? ++numberOfElements : numberOfElements; // Special characters (inc. space)
        this.userPassword.newPasswordStrength = 0;
        if (password == null || password.length < 6) {
            this.userPassword.newPasswordStrength = 0;
        }
        else if (this.isPasswordCommon(password) == true) {
            this.userPassword.newPasswordStrength = 1;
        }
        else if (numberOfElements == 0 || numberOfElements == 1 || numberOfElements == 2) {
            this.userPassword.newPasswordStrength = 2;
        }
        else if (numberOfElements == 3) {
            this.userPassword.newPasswordStrength = 3;
        }
        else if (numberOfElements == 4) {
            this.userPassword.newPasswordStrength = 4;
        }
        else {
            this.userPassword.newPasswordStrength = 5;
        }
    }
    isPasswordCommon(password) {
        return this.commonPasswordPatterns.test(password);
    }
};
UserDetails = __decorate([
    Component({
        templateUrl: 'userDetails.html'
    }),
    __metadata("design:paramtypes", [FormBuilder, HttpClient, UserService, Router, ActivatedRoute, AuthGuard])
], UserDetails);
export { UserDetails };
//# sourceMappingURL=userDetails.js.map
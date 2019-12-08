import { Component,OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient} from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';

//Service
import { UserService } from '../../../services/user.service';
import { Config } from "../../../config";
import { AlertMessage } from "../../../library/AlertMessage";

//Guard
import { AuthGuard } from '../../../authGuard.guard';

declare var moment :any;
declare var $ :any;

@Component({
	templateUrl: 'userDetails.html'
})

export class UserDetails implements OnInit {

	user: any;
	usercode: any;
	employeeInfo: any;
	selectedLocationId: string = "";
	employeeForm: FormGroup;
	passwordRegistryForm: FormGroup;
	
	editPassword : boolean = false;
	editProfileImage : boolean = false;
	editSignature : boolean = false;
	fileList: FileList;

	whichModal: number = 0;
	apiUrl1: any = "";

	email: string = "";
	emailPassword: string = "";
	showPass: boolean = false;

	// change password
	userPassword: Password = <Password> {		
		currentPassword: "",
		newPassword: "",
		retypePassword: "",
		isCurrentMatch: false,
		isRetypeMatch: true,
		newPasswordStrength: 0
	};

	constructor(private fb: FormBuilder, private http: HttpClient,  private userService: UserService, private router: Router, private route: ActivatedRoute, private authGuard: AuthGuard) { }
	
	ngOnInit(){	

		AlertMessage.init();
		this.clear();
		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);
		
		this.selectedLocationId = this.user['locationcode'];
		
		this.initiateForm();
		this.loadUserAccount();
	}

	clear(){
		this.userPassword.currentPassword = "";
		this.userPassword.newPassword = "";
		this.userPassword.retypePassword = "";
		this.user = null;
	}

	initiateForm(){

		this.employeeForm = this.fb.group({
			'currentPassword': [null, Validators.compose([Validators.required, Validators.minLength(6), Validators.maxLength(50)])],
			'newPassword': [null, Validators.compose([Validators.required, Validators.minLength(6), Validators.maxLength(50)])],
			'retypePassword': [null, Validators.compose([Validators.required,Validators.minLength(6), Validators.maxLength(50)])],
		});


		this.passwordRegistryForm = this.fb.group({
			'EmailPassword': [null, Validators.compose([Validators.required, Validators.minLength(6), Validators.maxLength(50)])]
		});		

	}

	getUserInfo(){
		this.userService.getUser(this.usercode)
			.subscribe(
				user => this.user = user,
				error => AlertMessage.Error = error
			);
	}


	loadUserAccount(){
		this.employeeInfo = null;

		this.userService.getEmployee(this.user['employeeid'])
		.subscribe(
			data =>  this.employeeInfo = Config.log(data),
			error => AlertMessage.Error = error
		);
	}
	

	EditPassword(){
		this.editPassword = !this.editPassword;
		if(this.editPassword) setTimeout("scrollToDiv2('divEditPassword',500)",500);
	}

	EditProfileImage(){
		this.editProfileImage = !this.editProfileImage;
		if(this.editProfileImage) {
			this.whichModal = 1;
			setTimeout("scrollToDiv2('divEditProfileImage',500)",500);
		}
	}

	EditSignature(){
		this.editSignature = !this.editSignature;
		if(this.editSignature) {
			this.whichModal = 2;
			setTimeout("scrollToDiv2('divEditSignature',500)",500);
		}
	}


	saveEmployeeProfileImage(){

		this.uploadEmployeeSignature(this.employeeInfo['EmployeeID']);
	}


	fileChange(event){
		console.log(event);
		this.fileList = event.target.files;
	}


	uploadEmployeeSignature(employeeID: string){

		
		if (this.fileList.length > 0) {  

			AlertMessage.Message = "Uploading profile image. Please wait ...";
			let formData: FormData = new FormData();  			
			
			for(var x=0;x<this.fileList.length;x++)
			{
				let file: File = this.fileList[x];  
				formData.append('uploadFile', file, file.name);
			}  
	
			// let headers = new Headers()  
			// let options = new RequestOptions({ headers: headers });  
			
			
			if(this.whichModal == 1){
				this.apiUrl1 = Config.getAPI("image/upload/" + employeeID + "/1");
			}
			else if(this.whichModal == 2) {
				this.apiUrl1 = Config.getAPI("image/upload/" + employeeID + "/0");  
			}

			
			this.http.post(this.apiUrl1, formData, Config.getHeaders())  
			.subscribe(  
				data => this.setUploadSuccess(),  
				error => AlertMessage.Error = error
			)  
		}  
	}

	setUploadSuccess(){		

		AlertMessage.Message = "Successfully updated";
		$('#btnCloseModal').click();
	}



	uploadImage(number){

		this.whichModal = number;
		
	}


	getPasswordRegistry(){

		this.userService.getPasswordRegistry(this.user['employeeid'])
		.subscribe(
			data =>  this.setPasswordRegistry(data),
			error => AlertMessage.Error = error
		);
	}

	setPasswordRegistry(data){

		this.email = data['Email'];
		this.emailPassword =  data['EmailPassword'];

		this.passwordRegistryForm = this.fb.group({
			'EmailPassword': [this.emailPassword , Validators.compose([Validators.required, Validators.minLength(6), Validators.maxLength(50)])]
		});
	}

	savePasswordRegistry(emailpass){
		this.userService.updatePasswordRegistry(this.user['userid'], emailpass['EmailPassword'] )
			.subscribe(
				data =>  this.setPasswordRegistrySaveSuccess (data),
				error => AlertMessage.Error = error
			);
	}

	setPasswordRegistrySaveSuccess(data){

		AlertMessage.Message = "Successfully update";
	}

	showPassword(){
		this.showPass = !this.showPass;
	}



	// change password

	changePassword(){
		this.userService.updateUserPassword(this.user['userid'], this.userPassword.currentPassword, this.userPassword.newPassword)
		.subscribe(
			response =>  this.setPasswordChangeSuccess(),
			error => AlertMessage.setErrorMessage(error)
		);	
		
	}

	setPasswordChangeSuccess(){
		AlertMessage.setSuccessMessage('Successfully Updated Pssword');
		setTimeout(() => {
			AlertMessage.clear();
			this.EditPassword();
		}, 1000);
	}



	checkPasswordStrength(){

		var password = this.userPassword.newPassword;

		let numberOfElements = 0;
        numberOfElements = /.*[a-z].*/.test(password) ? ++numberOfElements : numberOfElements;      // Lowercase letters
        numberOfElements = /.*[A-Z].*/.test(password) ? ++numberOfElements : numberOfElements;      // Uppercase letters
        numberOfElements = /.*[0-9].*/.test(password) ? ++numberOfElements : numberOfElements;      // Numbers
        numberOfElements = /[^a-zA-Z0-9]/.test(password) ? ++numberOfElements : numberOfElements;   // Special characters (inc. space)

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

	isPasswordCommon(password: string): boolean {
        return this.commonPasswordPatterns.test(password);
	}
	
	private commonPasswordPatterns = /passw.*|12345.*|09876.*|qwert.*|asdfg.*|zxcvb.*|footb.*|baseb.*|drago.*/;

	

}



interface Password{
	currentPassword: string;
	newPassword: string;
	retypePassword: string;
	isCurrentMatch: boolean;
	isRetypeMatch: boolean;
	newPasswordStrength: number;
}

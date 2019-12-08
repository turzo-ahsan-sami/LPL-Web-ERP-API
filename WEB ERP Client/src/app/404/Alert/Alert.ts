import { Component, OnInit, Input } from '@angular/core';
import { MISService } from '../../services/mis.service';
import { UserService } from '../../services/user.service';
import { AlertMessage } from "../../library/AlertMessage";
import { Library } from "../../library/library";
import { Router} from '@angular/router';


@Component({
	selector: 'Alert',
	templateUrl: 'Alert.html'
})
export class Alert implements OnInit {

	user: any;

	Error: any;
	Warning: string = "";
	Message: string = "";
	ClearAlert: boolean = false;

	ErrorTitle: string = "";
	ErrorDetails: string = "";
	showDetails: boolean = false;

	constructor(private router: Router, private userService: UserService, private MISService: MISService) { }

	ngOnInit() {

		this.getError();

	}

	getError(){

		try
		{

			//console.log("In Error Alert");
			var error = AlertMessage.Error;
			// console.log(error);
			//console.log(this.Error);

			if(AlertMessage.ClearAlert){
				this.Warning = "";
				this.Message = "";
				this.Error = null;
				AlertMessage.ClearAlert = false;
			}


			if(error!=null) 
			{
				this.showDetails=false;
				this.Error = error;

				//console.log(this.Error);
				


				// Checking Status Report
				if(this.Error.status===401) this.router.navigate(['/login']);
				else if(this.Error.status===0) 
				{
					this.callGetError();
					return "Unable to connect server. Please try again.";
				}
				
				if(this.Error==null || Library.isNullOrEmpty(this.Error._body)) 
				{
					this.callGetError();
					return;
				}

				var errors = JSON.parse(this.Error._body);
				if(errors!=null)
				{
					this.ErrorTitle = errors.ExceptionMessage;
					this.ErrorDetails = errors.StackTrace;
				}

				// console.log(errors);
				
				var IEx  = errors.InnerException;
				if(IEx!=null) 
				{
					this.ErrorTitle = IEx.ExceptionMessage;
					if(this.ErrorDetails.length==0) {
						if(IEx.StackTrace!=null && IEx.StackTrace.length>0)	this.ErrorDetails = IEx.StackTrace;
					}
				}

				if(this.ErrorTitle =="") 
				{
					// console.log("Ignoring error reporting...");
					this.Error = null;
				}

				AlertMessage.Error = null;
			}

			// Message
			var message = AlertMessage.Message;
			if(message.length>0) 
			{
				this.Message = message;
				AlertMessage.Message = "";
			}

			// Warning
			var warning = AlertMessage.Warning;
			if(warning.length>0) 
			{
				this.Warning = warning;
				AlertMessage.Warning = "";
			}
			
			

		}
		catch(e){
			if(e.message!="Unexpected token < in JSON at position 0") console.log('Alert Error: ' + e.message);
		}

		this.callGetError();
	}

	callGetError(){
		setTimeout(()=>{
			this.getError();
		},1000);
	}

	toggleDetails(){
		this.showDetails = !this.showDetails;
	}

	clearErrorData(){
		AlertMessage.Error = this.Error = null;
	}

	sendErrorLog(){
		this.user = this.userService.getLoggedUser(); 
		var routePath =  this.router.routerState.snapshot.url;
		this.MISService.saveErrorLogs(this.user['employeeid'], this.ErrorTitle, this.ErrorDetails, routePath)
			.subscribe(
				response => this.Message = "We have received the error. Thank you to help us :)", this.Error=null
			);

		this.Error = null;
	}

}
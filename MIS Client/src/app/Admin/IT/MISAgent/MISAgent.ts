import { Component,OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";

//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { MISService } from '../../../services/mis.service';

//Guard
import { AuthGuard } from '../../../authGuard.guard';

declare var moment: any;


@Component({
	templateUrl: 'MISAgent.html'
})
export class MISAgent implements OnInit {

	isAgentActive: boolean = false;

	constructor( private userService: UserService, private misService: MISService) { }

	ngOnInit() {
	}

	toggleMISAgent(){
		if(this.isAgentActive) this.isAgentActive = false;
		else this.isAgentActive = true;

		if(this.isAgentActive) this.checkAndRunMISAgent();
	}

	checkAndRunMISAgent(){

		if(!this.isAgentActive) return;

		setTimeout(() => {
			if(this.isAgentActive) 
			{
				this.checkAndRunMISAgent();
				console.log("Checking task to execute");
				let hour = moment().get('hour');
				if(hour>7 && hour<=17 ) this.executeTask();
			}
		}, 600000);
	}

	executeTask(){

		this.misService.checkNewGRN()
		.subscribe(
			data => Config.log(data),
			error => AlertMessage.Error = error
		);
	}

}
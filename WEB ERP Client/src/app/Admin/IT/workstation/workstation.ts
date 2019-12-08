import { Component,OnInit } from '@angular/core';
import { Router } from '@angular/router';
declare var $ :any;

import { Config } from "../../../config";
import { Library } from "../../../library/library";import { AlertMessage } from "../../../library/AlertMessage";

//Guard
import { AuthGuard } from '../../../authGuard.guard';


//Service
import { WorkstationService } from '../../../services/workstation.service';


@Component({
	templateUrl: 'workstation.html'
})
export class Workstation implements OnInit {

	message: string="";
	errors: string="";

	offlineTotal: number = 0;
	onlineTotal: number = 0;


	workstations: any[];


	constructor(private router: Router,  private authGuard: AuthGuard, private workstationService: WorkstationService){
	}

	ngOnInit() {
		this.loadWorkstations();
	}

	loadWorkstations(){
		this.message ="Loading workstation list. Please wait ...";
		this.workstationService.getWorkstationList()
			.subscribe(
				data => this.setReport(data),
				error => AlertMessage.Error = error
			);
	}

	setReport(data){
		this.message ="";
		
		if(data==null) return;

		this.workstations = data;
		this.offlineTotal =0;
		this.onlineTotal=0;

		for(var x=0;x<data.length;x++){
			if(data[x].IsAvailable) this.onlineTotal++;
			else this.offlineTotal++;
		}
	}

	autoLoadData(){
		this.loadWorkstations();
	}


}
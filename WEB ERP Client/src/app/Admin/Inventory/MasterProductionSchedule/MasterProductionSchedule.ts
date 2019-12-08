import { Component,OnInit} from '@angular/core';

import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";

//Service
import { UserService } from '../../../services/user.service';
import { ProductionPlanningService } from "../../../services/productionPlanning.service";


//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { ProductionPlanningProduct } from '../../../classes/ProductionPlanningProduct';


declare var $ :any;
declare var moment :any;



@Component({
	templateUrl: 'MasterProductionSchedule.html'
})
export class MasterProductionSchedule implements OnInit {

	user: any;

	scheduleList: any[];
	products: any[];
	positiveMaterials: any[];
	negativeMaterials: any[];
	materials: any[];

	MPSCode: string = "" ;
	ScheduleDate: string = "" ;
	ShortagePercent: number = 0;

	mpsDetails: boolean;

	twoMonthAgoMonthName: string = "";
	lastMonthName: string = "";
	nextMonthName: string = "";
	nextNextMonthName: string = "";
	currentMonthName: string = "";
	month3Name: string = "";

	subReportName: string = "";
	ProfileMaterial: any = null;

	constructor(private authGuard: AuthGuard, private planningService: ProductionPlanningService, private userService: UserService) { }

	ngOnInit() {

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);
	
		this.twoMonthAgoMonthName =moment().subtract(2,'months').format('MMM,YY');
		this.lastMonthName = moment().subtract(1,'months').format('MMM,YY');
		this.currentMonthName = moment().format('MMM,YY');
		this.nextMonthName = moment().add(1,'months').format('MMM,YY');
		this.nextNextMonthName = moment().subtract(2,'months').format('MMM,YY');		
		this.month3Name = moment().subtract(3,'months').format('MMM,YY');

		this.mpsDetails = false;
		this.getProductionPlanningSchedule();
	}

	
	getProductionPlanningSchedule(){
		
		AlertMessage.init();

		this.planningService.getProductionPlanningSchedule()
		.subscribe(
			data => this.setProductReport(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setProductReport(data){
		this.scheduleList = data;
		this.getProductionScheduleDetails(0);
	}


	getProductionScheduleDetails(index: number){

		AlertMessage.clear();

		var mpsID = this.scheduleList[index].MPSID;
		this.MPSCode = this.scheduleList[index].MPSCode;
		this.ScheduleDate = this.scheduleList[index].ScheduleDate;
		this.ShortagePercent = this.scheduleList[index].ShortagePercent;

		this.products = null;

		this.planningService.getProductionPlanningScheduleDetails(mpsID)
		.subscribe(
			data => this.setPSDetails(data),
			error => AlertMessage.setErrorMessage(error)
		);

		this.getProductMaterialAvailableReport(this.scheduleList[index].MPSCode);
	}


	getProductMaterialAvailableReport(MPSCode: string){

		AlertMessage.clear();

		this.materials = null;
		
		this.planningService.getProductMaterialAvailableReport(MPSCode)
		.subscribe(
			data => this.setMaterialReport(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setMaterialReport(data){

		this.materials = data; // data['materials'];
		this.positiveMaterials = this.materials.filter(m=> m.TotalAvailableQuantity>0); // data['positiveMaterial'];
		this.negativeMaterials = this.materials.filter(m=> m.TotalAvailableQuantity<=0); //data['negativeMaterial'];		
	}

	setPSDetails(data){

		this.products = data;
		setTimeout("calculateTableTotal('tblOA')",500);
	}

	showMaterialReport(index: number){
		this.products[index].IsOpen = !this.products[index].IsOpen;
	}


	MPS(num){	
		if(num == 1) this.mpsDetails = true;
		else if(num == 0) this.mpsDetails = false;
	}


	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}



}
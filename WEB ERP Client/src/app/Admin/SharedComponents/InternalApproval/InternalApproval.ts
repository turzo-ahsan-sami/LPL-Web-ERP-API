import { Component, OnInit, Input } from '@angular/core';

// library
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
import { Config } from "../../../config";
import { AuthorizedUser } from "../../../library/AuthorizedUser";

// Service
import { UserService } from "../../../services/user.service";
import { InventoryService } from "../../../services/inventory.service";
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
import { SharedComponentServiceService } from "../../../services/sharedComponentService.service";
import { MaterialService } from "../../../services/material.service";

// Guard
import { AuthGuard } from "../../../authGuard.guard";

declare var $: any;
declare var moment: any;


@Component({
	selector: 'InternalApproval',
	templateUrl: 'InternalApproval.html'
})

export class InternalApproval implements OnInit {

	@Input() SourceType: string;

	user: any;

	dateFrom: string = moment().startOf('month').format(Common.SQLDateFormat);
	dateTo: string = moment().format(Common.SQLDateFormat);


	InternalApprovalMaterials: any[] = [];
	InternalApprovalMaterialsImport: any[] = [];

	InternalApprovals: any[] = [];
	InternalApprovalReport: any[] = [];
	totalInternalApprovalAmount : number = 0;
	SelectedInternalApproval: any;

	GrandTotal : number = 0;

	ShowInReport: boolean = true;
	
	isChildInitialized: boolean = false;

	constructor( private authGuard: AuthGuard,  private userService: UserService, private sharedService: SharedComponentServiceService, private inventoryService: InventoryService, private materialService: MaterialService, private planningService: ProductionPlanningService, private comparativeStudy: ComparativeStudyService) { }
	
	
	ngOnInit() {

		AlertMessage.init();

		
		this.getInternalApprovalMaterials();
	}


	
	getDatePickerValues(e: string, status: number){
		
		(status == 1) ? this.dateFrom = e : this.dateTo = e;
			
		if(Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo)) return;

		this.getInternalApprovalMaterials();		
	}

	

	//  Internal Approval Materials

	getInternalApprovalMaterials(){

		this.InternalApprovalMaterials = [];
		this.InternalApprovalMaterialsImport = [];

		if(Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo)) return;

		if(this.SourceType =='local'){
			this.comparativeStudy.getInternalApprovalMaterialsLocal(this.dateFrom, this.dateTo)
			.subscribe(
				data => this.setInternalApprovalMaterials(data),
				error => AlertMessage.Error = error
			);
		}
		else if(this.SourceType =='import'){
			this.comparativeStudy.getInternalApprovalMaterialsImport(this.dateFrom, this.dateTo)
			.subscribe(
				data => this.setInternalApprovalMaterials(data),
				error => AlertMessage.Error = error
			);
		}
	}

	setInternalApprovalMaterials(data){
		// console.log(data);

		if(this.SourceType =='local') this.InternalApprovalMaterials = data;

		else if(this.SourceType =='import') this.InternalApprovalMaterialsImport = data;
	}

	
	getInternalApprovalReport(item: any){

		this.SelectedInternalApproval = item;

		this.comparativeStudy.getInternalApprovalReport(item.ID)
		.subscribe(
			data => this.setInternalApprovalReport(data),
			error => AlertMessage.Error = error
		);
	}


	setInternalApprovalReport(data){
		this.InternalApprovalReport = (data);
		var grandTotal = 0;
		this.GrandTotal  = 0;

		for(let supplier of this.InternalApprovalReport){
			supplier['totalAmount'] = 0;
			for(let material of supplier.Materials)
			{
				var amount = Library.valueDouble(material.Quantity) * Library.valueDouble(material.Price);
				material['Amount'] = amount;
				supplier['totalAmount'] += (Library.valueDouble(material['Amount']));
				grandTotal += amount;
			}
		}
		
		this.GrandTotal = grandTotal;
	}



	setPrint(){

		this.ShowInReport = false;
		
		setTimeout(() => {
			(window as any).printReportById('divInternalApprovalReport', 'Internal Approval Report');
		}, 100);

		setTimeout(() => {
			this.ShowInReport = true;
		}, 500);
	}


	// Version
	getVersionNo(VersionNo: string){
		if(!Library.isNullOrEmpty(VersionNo)) return "| Version: " + VersionNo;
	}


	// Sort 
	sortData(Data: any[], fieldName: string){
		Data = Library.sortArray(Data, fieldName);
	}


	// NEW DATA
	IsNewData(Date: string){
		return Library.isNewData(Date);
	}


	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}
}
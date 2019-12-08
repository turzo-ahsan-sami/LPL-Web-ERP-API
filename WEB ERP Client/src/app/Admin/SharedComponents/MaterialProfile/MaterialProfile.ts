import { Component, OnInit, Input } from '@angular/core';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
import { AuthorizedUser } from "../../../library/AuthorizedUser";

//Service
import { UserService } from '../../../services/user.service';
import { MaterialService } from "../../../services/material.service";

//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $: any;
declare var moment: any;


@Component({
	selector: 'MaterialProfile',
	templateUrl: 'MaterialProfile.html'
})
export class MaterialProfile implements OnInit {

	@Input() MaterialCode: string;


	user: any;

	hasEditAuth: boolean = false;
	isEdit: boolean = false;

	MaterialName: string = '';
	FreeStock: number = 0;
	QuarantineQuantity: number = 0;
	RequisitionQuantity: number = 0;
	BookingQuantity: number = 0;
	ActualFreeStock: number = 0;

	Product: any;

	freeStockDetails: any[] = [];
	productionFloorStock: any[] = [];
	materialDetails: any = null;
	productDetails: any[] = [];
	quarantineQuantity: any[] = [];
	requisitionQuantity: any[] = [];
	purchaseHistory: any[] = [];
	requisitions: any[] = [];
	canceledRequisitions: any[] = [];

	purchaseEvents: any[] = [];
	
	totalAvailableQty: number = 0;
	totalScheduleQuantity: number = 0;	
	totalStandardQuantity: number = 0;
	totalBookingQuantity: number = 0;	
	totalRequiredQuantity: number = 0;

	totalNoofBatchInProcess: number = 0;
	totalNoofBatchInRelease: number = 0;

	UOM: string = '';

	currentMonth: string = '';

	actualQualifiedBatch: number = 0;
	ProfileSupplier: any;


	constructor(
		private authGuard: AuthGuard, private userService: UserService, private materialService: MaterialService
	) { }


	ngOnInit() {

		setTimeout("showLoader()",100);

		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.hasEditAuth = false || AuthorizedUser.isSupplyChainEmployee(this.user) || AuthorizedUser.isItLogin(this.user);

		this.freeStockDetails = [];
		this.materialDetails = null;
		this.productDetails = [];
		this.quarantineQuantity = [];
		this.requisitionQuantity = [];

		this.MaterialName = '';
		this.FreeStock = 0;
		this.QuarantineQuantity = 0;
		this.RequisitionQuantity = 0;
		this.BookingQuantity = 0;
		this.ActualFreeStock = 0;
		
		this.totalAvailableQty = 0;
		this.totalScheduleQuantity = 0;
		this.totalStandardQuantity = 0;
		this.totalBookingQuantity = 0;
		this.totalRequiredQuantity = 0;

		this.actualQualifiedBatch = 0;

		this.currentMonth = moment().format('MMM YY');				
	
		
		this.getMaterialProfile();

				
		setTimeout("initJS()",100);		
	}




	getMaterialProfile(){


		this.freeStockDetails = [];
		this.materialDetails = null;
		this.productDetails = [];
		this.quarantineQuantity = [];
		this.requisitionQuantity = [];
			
	
		this.materialService.getMaterialProfile(this.MaterialCode)
		.subscribe(
			data => this.setProfileDetails(data),
			error => AlertMessage.Error = error
		);

		this.MaterialCode = "";


	}


	setProfileDetails(data)
	{

		// console.log(data);

		this.materialDetails = data['material'][0];
		this.freeStockDetails = data['freeStock'];
		this.productionFloorStock = data['productionFloorStock'];
		this.purchaseEvents = data['purchaseEvents'];
		this.productDetails = data['productDetails'];
		this.quarantineQuantity = data['quarantineQuantity'];
		this.requisitionQuantity = data['requisition'];
		this.purchaseHistory = data['purchaseHistory'];
		this.requisitions = data['requisitions'];
		this.canceledRequisitions = data['canceledRequisitions'];

		this.UOM = data['material'][0]['UOM'];

		console.log(this.productDetails);

		if(this.materialDetails.VersionNo) this.MaterialName = this.materialDetails.MaterialName + " | ver. " + this.materialDetails.VersionNo;
		else this.MaterialName = this.materialDetails.MaterialName;

		this.MaterialCode = this.materialDetails.MaterialCode;

		Common.setTagHistory('Material', this.materialDetails.MaterialName, this.materialDetails.MaterialCode);

		this.calculateDaysBetweenPurchaseEvents();
		this.calculateTotal();
	
		//var productDetailsLength = Library.getLength(this.productDetails);
		//if(productDetailsLength == 0) AlertMessage.Warning = "No Product Details Found"; 
	
		setTimeout("initJS()",100);	
		setTimeout("hideLoader()",100);

		this.MaterialCode="";
		// console.log(this.canceledRequisitions);
	}

	calculateDaysBetweenPurchaseEvents(){
		var getLength = Library.getLength(this.purchaseEvents);
		for(var x=0; x<getLength; x++)
		{
			if(x > 0) this.purchaseEvents[x]['DaysBetweenEvents'] = Common.DifferenceBetweenDates(this.purchaseEvents[x-1]['CreatedOn'], this.purchaseEvents[x]['CreatedOn']) + ' Days';
		}
	}
	
	calculateTotal(){

		this.totalAvailableQty = 0;
		this.totalStandardQuantity = 0;
		this.totalScheduleQuantity = 0;
		this.totalRequiredQuantity = 0;
		this.totalBookingQuantity = 0;
		this.QuarantineQuantity = 0;
		this.RequisitionQuantity = 0;
		this.actualQualifiedBatch = 0;

		this.totalNoofBatchInProcess = 0;
		this.totalNoofBatchInRelease = 0;


		if(Library.getLength(this.quarantineQuantity) > 0) this.QuarantineQuantity = this.quarantineQuantity[0]['QuarantineQty'];
		
		// Free Stock Details Total
		var freeStockDetailsLength = Library.getLength(this.freeStockDetails);
		for(var x=0; x<freeStockDetailsLength; x++)
		{
			this.totalAvailableQty += this.freeStockDetails[x]['AvailableQty'];
		}
		
		// Product Details Total
		var productDetailsLength = Library.getLength(this.productDetails);
		for(var x=0; x<productDetailsLength; x++)
		{
			this.productDetails[x]['RequiredQuantity'] = Library.valueDouble( this.productDetails[x]['StandardQuantity']) +  Library.valueDouble(this.productDetails[x]['ScheduleQuantity']);
			this.totalScheduleQuantity += this.productDetails[x]['ScheduleQuantity'];
			this.totalStandardQuantity += this.productDetails[x]['StandardQuantity'];
			this.totalBookingQuantity += this.productDetails[x]['BookingQuantity'];
			this.totalNoofBatchInProcess += this.productDetails[x]['NoofBatchInProcess'];
			this.totalNoofBatchInRelease += this.productDetails[x]['NoofBatchInRelease'];
		}
		
		this.totalRequiredQuantity = Library.valueDouble(this.totalScheduleQuantity) +  Library.valueDouble(this.totalStandardQuantity);

		this.ActualFreeStock = (Library.valueDouble(this.totalAvailableQty) + Library.valueDouble(this.QuarantineQuantity)) - Library.valueDouble(this.totalBookingQuantity);
	
		for(var x=0; x<this.requisitionQuantity.length; x++)
		{
			this.RequisitionQuantity += this.requisitionQuantity[x]['Qty'];
		}

		// actual qualified batch

		if(this.ActualFreeStock < this.totalStandardQuantity) this.actualQualifiedBatch = 0;
		else if(this.ActualFreeStock > this.totalStandardQuantity) this.actualQualifiedBatch = Math.floor(Library.valueDouble(this.ActualFreeStock) / Library.valueDouble(this.totalStandardQuantity));


		// Production Floor Stock Details Total
		var productionFloorStockLength = Library.getLength(this.productionFloorStock);
		for(var x=0; x<productionFloorStockLength; x++)
		{
			this.productionFloorStock[0]['totalHandoverQty'] += this.productionFloorStock[x]['HandoverQty']; 
			this.productionFloorStock[0]['totalIssueqty'] += this.productionFloorStock[x]['Issueqty']; 
		}
		

	}



	editMaterialProfile(){
		this.isEdit = !this.isEdit;
	}

	setMaterialSource(selection: string){
		this.materialDetails.SourceType = selection;
	}

	updateInventoryMaterial(){

		this.materialService.updateInventoryMaterial(this.materialDetails.MaterialCode, this.materialDetails.MOQ, this.materialDetails.MSL, this.materialDetails.MaterialGrade, this.materialDetails.SourceType, this.materialDetails.ShortSpec, this.user['employeeid'])
		.subscribe(
			res => this.setUpdateSuccess(),
			error => AlertMessage.setErrorMessage(error)
		)
	}

	setUpdateSuccess(){
		AlertMessage.setUpdateSuccess();

		setTimeout(() => {
			AlertMessage.clear();
			this.getMaterialProfile();
		}, 1000);
	}


	getVersionNo(VersionNo: string){
		if(!Library.isNullOrEmpty(VersionNo)) return "| Version: " + VersionNo;
	}

	getMaterialGrade(MaterialGrade: string){
		if(!Library.isNullOrEmpty(MaterialGrade)) return "| Grade: " + MaterialGrade;
	}

	IsNewData(ApprovedOn: string){
		return Library.isNewData(ApprovedOn);
	}


	// supplier profile
		
	getSupplierProfile(SupplierCode: string) {
		this.ProfileSupplier = null;
		setTimeout(()=>
		{ 
			this.ProfileSupplier = {SupplierCode: SupplierCode};
		},500);			
	}

	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}

	closePanel(){
		AlertMessage.ClosePanelCode = "MP"; 
	}


	sortData(Data: any[], fieldName: string){
		Data = Library.sortArray(Data, fieldName);
	}


	getMaterialSpecs(material: any){
		return Common.getMaterialSpecs(material);
	}

	
}
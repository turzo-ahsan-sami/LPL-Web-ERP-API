import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
import { AuthorizedUser } from "../../../library/AuthorizedUser";

//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { MISService } from '../../../services/mis.service';
import { InventoryService } from "../../../services/inventory.service";
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
import { SupplyChainService } from "../../../services/supplychain.service";


import { Departments } from '../../../classes/Departments.class';


//Guard
import { AuthGuard } from '../../../authGuard.guard';

declare var $: any;
declare var moment: any;

@Component({
	templateUrl: 'DashboardPPIC.html'
})
export class DashboardPPIC implements OnInit {

	message: string = "";
	errors: string = "";
	user: any;

	departments = new Departments();

	productionLocation: string = '0';	
	DosageFormList: any[] = [];
	
	WIPReport: any[] = [];
	processList: any[] = [];
	productList: any[] = [];
	tempProductList: any[] = [];
	productDetails: any[] = [];
	tempProductDetails: any[] = [];

	selectedDosageForm: string = "All";
	selectedProductID: string = "";
	selectedProductIndex: number = -1;

	totalGeneral: number = 0;
	totalCepha: number = 0;
	totalAll: number = 0;
	
	totalBatchGeneral: number = 0;
	totalBatchCepha: number = 0;
	totalBatchAll: number = 0;



	// PO QC Report

	purchaseorderQCreport: any[] = [];

	TotalPO: number = 0;
	TotalPOClosable: number = 0;


	constructor(
		private fb: FormBuilder, private authGuard: AuthGuard, private userService: UserService, private dashboardService: DashboardService, private scmService: SupplyChainService,
		private misService: MISService, private inventoryService: InventoryService, private planningService: ProductionPlanningService, private router: Router
	) {

	}

	ngOnInit() {

		AlertMessage.init();

		this.message = this.errors = "";
		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		if (this.user.department == this.departments.Information_Technology || this.user.department == this.departments.Production) {
			this.router.navigate(['ppic/dashboard']);
		}
		else if (this.user.department == this.departments.PMD) this.router.navigate(['pmd/dashboard']);
		else if (this.user.department == this.departments.Admin) this.router.navigate(['admin/dashboard']);
		else if (this.user.department == this.departments.Sales) this.router.navigate(['sales/dashboard']);
		else if (this.user.department == this.departments.Commercial) this.router.navigate(['commercial/dashboard']);
		else if (this.user.department == this.departments.Distribution) this.router.navigate(['distribution/dashboard']);
		else if (this.user.department == this.departments.Human_Resource) this.router.navigate(['hr/dashboard']);
		else if (this.user.department == this.departments.Supply_Chain_Management) this.router.navigate(['commercial/dashboard']);
		else this.router.navigate(['hrms/addressbook']);
		

		this.totalGeneral = 0;
		this.totalCepha = 0;
		this.totalAll = 0;
		this.totalBatchGeneral = 0;
		this.totalBatchCepha = 0;
		this.totalBatchAll = 0;

		this.getDosageFormList();
		//this.ProductDetailsCount();

		this.getProductionStatusforWIP();


		this.getPurchaseOrderQCReport();

		setTimeout("hideLoader()", 2000);
		setTimeout("initJS()", 100);
	}

	getDosageFormList(){
		this.DosageFormList = [];
		this.inventoryService.getDosageFormList().subscribe(
			data => this.setDosageFormList(data),
			error => AlertMessage.Error = error
		);
	}

	setDosageFormList(data){
		this.DosageFormList = (data);
		this.DosageFormList.push({
			DosageFormName: 'All'
		});

		for(var x=0; x<this.DosageFormList.length; x++){
			this.DosageFormList[x].IsSelected = false;
		}
		this.DosageFormList[this.DosageFormList.length - 1].IsSelected = true;
		setTimeout("initJS()", 100);
	}

	setProductionLocation(productionLocation: string) {
		this.WIPReport = [];
		this.processList = [];
		this.productList = [];
		this.tempProductList = [];
		this.productDetails = [];
		this.tempProductDetails = [];
		this.productionLocation = productionLocation;
		this.getProductionStatusforWIP();
	}


	getProductionStatusforWIP() {
		this.dashboardService.getProductionStatusforWIP(this.productionLocation)
		.subscribe(
			data => this.setProductionStatusforWIP(data),
			error => AlertMessage.Error = error
		);
		setTimeout("initJS()", 100);
	}
	
	setProductionStatusforWIP(data){

		this.WIPReport = JSON.parse(JSON.stringify(data));
		
		this.processList = JSON.parse(JSON.stringify(data['processList']));
		this.productList = JSON.parse(JSON.stringify(data['products']));
		this.productDetails = JSON.parse(JSON.stringify(data['report']));
		
		this.tempProductList = JSON.parse(JSON.stringify(data['products']));
		this.tempProductDetails = JSON.parse(JSON.stringify(data['report']));
		
		if(this.productionLocation == '0') {
			this.totalAll = this.productList.length;
		}
		else if(this.productionLocation == 'General') {
			this.totalGeneral = this.productList.length;
		}
		else if(this.productionLocation == 'Cepha') {
			this.totalCepha = this.productList.length;
		}

		// product list details count
		this.ProductDetailsCount();

		// dosage form product count
		this.DosageFormListCount();


		

		this.FILTER_REPORT();

		setTimeout("initJS()", 100);
	}

	

	DosageFormListCount() {
		for (var x = 0; x < this.DosageFormList.length; x++) {
			this.DosageFormList[x].Total = 0;
			this.DosageFormList[x].batchTotal = 0;
		}
		for (var x = 0; x < this.DosageFormList.length; x++) 
		{
			for (var y = 0; y < this.productList.length; y++) 
			{
				if (this.DosageFormList[x].DosageFormName == this.productList[y].DosageForm) 
				{
					++this.DosageFormList[x].Total;
					this.DosageFormList[x].batchTotal += Library.valueInt(this.productList[y].totalBatch);
				}
			}
		}
		
		this.DosageFormList[this.DosageFormList.length - 1].Total = this.productList.length;
		for (var y = 0; y < this.productList.length; y++) this.DosageFormList[this.DosageFormList.length - 1].batchTotal += Library.valueInt(this.productList[y].totalBatch);
	}

	ProductDetailsCount() {
		for (var x = 0; x < this.productList.length; x++) this.productList[x].totalBatch = 0;
		for (var x = 0; x < this.productList.length; x++) {
			for (var y = 0; y < this.productDetails.length; y++) {
				if (this.productList[x].ProductID == this.productDetails[y].ProductID) {
					++this.productList[x].totalBatch;
				}
			}
		}

		if(this.productionLocation == '0') {
			this.totalBatchAll = 0;
			for (var x = 0; x < this.productList.length; x++) this.totalBatchAll += Library.valueInt(this.productList[x].totalBatch); 
		}
		else if(this.productionLocation == 'General') {
			this.totalBatchGeneral = 0;
			for (var x = 0; x < this.productList.length; x++) this.totalBatchGeneral += Library.valueInt(this.productList[x].totalBatch); 
		}
		else if(this.productionLocation == 'Cepha') {
			this.totalBatchCepha = 0;
			for (var x = 0; x < this.productList.length; x++) this.totalBatchCepha += Library.valueInt(this.productList[x].totalBatch); 
		}
	}



	filterByDosageForm(dosageformname, index){
		this.selectedDosageForm = dosageformname;
		if(dosageformname == 'All'){
			for(var x=0; x<this.DosageFormList.length; x++){
				this.DosageFormList[x].IsSelected = false;
			}
			this.DosageFormList[this.DosageFormList.length - 1].IsSelected = true; 
		}
		else{
			this.DosageFormList[this.DosageFormList.length - 1].IsSelected = false; 
			this.DosageFormList[index].IsSelected = !this.DosageFormList[index].IsSelected;
		}
		var flag = false;
		for(var x=0; x<this.DosageFormList.length-1; x++){
			if(this.DosageFormList[x].IsSelected) flag = true;
		}

		if(!flag){
			this.selectedDosageForm = 'All';
			this.DosageFormList[this.DosageFormList.length - 1].IsSelected = true;
		}	

		this.FILTER_REPORT();
	}


	FILTER_REPORT(){

		if(this.selectedDosageForm == 'All'){
			this.productList = JSON.parse(JSON.stringify(this.tempProductList));
			for(var y=0; y<this.tempProductList.length; y++){
				this.productList[y].IsSelected = true;				
			} 		
		}
		else{

			for(var y=0; y<this.tempProductList.length; y++){
				this.productList[y].IsSelected = false;				
			}

			for(var x=0; x<this.DosageFormList.length; x++)
			{
				if(this.DosageFormList[x].IsSelected){
					for(var y=0; y<this.tempProductList.length; y++)
					{
						if(this.tempProductList[y].DosageForm == this.DosageFormList[x].DosageFormName){
							this.productList[y].IsSelected = true;
						}
					}
				}
			}
		}

		var serial = 0;
		for(var y=0; y<this.tempProductList.length; y++){
			if(this.productList[y].IsSelected) 	this.productList[y].SL = ++serial;			
		}

		// product list details count
		this.ProductDetailsCount();

	}


	getProductDetails(product, index){
		
		this.selectedProductID = product.ProductID;
		this.selectedProductIndex = Library.valueInt(index);
		for(let x=0; x<this.productList.length; x++)	{
			if(x == index) continue;
			else this.productList[x].IsOpen = false;
		}
		this.productList[index].IsOpen = !this.productList[index].IsOpen;
		

		if(this.productList[index].IsOpen){			
			this.productDetails = JSON.parse(JSON.stringify(this.tempProductDetails));
			this.productDetails = this.productDetails.filter(r => r.ProductID == this.selectedProductID);
		}

		this.processList = JSON.parse(JSON.stringify(this.productDetails[0]['BatchDetails']));

		// console.log(this.productDetails);
		// console.log(this.processList);
		
	}


	




	sortArray(filedName:string){
		this.productList = Library.sortArray(this.productList, filedName);	
	}

	


	getPurchaseOrderQCReport(){
		
		this.purchaseorderQCreport = [];
		this.TotalPO = 0;
		this.TotalPOClosable = 0;

		this.scmService.getPurchaseOrderQCReport()
		.subscribe(
			data => this.setPurchaseOrderQCReport(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}


	setPurchaseOrderQCReport(data){
		this.purchaseorderQCreport = data;

		this.TotalPO = Common.calculateTotal(this.purchaseorderQCreport, 'TotalPO');
		this.TotalPOClosable = Common.calculateTotal(this.purchaseorderQCreport, 'TotalPOClosable');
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
// END of MAIN CLASS
import { Component,OnInit, Input, SimpleChange } from '@angular/core';
import { Library } from "../../../../library/library";
import { Common } from "../../../../library/common";
import { AlertMessage } from "../../../../library/AlertMessage";

import { ProductionPlanningService } from "../../../../services/productionPlanning.service";



@Component({
	selector: 'MaterialProduct',
	templateUrl: 'materialProduct.html'
})
export class MaterialProduct implements OnInit {


	@Input() MaterialCode: string;
	@Input() MaterialName: string;
	@Input() MaterialFreeStock: number;
	@Input() RequisitionQuantity: number;
	@Input() QuarantineQuantity: number;
	@Input() RootProducts: any[];
	@Input() NoRequiredBatch: number;

	products: any[];
	totalAmount: number = 0;
	allProductRequiredBatchQuantity: number = 0;
	allProductBookingQuantity: number = 0;
	ActualFreeStock: number = 0;
	AvailableQuantity: number = 0;

	filteredProducts: any[];
	materialPurchaseHistory: any[];

	twoMonthAgoMonthName: string = "";
	lastMonthName: string = "";
	nextMonthName: string = "";
	nextNextMonthName: string = "";
	currentMonthName: string = "";

	Month1Name: string = "";
	Month2Name: string = "";
	Month3Name: string = "";
	Month4Name: string = "";
	Month5Name: string = "";
	Month6Name: string = "";


	constructor(private planningService: ProductionPlanningService) { }

	ngOnInit() {


		this.twoMonthAgoMonthName = Library.getFullMonthName(Library.currentMonthNumber() - 2).substr(0,3);
		this.lastMonthName = Library.getFullMonthName(Library.currentMonthNumber() - 1).substr(0,3);
		this.currentMonthName = Library.getFullMonthName(Library.currentMonthNumber()).substr(0,3);

		this.nextMonthName = Library.getFullMonthName(Library.currentMonthNumber() + 1).substr(0,3);
		this.nextNextMonthName = Library.getFullMonthName(Library.currentMonthNumber() + 2).substr(0,3);

		this.Month1Name = Library.getFullMonthName(Library.currentMonthNumber()).substr(0,3);
		this.Month2Name = Library.getFullMonthName(Library.currentMonthNumber() + 1).substr(0,3);		
		this.Month3Name = Library.getFullMonthName(Library.currentMonthNumber() + 2).substr(0,3);
		this.Month4Name = Library.getFullMonthName(Library.currentMonthNumber() + 3).substr(0,3);
		this.Month5Name = Library.getFullMonthName(Library.currentMonthNumber() + 4).substr(0,3);
		this.Month6Name = Library.getFullMonthName(Library.currentMonthNumber() + 5).substr(0,3);

				
		this.filteredProducts  =  this.RootProducts;
		
		this.getProductMaterial();
		this.getMaterialPurchaseHistory();
	}


	ngOnChanges(changes: {[NoRequiredBatch: number ]: SimpleChange}) {
		if(this.products!=null) this.updateFilteredProducts();
	}


	getProductMaterial(){

		this.planningService.getMaterialProductList(this.MaterialCode)
		.subscribe(
			data => this.setProductMaterialReport(data),
			error => AlertMessage.setErrorMessage(error)
		);		
	}

	getMaterialPurchaseHistory(){

		this.planningService.getMaterialPurchaseHistory(this.MaterialCode)
		.subscribe(
			data => this.materialPurchaseHistory = (data),
			error => AlertMessage.setErrorMessage(error)
		);		
	}

	setProductMaterialReport(data){

		this.products = data;
		this.updateFilteredProducts();
	}


	updateFilteredProducts(){
		this.filteredProducts  = [];

		this.allProductRequiredBatchQuantity = this.ActualFreeStock = this.allProductBookingQuantity = this.AvailableQuantity = 0 ;


		for(var x=0;x<this.products.length;x++) 
		{
			this.allProductBookingQuantity += Library.valueDouble(this.products[x]['BookingQuantity']);
			

			var p =  this.RootProducts.filter(p=> p.ProductID == this.products[x]['ID']);
			
			if (p!=null && p!=undefined && p.length>0)
			{ 
				this.allProductRequiredBatchQuantity += Library.valueDouble(p[0]['NoOfBatchRequired']) * Library.valueDouble(this.products[x]['StandardQuantity']);
				this.filteredProducts.push(p[0]);
			}
		}

		this.ActualFreeStock = ( this.MaterialFreeStock + this.QuarantineQuantity ) - this.allProductBookingQuantity;
		this.AvailableQuantity = ( this.ActualFreeStock ) - this.allProductRequiredBatchQuantity;
	}


	getBatchRequiredQuantity(productID: string, StandardQuantity: number){
		var p =  this.RootProducts.filter(p=> p.ProductID == productID);
		if (p!=null && p!=undefined && p.length>0) return Library.valueDouble(p[0]['NoOfBatchRequired']) * Library.valueDouble(StandardQuantity);
		else return  0;
	}
	



	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}


	getMaterialSpecs(material: any){
		var materialSpec = "";
		if(Library.isNullOrEmpty(material.MaterialCode)) return '';
		materialSpec += material.MaterialCode + " ";
		if(!Library.isNullOrEmpty(material.VersionNo)) materialSpec += "| Ver. " + material.VersionNo + " ";
		if(!Library.isNullOrEmpty(material.MaterialGrade)) materialSpec += "| Gr. " + material.MaterialGrade + " ";
		if(!Library.isNullOrEmpty(material.ModeOfShipment)) materialSpec += "| MoS. " + material.ModeOfShipment + " ";
		if(!Library.isNullOrEmpty(material.Source)) materialSpec += "| Src. " + material.Source + " ";
		if(!Library.isNullOrEmpty(material.DeliveryMode)) materialSpec += "| Del Mode. " + material.DeliveryMode + " ";
		if(!Library.isNullOrEmpty(material.UOM)) materialSpec += "| UOM. " + material.UOM + " ";
		return materialSpec;
	}
	
}
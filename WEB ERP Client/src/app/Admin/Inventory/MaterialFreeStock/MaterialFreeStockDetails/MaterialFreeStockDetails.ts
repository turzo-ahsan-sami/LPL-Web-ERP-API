import { Component, OnInit, Input} from '@angular/core';

import { Library } from "../../../../library/library";
import { Common } from "../../../../library/common";
import { AlertMessage } from "../../../../library/AlertMessage";

//Service
import { InventoryService } from "../../../../services/inventory.service";



@Component({
	selector: 'MaterialFreeStockDetails',
	templateUrl: 'MaterialFreeStockDetails.html'
})


export class MaterialFreeStockDetails implements OnInit {

	
	user: any;

	@Input() material: any;

	products: any[];
	totalStandardQuantity: number = 0;
	totalBookingQuantity: number = 0;

	constructor(private planningService: InventoryService) { }

	ngOnInit() {

		AlertMessage.clear();

		this.getProductMaterial(this.material);			
	}


	getProductMaterial(material){

		this.planningService.getMaterialProductList(material.MaterialCode)
		.subscribe(
			data => this.setProductMaterialReport(data),
			error => AlertMessage.setErrorMessage(error)
		);		
	}

	setProductMaterialReport(data){
		this.products = data;

		this.totalStandardQuantity = 0;
		this.totalBookingQuantity = 0;

		for(var x=0; x<this.products.length; x++) {
			this.totalStandardQuantity += this.products[x].StandardQuantity;
			this.totalBookingQuantity += this.products[x].BookingQuantity;
		}
	}



	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}


}
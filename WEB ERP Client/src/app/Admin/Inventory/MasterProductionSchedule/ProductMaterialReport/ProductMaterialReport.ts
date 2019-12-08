import { Component, OnInit, Input} from '@angular/core';

import { Library } from "../../../../library/library";
import { Common } from "../../../../library/common";
import { AlertMessage } from "../../../../library/AlertMessage";


//Service
import { ProductionPlanningService } from "../../../../services/productionPlanning.service";


@Component({
	selector: 'ProductMaterialReport',
	templateUrl: 'ProductMaterialReport.html'
})


export class ProductMaterialReport implements OnInit {


	@Input() DetailsID: string;
	@Input() ProductID: string;
	@Input() ProductName: string;
	@Input() NoRequiredBatch: number;
	@Input() products: any[];

	materialName: string = "";
	TotalRequiredQuantity: number = 0;

	materials: any[];

	subReportName: string = "";
	ProfileMaterial: any = null;

	constructor(private planningService: ProductionPlanningService) { }

	ngOnInit() {

		AlertMessage.clear();

		this.getProductMaterial();
	}


	getProductMaterial() {

		AlertMessage.clear();

		this.planningService.getProductMaterialReport(this.ProductID, this.DetailsID)
		.subscribe(
			data => this.setProductMaterialReport(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setProductMaterialReport(data) {

		this.materials = data;
	}

	getTotalRequiredQuantity(FreeStockQuantity: number, QuarantineQuantity: number, BookingQuantity: number, TotalBatchQuantity: number) {
		return this.TotalRequiredQuantity = ((Library.valueDouble(FreeStockQuantity) + Library.valueDouble(QuarantineQuantity)) - Library.valueDouble(BookingQuantity)) - Library.valueDouble(TotalBatchQuantity);
	}

	showMaterialProduct(index) {
		this.materials[index].IsOpen = !this.materials[index].IsOpen;
	}



	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}


	


}
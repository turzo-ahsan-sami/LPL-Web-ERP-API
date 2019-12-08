import { Component, OnInit, Input} from '@angular/core';
import { Config } from "../../../../config";
import { Library } from "../../../../library/library";
import { Common } from "../../../../library/common";
import { AlertMessage } from "../../../../library/AlertMessage";


//Service
import { ProductionPlanningService } from "../../../../services/productionPlanning.service";


@Component({
	selector: 'ProductMaterial',
	templateUrl: 'productMaterial.html'
})
export class ProductMaterial implements OnInit {


	@Input() ProductID: string;
	@Input() ProductName: string;
	@Input() NoRequiredBatch: number;
	@Input() products: any[];

	materialName: string = "";

	materials: any[];
	totalAmount: number = 0;


	subReportName: string = "";
	ProfileMaterial: any = null;

	totalRequisitionQuantity: number = 0;
	totalBookingQuantity: number = 0;
	totalQuarantineQuantity: number = 0;
	totalAvailableQty: number = 0;

	TotalRequiredQuantity: number = 0;

	IntermediateMaterialDetails: any[] = [];
	SelectedMaterial: any;

	constructor(private planningService: ProductionPlanningService) { }

	ngOnInit() {

		AlertMessage.clear();
		this.materials = [];
		this.IntermediateMaterialDetails = [];
		this.getProductMaterial();
	}


	getProductMaterial() {

		this.planningService.getProductMaterial(this.ProductID)
		.subscribe(
			data => this.setProductMaterialReport(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setProductMaterialReport(data) {

		for (var x = 0; x < data.length; x++) {
			data[x]['TotalRequiredQuantity'] = this.getTotalRequiredQuantity( 
														Library.valueDouble(data[x]['FreeStockQuantity']), 
														Library.valueDouble(data[x]['QuarantineQuantity']), Library.valueDouble(data[x]['BookingQuantity']), 
														(Library.valueDouble(data[x]['Quantity']) * Library.valueDouble(this.NoRequiredBatch))
												);
		}

		this.materials = data;

		setTimeout("setPopOver()", 100);
	}


	showMaterialProduct(index:number) {
		this.materials[index].IsOpen = !this.materials[index].IsOpen;
	}


	getTotalRequiredQuantity(FreeStockQuantity: number, QuarantineQuantity: number, BookingQuantity: number, TotalBatchQuantity: number) {
		return this.TotalRequiredQuantity = ((Library.valueDouble(FreeStockQuantity) + Library.valueDouble(QuarantineQuantity)) - Library.valueDouble(BookingQuantity)) - Library.valueDouble(TotalBatchQuantity);
	}

	getTotalRequiredQuantityInfo(FreeStockQuantity: number, QuarantineQuantity: number, BookingQuantity: number, TotalBatchQuantity: number) {
		var stock = (Library.valueDouble(FreeStockQuantity) + Library.valueDouble(QuarantineQuantity));
		var avStock = (stock - Library.valueDouble(BookingQuantity));
		var finalVal = avStock - Library.valueDouble(TotalBatchQuantity);
		return "Free Stock Quantity (" + Library.valueDouble(FreeStockQuantity) + ") + Quarantine Quantity (" + Library.valueDouble(QuarantineQuantity) + ") = " + Library.valueDouble(stock) + " - Booking Quantity(" + Library.valueDouble(BookingQuantity) + ") = " + Library.valueDouble(avStock) + " - Batch Quantity(" + Library.valueDouble(TotalBatchQuantity) + ") = " + Library.valueDouble(finalVal);
	}




	getIntermediateMaterialDetails(item: any){

		this.SelectedMaterial = item;

		this.planningService.getIntermediateMaterialDetails(this.SelectedMaterial.MaterialCode)
		.subscribe(
			data => this.IntermediateMaterialDetails = Config.log(data),
			error => AlertMessage.setErrorMessage(error)
		)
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





	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}



}
import { Component, OnInit } from '@angular/core';


import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";


//Service
import { UserService } from '../../../services/user.service';
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
import { InventoryService } from "../../../services/inventory.service";
import { SharedComponentServiceService } from "../../../services/sharedComponentService.service";

//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $: any;
declare var moment: any;


@Component({
	selector: 'FreeStockDetails',
	templateUrl: 'componentFreeStockDetails.html'
})
export class ComponentFreeStockDetails implements OnInit {

	message: string = "";
	errors: string = "";
	user: any;

	MaterialName: string = '';
	MaterialCode: string = '';
	FreeStock: number = 0;
	QuarantineQuantity: number = 0;
	RequisitionQuantity: number = 0;
	BookingQuantity: number = 0;
	ActualFreeStock: number = 0;

	Product: any;

	freeStockDetails: any[] = [];
	materialDetails: any[] = [];
	productDetails: any[] = [];
	quarantineQuantity: any[] = [];
	requisitionQuantity: any[] = [];
	purchaseHistory: any[] = [];

	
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

	constructor(private authGuard: AuthGuard, private userService: UserService, private sharedService: SharedComponentServiceService) { }

	ngOnInit() {

		
		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.freeStockDetails = [];
		this.materialDetails = [];
		this.productDetails = [];
		this.quarantineQuantity = [];
		this.requisitionQuantity = [];

		this.MaterialName = '';
		this.MaterialCode = '';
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


		this.getFreeStockDetails();

				
		setTimeout("initJS()",100);
		
	}




	getFreeStockDetails(){

		this.freeStockDetails = [];
		this.materialDetails = [];
		this.productDetails = [];
		this.quarantineQuantity = [];
		this.requisitionQuantity = [];
		
		this.MaterialName = this.Product.MaterialName;
		this.MaterialCode = this.Product.MaterialCode;
	
		this.sharedService.getFreeStockDetails(this.MaterialCode)
		.subscribe(
			data => this.setFreeStockDetails(data),
			error => AlertMessage.Error = error
		);

	}


	setFreeStockDetails(data){
		
		this.freeStockDetails = data['freeStock'];
		this.materialDetails = data['material'];
		this.productDetails = data['productDetails'];
		this.quarantineQuantity = data['quarantineQuantity'];
		this.requisitionQuantity = data['requisition'];
		this.purchaseHistory = data['purchaseHistory'];

		this.UOM = this.materialDetails['UOM'];

		this.calculateTotal();
		
		setTimeout("initJS()",100);
	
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

		if(this.quarantineQuantity.length > 0) this.QuarantineQuantity = this.quarantineQuantity[0]['QuarantineQty'];
				
		for(var x=0; x<this.freeStockDetails.length; x++)
		{
			this.totalAvailableQty += this.freeStockDetails[x]['AvailableQty'];
		}
		

		for(var x=0; x<this.productDetails.length; x++)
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

	}

}
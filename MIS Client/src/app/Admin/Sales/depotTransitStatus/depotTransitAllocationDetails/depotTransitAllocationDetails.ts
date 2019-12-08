import { Component,OnInit, Input } from '@angular/core';

import { Config } from "../../../../config";
import { Library } from "../../../../library/library";
import { AlertMessage } from "../../../../library/AlertMessage";



//Service
import { UserService } from '../../../../services/user.service';
import { SalesReportService } from '../../../../services/salesReport.service';


//Guard
import { AuthGuard } from '../../../../authGuard.guard';



@Component({
	selector: 'DepotTransitAllocationDetails',
	templateUrl: 'depotTransitAllocationDetails.html'
})
export class DepotTransitAllocationDetails implements OnInit {
	@Input() AllocationID: string;

	allocationDetails: any[];
	totalAmount: number = 0;

	constructor(private userService: UserService, private salesService: SalesReportService,  private authGuard: AuthGuard) { }

	ngOnInit() {
		this.loadDepotTransitAllocationDetails();
		
	}


	loadDepotTransitAllocationDetails(){
		this.allocationDetails =null;

		this.salesService.getDepotTransitAllocationDetails(this.AllocationID)
			.subscribe(
				data =>  this.setReport(data),
				error => AlertMessage.Error = error
			);

	}

	setReport(data){		
		// console.log(data);
		for(var x=0;x<data.length;x++) this.totalAmount += Library.valueDouble(data[x].InvoiceAmount);
		this.allocationDetails = Config.log(data);
		// setTimeout("calculateData()",200);
		setTimeout("initJS()",100);
	}

}
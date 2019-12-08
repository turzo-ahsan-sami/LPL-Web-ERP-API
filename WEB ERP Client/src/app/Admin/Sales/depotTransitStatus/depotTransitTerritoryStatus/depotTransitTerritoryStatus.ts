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
	selector: 'DepotTransitTerritoryStatus',
	templateUrl: 'depotTransitTerritoryStatus.html'
})
export class DepotTransitTerritoryStatus implements OnInit {

	@Input() DepotID: string;
	@Input() DeliveryAssistantID: string;
	@Input() EmployeeName: string;

	territoryTransits: any[];
	totalAmount: number = 0;

	constructor(private userService: UserService, private salesService: SalesReportService,  private authGuard: AuthGuard) { }

	ngOnInit() {
		this.loadDepotTransitTerritoryStatus();
		
	}

	loadDepotTransitTerritoryStatus(){
		this.territoryTransits =null;

		this.salesService.getDeportTransitTerritoryStatus(this.DepotID, this.DeliveryAssistantID)
			.subscribe(
				data =>  this.setReport(data),
				error => AlertMessage.Error = error
			);

	}

	setReport(data){		
		// console.log(data);
		for(var x=0;x<data.length;x++) this.totalAmount += Library.valueDouble(data[x].NoOfInvoice);
		this.territoryTransits = data;
		// setTimeout("calculateData()",200);
		setTimeout("initJS()",100);
	}


	showAllocationReport(index: number){
		this.territoryTransits[index].IsOpen = !this.territoryTransits[index].IsOpen;
	}

}
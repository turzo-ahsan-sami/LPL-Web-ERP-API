import { Component, OnInit } from "@angular/core";



import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { AuthorizedUser } from "../../../library/AuthorizedUser";
import { Common } from "../../../library/common";

//Service
import { UserService } from "../../../services/user.service";
import { SalesAnalysisService } from "../../../services/salesAnalysis.service";

//Guard
import { AuthGuard } from "../../../authGuard.guard";

import { SlicePipe } from '@angular/common';

declare var moment: any;

@Component({
	templateUrl: 'dailyDepotSalesClosing.html'
})
export class DailyDepotSalesClosing implements OnInit {


	 
	 
	user: any;

	depots: any[];
	products: any[];
	rptSalesClosing: any[] = [];

	totalReceiveQty: number = 0;
	totalSoldQty: number = 0;
	totalTransitQty: number = 0;
	totalTotalClosing: number = 0;

	isHO: boolean = false;
	isDIC: boolean = false;
	isRSM: boolean = false;
	isASM: boolean = false;

	temp = 0;

	selectedLocation: string = "All";

	dayCloseDate: string = "";

	isDetailedView: boolean = true;

	constructor(private userService: UserService, private salesService: SalesAnalysisService, private authGuard: AuthGuard) { }

	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.isHO = Common.isHeadOffice(this.user['locationcode']);
		this.isDIC = Common.isDIC(this.user['usercode']);
		this.isRSM = Common.isRSM(this.user['locationlevel']);
		this.isASM = Common.isAreaManager(this.user['locationlevel']);

		this.isDetailedView = !AuthorizedUser.isDistributionDepartment(this.user);

		this.dayCloseDate = moment().subtract(1, 'day').format(Common.SQLDateFormat);
		
		this.getDailySalesClosing();		
	}






	getDailySalesClosing() {
		this.depots = [];
		this.products = [];
		this.rptSalesClosing = [];

		this.salesService.getDailyDepotSalesClosing().subscribe(
			data => this.setDailySalesClosing(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setDailySalesClosing(data) {
		
		// load data
		this.depots = JSON.parse(JSON.stringify(data['depots']));
		this.products = JSON.parse(JSON.stringify(data['products']));
		this.rptSalesClosing = JSON.parse(JSON.stringify(data['report']));

		//console.log(this.depots);
				
		for (var x = 0; x < this.rptSalesClosing.length; x++) 
		{
			for (var y = 0; y < this.rptSalesClosing[x]['DepotDetails'].length; y++) 
			{
				this.rptSalesClosing[x]['DepotDetails'][y]['IsSelected'] = false;
			}
		}

		if (this.isHO) {
			for (var x = 0; x < this.rptSalesClosing.length; x++) {
				for (var y = 0; y < this.rptSalesClosing[x]['DepotDetails'].length; y++) {
					this.rptSalesClosing[x]['DepotDetails'][y]['IsSelected'] = true;
				}
			}
		}
		else if (this.isDIC) {
			for (var x = 0; x < this.rptSalesClosing.length; x++) {
				for (var y = 0; y < this.rptSalesClosing[x]['DepotDetails'].length; y++) {
					if (this.rptSalesClosing[x]['DepotDetails'][y]['DepotID'] == this.user.locationcode) this.rptSalesClosing[x]['DepotDetails'][y]['IsSelected'] = true;
				}
			}
		}
		else if (this.isRSM || this.isASM) {
			for (var x = 0; x < this.rptSalesClosing.length; x++) {
				for (var y = 0; y < this.rptSalesClosing[x]['DepotDetails'].length; y++) {
					if (this.rptSalesClosing[x]['DepotDetails'][y]['DepotID'] == this.user.depotcode) this.rptSalesClosing[x]['DepotDetails'][y]['IsSelected'] = true;
				}
			}
		}

		this.calculateTotal();

		// get depot names
		this.depots = [];
		this.depots.push({
			'DepotID': 999, // arbitrary large number
			'DepoName': 'All',
			'IsSelected': true,
			'ClosingDate': ""
		});
		for (var x = 0; x < this.rptSalesClosing[0]['DepotDetails'].length; x++) {
			this.depots.push({
				'DepotID': this.rptSalesClosing[0]['DepotDetails'][x]['DepotID'],
				'DepoName': this.rptSalesClosing[0]['DepotDetails'][x]['DepoName'],
				'IsSelected': this.rptSalesClosing[0]['DepotDetails'][x]['IsSelected'],
				'ClosingDate': ""
			});
		}

		for(let x = 1; x < this.depots.length; x++){	
			this.depots[x]['ClosingDate'] = moment(data['depots'][x-1]['ClosingDate']).format(Common.SQLDateFormat);		
		}
	}


	selectLocation(indx: any){
		
		
		if(indx == 0){
			for (let item of this.depots) {
				item['IsSelected'] = true;
			}
		}
		else{
			for (let item of this.depots) {
				item['IsSelected'] = false;
			}
			this.depots[indx]['IsSelected'] = true;
		}

		for (var y = 0; y < this.rptSalesClosing.length; y++) 
		{
			for (var z = 0; z < this.rptSalesClosing[y]['DepotDetails'].length; z++) 
			{				
				this.rptSalesClosing[y]['DepotDetails'][z]['IsSelected'] = false;				
			}
		}

		for (var x = 0; x < this.depots.length; x++) 
		{
			if(this.depots[x]['IsSelected'])
			{	
				for (var y = 0; y < this.rptSalesClosing.length; y++) 
				{
					for (var z = 0; z < this.rptSalesClosing[y]['DepotDetails'].length; z++) 
					{
						if(this.rptSalesClosing[y]['DepotDetails'][z]['DepotID'] == this.depots[x]['DepotID'])
						{
							this.rptSalesClosing[y]['DepotDetails'][z]['IsSelected'] = true;
						}
					}
				}
			}			
		}

		

				
		//this.calculateTotal();
	}



	// selectDepot(indx:number, depot:any) {
		
	// 	this.temp = indx;

	// 	this.selectedLocation = depot.DepoName;

	// 	if(depot.DepoName == 'All'){
	// 		for (var x = 0; x < this.depots.length; x++) {
	// 			this.depots[x]['IsSelected'] = true;
	// 		}
	// 	}
	// 	else{

	// 		for (var x = 0; x < this.depots.length; x++) {
	// 			this.depots[x]['IsSelected'] = false;
	// 		}
	// 		this.depots[indx]['IsSelected'] = true;

	// 		var flag = 1;
	// 		for (var x = 0; x < this.depots.length; x++) {
	// 			if (this.depots[x]['IsSelected'] == false) {
	// 				flag = 0;
	// 				break;
	// 			}
	// 		}
	// 		if (flag == 1) {
	// 			for (var x = 0; x < this.depots.length; x++) {
	// 				this.depots[x]['IsSelected'] = false;
	// 			}
	// 		}
			
	// 		this.depots[indx]['IsSelected'] = !this.depots[indx]['IsSelected'];
	// 	}


		

	// 	for (var y = 0; y < this.rptSalesClosing.length; y++) 
	// 	{
	// 		for (var z = 0; z < this.rptSalesClosing[y]['DepotDetails'].length; z++) 
	// 		{				
	// 			this.rptSalesClosing[y]['DepotDetails'][z]['IsSelected'] = false;				
	// 		}
	// 	}

	// 	for (var x = 0; x < this.depots.length; x++) 
	// 	{
	// 		if(this.depots[x]['IsSelected'])
	// 		{	
	// 			for (var y = 0; y < this.rptSalesClosing.length; y++) 
	// 			{
	// 				for (var z = 0; z < this.rptSalesClosing[y]['DepotDetails'].length; z++) 
	// 				{
	// 					if(this.rptSalesClosing[y]['DepotDetails'][z]['DepotID'] == this.depots[x]['DepotID'])
	// 					{
	// 						this.rptSalesClosing[y]['DepotDetails'][z]['IsSelected'] = true;
	// 					}
	// 				}
	// 			}
	// 		}			
	// 	}

		

				
	// 	this.calculateTotal();

	// }


	calculateTotal(){
		for (var x = 0; x < this.rptSalesClosing.length; x++) 
		{
			this.rptSalesClosing[x]['totalReceiveQty']  = 0;	
			this.rptSalesClosing[x]['totalSoldQty']  = 0;	
			this.rptSalesClosing[x]['totalTransitQty'] = 0;	
			this.rptSalesClosing[x]['totalTotalClosing']  = 0;
			for (var y = 0; y < this.rptSalesClosing[x]['DepotDetails'].length; y++) 
			{
				if(this.rptSalesClosing[x]['DepotDetails'][y]['IsSelected']){
					this.rptSalesClosing[x]['totalReceiveQty'] 		+= Library.valueInt( this.rptSalesClosing[x]['DepotDetails'][y]['ReceiveQty'] );
					this.rptSalesClosing[x]['totalSoldQty'] 		+= Library.valueInt( this.rptSalesClosing[x]['DepotDetails'][y]['SoldQty'] );
					this.rptSalesClosing[x]['totalTransitQty']		+= Library.valueInt( this.rptSalesClosing[x]['DepotDetails'][y]['TransitQty'] );
					this.rptSalesClosing[x]['totalTotalClosing'] 	+= Library.valueInt( this.rptSalesClosing[x]['DepotDetails'][y]['TotalClosing'] );
				}
			}
		}
	}


}
// end of main class
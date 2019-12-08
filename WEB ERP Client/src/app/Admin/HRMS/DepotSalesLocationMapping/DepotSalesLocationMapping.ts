import { Component, OnInit } from '@angular/core';


import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";


//Service
import { UserService } from '../../../services/user.service';
import { SalesService } from '../../../services/Sales.service';
import { MISService } from '../../../services/mis.service';

//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $ :any;


@Component({
	templateUrl: 'DepotSalesLocationMapping.html'
})
export class DepotSalesLocationMapping implements OnInit {


	message: string = "";
	errors: string = "";
	user: any;

	DepotList: any[] = [];
	DepotLocationID: string = "";
	
	regionsList: any[] = [];
	
	selectedRegion: number[] = [0];

	selectedDepot: any;
	selectedRegions: string =  "";

	isRegionList: boolean = false;

	constructor(private authGuard: AuthGuard, private userService: UserService,private misService: MISService){ }

	ngOnInit() {
		this.message = "";
		this.errors = "";
		this.user = this.userService.getLoggedUser();

		this.authGuard.hasUserThisMenuPrivilege(this.user);

		$('#datePicker').val(Library.getMonthFirstDate());
		$('#datePicker2').val(Library.getTodayDate());

		this.getDepotLocationMapping();

		setTimeout("initJS()", 100);
	}

	//////////////////////////////////////////////////////


	getDepotLocationMapping() {

		this.message = "";
		this.errors = "";

		this.misService.getDepotLocationMapping()
		.subscribe(
			data =>  this.setDepotList( Config.log(data)),
			error => AlertMessage.Error = error
		);		
	}
	
	setDepotList(data) {
	
		var LocationCode = "";
		var LocationName = "";
		
		for(var x=0; x<data.length; x++){
			
			if( (data[x]['LocationCode'] != LocationCode) && (data[x]['LocationName'] != LocationName) )
			{
				LocationName = data[x]['LocationName'];					
			}		
			else 
			{
				data[x]['LocationName'] = '';				
			}
		}
		
		for(var x=0; x<data.length; x++)
		{			
			this.selectedRegion[x] = 0;
		}


		for(var x=0; x<data.length; x++)
		{
			if(data[x].RegionID != null)
				this.selectedRegion.push(data[x].RegionID);				
				
		}

		this.DepotList = data;

	}

		
	
	loadRegionList(depot) {
		this.isRegionList = true;
		this.selectedDepot = depot;
		this.DepotLocationID = depot.DepotLocationID;
		this.misService.getRegionList()
		.subscribe(
			data =>  this.setRegionList(data),
			error => AlertMessage.Error = error
		);
	}
	
	setRegionList(data) {
		
		
			this.regionsList = data;
			this.selectedRegions = "";
			for(var x=0;x<this.DepotList.length;x++){
				if(this.DepotList[x]['LocationCode'] == this.selectedDepot['LocationCode']){
					this.selectedRegions += this.DepotList[x]['RegionCode'] + ",";
				}
			}
			for(var x=0;x<this.regionsList.length;x++){
				if( this.selectedRegions.indexOf(this.regionsList[x]['LocationCode']) > -1 ){
					this.regionsList[x]['IsSelected'] = true;
				}
			}
		

	}

	setRegion(index) {

		if(this.regionsList[index]['IsSelected']){
			this.regionsList[index]['IsSelected'] = false;
		}
		else this.regionsList[index]['IsSelected'] = true;
		
	}
	
	saveRegions() {

		var log: {RegionID: number}[] = [];

		for(var x=0;x<this.regionsList.length;x++){
			if(this.regionsList[x].IsSelected == true)
			{
				var item = {
					RegionID: this.regionsList[x].LocationID,
				};
				log.push(item);				
			}			
		}
		var data = Library.encode(log);
		
		this.misService.saveRegionMapping(this.user.userid, this.DepotLocationID, data).subscribe(
			response => this.regionSaveSuccess(),
			error => this.errors = error
		);

	}

	regionSaveSuccess(){

		$('#btnCloseModal').click();
		this.message="Successfully saved";
		this.getDepotLocationMapping();

	}
	
	deleteRegion(depotlocationid, regionid) {
			
		for(var x=0; x<this.selectedRegion.length; x++) {
			if(this.selectedRegion[x] == regionid)
				this.selectedRegion[x] = 0;
		}

		this.misService.deleteRegion(depotlocationid, regionid)
		.subscribe(
			response => { this.getDepotLocationMapping(), this.message = "Successfully Deleted" },
			error => this.errors = error
		);

	}

} // End of Main Class
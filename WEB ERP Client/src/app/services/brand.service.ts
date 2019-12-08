import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';

@Injectable()
export class BrandService{

	
	constructor(private masterService: MasterService) { }


	getBrandList(){
		return this.masterService.get("inventory/brand/list/");		
	}

	getBrandCurrentMonthSalesList(){
		
		return this.masterService.get("brand/with/current/month/sales/list");
	}
	

	getBrandMonthWiseSales(brandid: string, locationlevel: string, parentlocationcode: string, reportmonths: string){

		if(parentlocationcode=="") parentlocationcode = "0";

		return this.masterService.get("sales/brand/comparision/monthly/" + brandid + "/" + locationlevel + "/" + parentlocationcode + "/" + reportmonths);
	}


	getAllBrandMonthWiseSales(locationlevel: string, selectedLocationCode: string, reportmonths: string){
		
		if(selectedLocationCode=="") selectedLocationCode = "0";

		return this.masterService.get("sales/all/brand/comparision/monthly/" + locationlevel + "/" + selectedLocationCode + "/" + reportmonths);
	}


}
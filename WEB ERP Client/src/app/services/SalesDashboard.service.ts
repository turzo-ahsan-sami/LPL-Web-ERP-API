import { Injectable } from '@angular/core';
import { MasterService } from './masterService';
import 'rxjs/add/operator/map';


@Injectable()
export class SalesDashboardService{

	constructor(private masterService: MasterService) { }

	loadTopSellingProducts(OrderByQuantity: number){return this.masterService.get("product/top/selling/" + OrderByQuantity);}

	loadTopSellingBrand(TopNumber: number){return this.masterService.get("brand/top/selling/" + TopNumber);}

	loadBrandZoneSales(brandID: number) {return this.masterService.get("sales/brand/wise/zonal/sales/upto/" + brandID);}
	loadBrandRegionSales(brandID: number) {return this.masterService.get("sales/brand/wise/region/sales/upto/" + brandID);}
	loadBrandAreaSales(brandID: number) {return this.masterService.get("sales/brand/wise/area/sales/upto/" + brandID);}
	
}
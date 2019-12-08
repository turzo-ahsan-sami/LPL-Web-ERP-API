import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';


@Injectable()
export class ProductService{


	constructor(private masterService: MasterService) { }


	getProductMapping(){ return this.masterService.get("product/mapping/list/"); }
	

	getProductMaterialInformation(){ return this.masterService.get("inventory/product/list"); }
	   
	  
	getMaterialList(productID){ return this.masterService.get("product/material/list/" + productID); }


	getBrandList(){ return this.masterService.get("inventory/brand/list/"); }


	getProductList(){ return this.masterService.get("inventory/product/list/"); }


	getProductPriorityList() { return this.masterService.get("/product/priority/list"); }


	getProductAnalysis(ProductID: number ){	return this.masterService.get("sales/product/analysis/" + ProductID); }


}
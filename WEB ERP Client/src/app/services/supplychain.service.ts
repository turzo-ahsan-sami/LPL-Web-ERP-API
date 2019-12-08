import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';


@Injectable()
export class SupplyChainService{


	constructor(private masterService: MasterService) { }


	getPurchaseOrderQCReport(){ return this.masterService.get("inventory/purchase/orders/qc/report"); }




}
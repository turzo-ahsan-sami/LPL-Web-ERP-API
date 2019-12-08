import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';

@Injectable()
export class ChallanService{

	
	constructor(private masterService: MasterService) { }


	getPendingChallan(LocationCode: string) {
	
		return this.masterService.get("/inventory/challan/pending/" + LocationCode);
	}
	
	getRequestedChallan(LocationCode: string) {
		
		return this.masterService.get("/inventory/challan/approval/request/list/" + LocationCode);
	}

	getChallanApproved(LocationCode: string) {
		
		return this.masterService.get("/inventory/challan/approved/" + LocationCode);
	}


	getChallanDetails(challanid: string) {
		
		return this.masterService.get("/inventory/challan/details/" + challanid);
	}


	getAllChallans(LocationCode: string) {
		
		return this.masterService.get("inventory/challan/pending/all/" + LocationCode);
	}


	requestChallans(ChallanID: string, Reason: string, EmployeeID: string) {

		return this.masterService.post("/inventory/challan/approval/request", {
			ChallanID: ChallanID,
			Reason: Reason,
			EmployeeID: EmployeeID
		});
	}


	approveChallans(issueid: string, remarks: string, userid: string, LocationID : string) {

		return this.masterService.post("/inventory/challan/approve", {
			issueid: issueid,
			remarks: remarks,
			userid: userid,
			LocationID: LocationID
		});
	}


	


}
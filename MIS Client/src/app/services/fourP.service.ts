import { Injectable } from '@angular/core';
import { MasterService } from './masterService';

@Injectable()
export class FourPService {

	constructor(private masterService: MasterService) { }

	getFourPCycleDates(){ return this.masterService.get("sales/fourp/cycle/dates") }

	getFourPCycles(yearno:string, monthno:string){ return this.masterService.get("sales/fourp/cycle/" + yearno + "/" + monthno) }


	// generic Wise Share
	getFourPGenericWiseShare(yearno: string, monthno: string, cycleid: string){return this.masterService.get("sales/fourp/generic/share/" + yearno + "/" + monthno + "/" + cycleid) }
	
	getFourPCompanyWiseShare(yearno: string, monthno: string, cycleid: string, genericid: string){return this.masterService.get("sales/fourp/company/share/" + yearno + "/" + monthno + "/" + cycleid + "/" + genericid) }
	
	getFourPSKUWiseShare(yearno: string, monthno: string, cycleid: string, genericid: string){return this.masterService.get("sales/fourp/sku/share/" + yearno + "/" + monthno + "/" + cycleid + "/" + genericid) }
	
	getFourPFormulationWiseShare(yearno: string, monthno: string, cycleid: string, genericid: string){return this.masterService.get("sales/fourp/formulation/share/" + yearno + "/" + monthno + "/" + cycleid + "/" + genericid) }
	
	getFourPAllCompanyShare(yearno: string, monthno: string, cycleid: string){return this.masterService.get("sales/fourp/all/company/share/" + yearno + "/" + monthno + "/" + cycleid) }
	
	
	// Region Wise Share
	getFourPTerritoryList(yearno: string, monthno: string, cycleid: string){return this.masterService.get(" sales/fourp/doctor/territory/details/" + yearno + "/" + monthno + "/" + cycleid) }
	
	// getFourPDoctorWiseShare(yearno: string, monthno: string, cycleid: string, territoryid: string){return this.masterService.get("sales/fourp/doctor/location/share/" + yearno + "/" + monthno + "/" + cycleid + "/" + territoryid) }
	getFourPDoctorWiseShare(yearno: string, monthno: string, cycleid: string, territoryid: string){return this.masterService.get("sales/fourp/doctor/territory/share/" + yearno + "/" + monthno + "/" + cycleid + "/" + territoryid) }
	
	// getFourPDoctorProduct(territoryid: string, doctorid: any){ return this.masterService.get("sales/fourp/doctor/product/" + territoryid + "/" + doctorid) }
	getFourPDoctorProduct(yearno: string, monthno: string, cycleid: string, territoryid: string, doctorid: any){ return this.masterService.get("sales/fourp/doctor/territory/product/" + yearno + "/" + monthno + "/" + cycleid + "/" + territoryid + "/" + doctorid) }
	
	// getLPLValueShare(yearno: string, monthno: string, cycleid: string, territoryid: string){return this.masterService.get("sales/fourp/doctor/location/lpl/precentage/" + yearno + "/" + monthno + "/" + cycleid + "/" + territoryid) }
	getLPLValueShare(yearno: string, monthno: string, cycleid: string, territoryid: string){return this.masterService.get("sales/fourp/doctor/territory/lpl/precentage/" + yearno + "/" + monthno + "/" + cycleid + "/" + territoryid) }


	getGenericCompanyShare(yearno: string, monthno: string, cycleid: string){ return this.masterService.get("sales/fourp/generic/company/share/" + yearno + "/" + monthno + "/" + cycleid) }
}

import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';


@Injectable()
export class WorkstationService{


	constructor(private masterService: MasterService) { }


	getWorkstationList(){ return this.masterService.get("workstation/list"); }

	getDatabaseBackupConfigList(){ return this.masterService.get("maintenance/database/backup/config/list"); }

	getDatabaseBackupLog(ipaddress: string){ return this.masterService.get("maintenance/database/backup/log/list/" + ipaddress); }

	getDatabaseBackupValidation(){ return this.masterService.get("maintenance/database/backup/data/validation"); }

	saveDatabaseBackupConfig(Data: string, EmployeeID: string){
		return this.masterService.post(" maintenance/database/backup/config/save", { Data: Data, EmployeeID: EmployeeID });
	}

}
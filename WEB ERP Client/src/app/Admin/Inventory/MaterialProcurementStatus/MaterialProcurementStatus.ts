import { Component,OnInit} from '@angular/core';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
import { AuthorizedUser } from "../../../library/AuthorizedUser";

//Service
import { UserService } from '../../../services/user.service';
import { SupplierService } from "../../../services/supplier.service";
import { QuotationService } from "../../../services/quotation.service";

//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var moment :any;

@Component({
	templateUrl: 'MaterialProcurementStatus.html'
})

export class MaterialProcurementStatus implements OnInit {
	
	user: any;
    
    fromDate: string = moment().startOf('year').format(Common.SQLDateFormat);
	toDate: string = moment().format(Common.SQLDateFormat);
	sourceType: string = "import";
	
    // Requisition Status
	RequisitionStatus: any[] = [];
	AllRequisitionStatus: any[] = [];

	SupplierList: any[] = [];

	selectedRequisitionStatus: string = "0";
	selectedSupplier: string = "0";

	userPermission: any = null;

	constructor	(private authGuard: AuthGuard, private supplierService: SupplierService, private quotationService: QuotationService, private userService: UserService ){ 
		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);
	}

	ngOnInit() {
		AlertMessage.init();		
		// this.user = this.userService.getLoggedUser(); 
		// this.authGuard.hasUserThisMenuPrivilege(this.user);		
		// this.loadSupplierList();
		this.getRequisitionStatus();
	}
	
	loadSupplierList(){
		this.supplierService.getPurchaseOrderSuppliers()
		.subscribe(
			data => this.SupplierList = data,
			error => AlertMessage.Error = error
		)
	}
	
	ngDoCheck(){
		this.userPermission = Config.getPermission();
	}
	
	getDatePickerValues(e: string, status: number){		
		if(status == 1) this.fromDate = e;
		else if(status == 2) this.toDate = e;
		if(Library.isNullOrEmpty(this.fromDate) || Library.isNullOrEmpty(this.toDate)) return;	
		this.getRequisitionStatus();
	}

	loadReportBySourceType(sourceType: string){
		this.sourceType = sourceType;
		this.getRequisitionStatus();
	}


    // Requisition Status
	getRequisitionStatus(){
		AlertMessage.clear();
		this.RequisitionStatus = [];
		this.SupplierList = [];
		this.quotationService.getRequisitionStatus(this.fromDate, this.toDate, this.sourceType)
		.subscribe(
			data => this.setRequisitionStatus(data),
			error => AlertMessage.setErrorMessage(error)
		);
    }
    

    setRequisitionStatus(data){
		AlertMessage.clear();
		this.selectedRequisitionStatus = '0';

		if(Library.getLength(data) == 0) return;
		Common.AgeCalculation(data, 'RequisitionAge', 'RequisitionDate');
		this.AllRequisitionStatus = JSON.parse(JSON.stringify(data));

		data.forEach(item => {
			if(!Library.isNullOrEmpty(item['SupplierCode'])){
				this.SupplierList.push({
					SupplierCode : item['SupplierCode'],
					SupplierName : item['SupplierName']
				});
			}
		});

		this.SupplierList = Common.removeDuplicates(this.SupplierList, 'SupplierCode');

		this.filterData();		
    }


	filterByRequisitionStatus(selectedRequisitionStatus: string){
		this.selectedRequisitionStatus = selectedRequisitionStatus;
		this.filterData();
	}

	filterBySupplier(selectedSupplier: string){
		this.selectedSupplier = selectedSupplier;
		this.filterData();
	}

	filterData(){
		this.RequisitionStatus = JSON.parse(JSON.stringify(this.AllRequisitionStatus));
		
		if(this.selectedSupplier != '0')
		{
			this.RequisitionStatus =  this.RequisitionStatus.filter(r => r.SupplierCode == this.selectedSupplier);
		}
		
		if(this.selectedRequisitionStatus != '0')
		{
			if(this.selectedRequisitionStatus == 'REQUISITION_PENDING') {				
				this.RequisitionStatus = this.RequisitionStatus.filter(
					r => ( Library.isNullOrEmpty(r.QuotationCode) 
					&& Library.isNullOrEmpty(r.CSCode) 
					&& Library.isNullOrEmpty(r.GRNID) 
					&& Library.isNullOrEmpty(r.POID) 
					&& Library.isNullOrEmpty(r.LCID) 
					&& !r.IsRequisitionClosed ));
			}
			
			if(this.selectedRequisitionStatus == 'REQUISITION_REMAINING') this.RequisitionStatus = this.RequisitionStatus.filter(r => Library.valueDouble(r.RequisitionPendingQuantity) > 0);
			
			if(this.selectedRequisitionStatus.substr(0,2) == 'CS'){
				this.RequisitionStatus = this.RequisitionStatus.filter(
					r => r.CSStatus == this.selectedRequisitionStatus
					&& Library.isNullOrEmpty(r.POID)
					&& Library.isNullOrEmpty(r.LCID));
			}

			if(this.selectedRequisitionStatus.substr(0,2) == 'PO') this.RequisitionStatus = this.RequisitionStatus.filter(r => r.POStatus == this.selectedRequisitionStatus);
			if(this.selectedRequisitionStatus.substr(0,2) == 'LC') this.RequisitionStatus = this.RequisitionStatus.filter(r => r.LCStatus == this.selectedRequisitionStatus);
			if(this.selectedRequisitionStatus.substr(0,3) == 'GRN') this.RequisitionStatus = this.RequisitionStatus.filter(r => r.GRNStatus == this.selectedRequisitionStatus);
		}
		
	}
	


    // Source
    getSource(source: string){
		if(Library.isNullOrEmpty(source)) return '';
		else if(source == 'Local') return 'L';
		else if(source == 'Import') return 'I';
		else if(source == 'Local/Import') return 'L/I';
	}

	// Version
	getVersionNo(VersionNo: string){
		if(!Library.isNullOrEmpty(VersionNo)) return "| Version: " + VersionNo;
	}
    
    // Grade
	getMaterialGrade(Grade: string){
		if(!Library.isNullOrEmpty(Grade)) return "| Grade: " + Grade;
	}


	isGRNComplete(item: any){
		return Library.isGRNComplete(item.Quantity, item.GRNQuantity, item.Source);
	}



	// Sort
	sortData(Data: any[], fieldName: string){
		Data = Library.sortArray(Data, fieldName);	
	}

	// NEW DATA
	IsNewData(Date: string){
		return Library.isNewData(Date);
	}


	getMaterialSpecs(material: any){ return Common.getMaterialSpecs(material);}

	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}


}
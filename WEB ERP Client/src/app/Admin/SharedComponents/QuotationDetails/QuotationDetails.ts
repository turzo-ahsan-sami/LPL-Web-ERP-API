import { Component, OnInit, Input } from '@angular/core';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
import { AuthorizedUser } from "../../../library/AuthorizedUser";


//Service
import { UserService } from '../../../services/user.service';
import { QuotationService } from "../../../services/quotation.service";
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";

//Guard
import { AuthGuard } from '../../../authGuard.guard';

// Classes
import { CommonDataEntryClass } from "../../../classes/CommonDataEntry.class";

declare var $: any;
declare var moment: any;


@Component({
	selector: 'QuotationDetails',
	templateUrl: 'QuotationDetails.html'
})


export class QuotationDetails implements OnInit {

	
	@Input() QuotationCode: string;
	@Input() DisplayContentOnly: boolean = false;
	
	user: any;
	
	QuotationDetails: any[] = [];
	QuotationMaterials: any[] = [];
	
	sourceType: string = 'local';
	
	// Cancel CS
	hasCancelAuth: boolean = false;
	IsCancel: boolean = false;
	
	cancelEntry: CommonDataEntryClass = {
		ID : 0,
		Code : "",
		Data: [],
		EmployeeCode : "",
		Remarks:"", TypeID : 0
	}

	constructor(private authGuard: AuthGuard, private userService: UserService, private comparativeStudy: ComparativeStudyService,  private quotationService: QuotationService) { }
	
	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		if(Library.isNullOrEmpty(this.QuotationCode)) { this.closePanel(); return; }

		this.sourceType = "local"; 
		if(this.QuotationCode.indexOf('LPL-I-') > -1) this.sourceType = "import";
		
		if(this.sourceType == 'local')	{
			this.getQuotationMaterialsLocal();
		}

		if(this.sourceType == 'import'){
			this.getQuotationMaterialsImport();
		}	


		this.hasCancelAuth = AuthorizedUser.isItLogin(this.user) || AuthorizedUser.isCommercialManager(this.user);

	}


	// LOCAL

	getQuotationMaterialsLocal() {
		AlertMessage.clear();
		this.QuotationMaterials = [];
		
		this.quotationService.getQuotationMaterialListByCode(this.QuotationCode)
		.subscribe(
			data => this.setQuotationMaterialsLocal(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}
		
		
	setQuotationMaterialsLocal(data){
		this.QuotationMaterials = data;			
		this.getQuotationDetailsLocal();
	}
		
		
	getQuotationDetailsLocal() {	
		AlertMessage.clear();

		this.QuotationDetails = [];
		var ReceiveStatus = 0;

		this.quotationService.getQuotationDetailsByCode(this.QuotationCode, ReceiveStatus)
		.subscribe(
			data => this.setQuotationDetailsLocal(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setQuotationDetailsLocal(data){

		this.QuotationDetails = data;		
	}




	// IMPORT

	getQuotationMaterialsImport(){
		AlertMessage.clear();
		this.QuotationMaterials = [];
		
		this.quotationService.getQuotationImportMaterialList(this.QuotationCode)
		.subscribe(
			data => this.setQuotationMaterialsImport(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}
	
	
	setQuotationMaterialsImport(data){
		if(Library.getLength(data) == 0) { AlertMessage.setErrorMessage('No quotation materials found'); return; }
		this.QuotationMaterials = data;
		this.getQuotationDetailsImport();
	}



	getQuotationDetailsImport(){
		AlertMessage.clear();
		this.QuotationDetails = [];
		var ReceiveStatus = 0;

		this.quotationService.getQuotationImportReceiveDetails(this.QuotationCode, this.QuotationMaterials[0]['MaterialCode'], ReceiveStatus)
		.subscribe(
			data => this.setQuotationDetailsImport(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setQuotationDetailsImport(data){
		console.log(data);
		this.QuotationDetails = data;
	}




	getMaterialSpecs(material: any){
		return Common.getMaterialSpecs(material);
	}


	sortData(Data: any[], fieldName: string){
		Data = Library.sortArray(Data, fieldName);
	}


	IsNewData(ApprovedOn: string){
		return Library.isNewData(ApprovedOn);
	}









	// Cancel Quotation

	openCancelQuotationPanel(){
		AlertMessage.clear();
		this.IsCancel = true;
		this.cancelEntry = {
			ID : 0,
			Code : this.QuotationCode,
			Data: [],
			EmployeeCode : this.user.employeeid,
			Remarks:"", TypeID : 0
		}
		setTimeout("scrollAt('', 0)",500);
	}


	cancelQuotation(){
		AlertMessage.clear();

		if(Library.isNullOrEmpty(this.cancelEntry.Remarks)) { AlertMessage.setCustomErrorMessage('Please provide reason to cancel.'); return;}		
		
		var sourceType = this.cancelEntry.Code.indexOf('-I-') > 0 ? 'import' : 'local';
		
		if(sourceType == 'local'){
			this.quotationService.cancelQuotationLocal(this.cancelEntry.Code, this.cancelEntry.EmployeeCode, this.cancelEntry.Remarks)
			.subscribe(
				response => this.setCancelSucces(),
				error => AlertMessage.setErrorMessage(error)
			)		
		}
		else if(sourceType == 'import'){
			this.quotationService.cancelQuotationImport(this.cancelEntry.Code, this.cancelEntry.EmployeeCode, this.cancelEntry.Remarks)
			.subscribe(
				response => this.setCancelSucces(),
				error => AlertMessage.setErrorMessage(error)
			)		
		}
	}

	
	setCancelSucces(){
		AlertMessage.setSuccessMessage();

		setTimeout(() => {
			AlertMessage.clear();	
			this.cancelEntry = {
				ID : 0,
				Code : "",
				Data: [],
				EmployeeCode : "",
				Remarks:"", TypeID : 0
			}
			
			this.setReferenceModule('', this.QuotationCode);
			
		}, 1000);
	}


	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}



	closePanel(){
		AlertMessage.ClosePanelCode = "QR"; 
	}

}
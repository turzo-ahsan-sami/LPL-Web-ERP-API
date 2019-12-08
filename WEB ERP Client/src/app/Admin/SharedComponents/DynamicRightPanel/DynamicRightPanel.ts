import { Component, OnInit, Input } from '@angular/core';
import { DomSanitizer  } from '@angular/platform-browser';


import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";


//Service
import { UserService } from '../../../services/user.service';


//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $: any;
declare var moment: any;


@Component({
	selector: 'DynamicRightPanel',
	templateUrl: 'DynamicRightPanel.html'
})
export class DynamicRightPanel implements OnInit {

	@Input() SearchText: string;
	@Input() DynamicArray: any[];
	
	DynamicArrayName: string;

	DataArray: any[] = [];
	DataKeys: any;
	TableHeaders: any;

	user: any;


	latestQuotation: any[] = [];
	latestCS: any[] = [];
	latestPO: any[] = [];
	latestLC: any[] = [];

	selectedRequisitionCode: string = "";


	constructor(private authGuard: AuthGuard, private userService: UserService, private sanitizer: DomSanitizer) { }

	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser();

		if(Library.getLength(this.DynamicArray) > 0){
			this.DataArray = this.DynamicArray;
			this.DataKeys = Object.keys(this.DataArray[0]);
			this.formatDate();
		}
		
		if(this.SearchText == "CS" || this.SearchText == "LC" || this.SearchText == "PO" || this.SearchText == "QUOTATION" ) {
			this.DynamicArrayName = "LATEST " + this.SearchText;
			this.loadLatestData();
		}
		
	}



	loadLatestData(){
		AlertMessage.clear();
		this.latestQuotation = [];
		this.latestCS = [];
		this.latestPO = [];
		this.latestLC = [];

		this.userService.getSearchResult(this.user['employeeid'], this.SearchText)
		.subscribe(
			data => this.setSearchResult(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setSearchResult(data){
		
		if(Library.isNullOrEmpty(data)) return;
		
		this.selectedRequisitionCode = "";

		if(Library.getLength(data['QUOTATION']) > 0) this.latestQuotation = data['QUOTATION'];
		if(Library.getLength(data['CS']) > 0) this.latestCS = data['CS'];
		if(Library.getLength(data['PO']) > 0) this.latestPO = data['PO'];
		if(Library.getLength(data['LC']) > 0) this.latestLC = data['LC'];
		
	}



	getTableHeader(PropertyName: string){

		if(PropertyName) {
			var keyName = PropertyName.toString().split(/(.*[a-z])(?=[A-Z])/);
			if(keyName) return keyName.join(" ");
			else return keyName;
		}
	}


	formatDate(){
		for (var item of this.DataArray) {
			for (var key of this.DataKeys) {
				if (item[key]) {
					if (this.isDate(item[key])) {
						item[key] = (moment(item[key]).format('DD MMM YY'));
					}
				}
			}
		}
	}


	isDate(item: any){
		if(item) return moment(item, moment.ISO_8601, true).isValid(); 
	}


	objectType(item: any){		
		if(item) return (typeof item);				
	}


	getCellStyle(item: any){
		if(item){
			var style;
			if(this.objectType(item) == 'number'){
				style = `text-align: right`;
			}
			else if(this.objectType(item) == 'string'){
				style = `text-align: left`;
			}
			return this.sanitizer.bypassSecurityTrustStyle(style);
		}
	}


	IsNewData(ApprovedOn: string){
		return Library.isNewData(ApprovedOn);
	}
	

	sortData(Data: any[], fieldName: string) {
		Data = Library.sortArray(Data, fieldName);
	}


	getMaterialSpecs(material: any){
		return Common.getMaterialSpecs(material);
	}


	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}



	closePanel(){
		AlertMessage.ClosePanelCode = "DynamicPanel"; 
	}


}
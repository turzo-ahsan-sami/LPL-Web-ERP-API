import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer  } from '@angular/platform-browser';

import { Config } from "../../../config";
import { Common } from "../../../library/common";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";


//Service
import { UserService } from '../../../services/user.service';
import { MISService } from '../../../services/mis.service';


//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $: any;
declare var moment: any;


@Component({
	templateUrl: 'GeneralReport.html'
})
export class GeneralReport implements OnInit {
 
	//EXPIRY_MATERIAL

	user: any;

	TOKEN: string = "";
	dateFrom: string = ""; 
	dateTo: string = "";

	DataArray: any[] = [];
	DataKeys: any;
	TableHeaders: any;

	searchText: string = "";


	RefCode: string = "";
	ModuleName: string = "";

		
	constructor(private activatedRoute: ActivatedRoute, private authGuard: AuthGuard, private userService: UserService, private misService: MISService, private sanitizer: DomSanitizer) 
	{ 
		this.activatedRoute.queryParams.subscribe(params => {
			this.TOKEN = params['token'];	
			this.RefCode = params['code'];	
			this.ModuleName = params['module'];	
			// console.log(params);
		});
	}

	ngOnInit() {

		this.user = this.userService.getLoggedUser();
		
		this.dateFrom = "0";			
		this.dateTo = "0";	

		$('#datepicker').val(moment().startOf('month').format('L'));
		$('#datepicker2').val(moment().format('L'));
							
		this.getData();
		setTimeout("initJS()", 100);
 
		if(!Library.isNullOrEmpty(this.RefCode)) this.setReferenceModule('', this.RefCode);
	}


	loadReportByDate(){
		
		this.dateFrom = Library.getDatePart($('#datepicker').val(), 0);
		this.dateTo = Library.getDatePart($('#datepicker2').val(), 0);
		
		this.getData();		
	}


	getData(){

		if(Library.isNullOrEmpty(this.TOKEN)) return;

		this.DataArray = [];
		
		this.misService.getGlobalReport(this.TOKEN, this.dateFrom, this.dateTo)
		.subscribe(
			data =>  this.setData(data),
			error => AlertMessage.Error = error
		);
			
	}

	setData(data){

		this.DataArray = data;

		this.DataKeys = Object.keys(this.DataArray[0]);

		this.formatDate();
				
		setTimeout("initJS()", 100);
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

	

	sortData(fieldName: string) {
		this.DataArray = Library.sortArray(this.DataArray, fieldName);
	}


	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}


}
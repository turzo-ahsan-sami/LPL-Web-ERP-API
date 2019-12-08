import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer  } from '@angular/platform-browser';

import { Config } from "../../config";
import { Common } from "../../library/common";
import { Library } from "../../library/library";
import { AlertMessage } from "../../library/AlertMessage";


//Service
import { PublicService } from "../../services/public.service";


//Guard
import { AuthGuard } from "../../authGuard.guard";


declare var $: any;
declare var moment: any;


@Component({
	templateUrl: 'VendorQuotationEntry.html',
	styles: [`
		
	input[type=number]::-webkit-inner-spin-button, 
		input[type=number]::-webkit-outer-spin-button { 
			-webkit-appearance: none; 
			margin: 0; 
		}

		input[type=number] { 
			-moz-appearance: textfield;
			appearance: textfield;
			margin: 0; 
		}

	`]
})
export class VendorQuotationEntry implements OnInit {


	user: any;

	TOKEN: string = "";
	DataArray: any[] = [];
	vendorRemarks: string = "";
	vendorTermsAndConditions: string = "";

	constructor(private activatedRoute: ActivatedRoute, private authGuard: AuthGuard, private publicService: PublicService, private sanitizer: DomSanitizer) 
	{ 
		this.activatedRoute.queryParams.subscribe(params => {
			this.TOKEN = params['Token'].trim();	
		});
	}


	ngOnInit() {
					
		this.DataArray = [];
		this.vendorRemarks = "";
		this.vendorTermsAndConditions = "";

		this.getData();

		setTimeout("initJS()", 100);
	}

	getData(){

		if(Library.isNullOrEmpty(this.TOKEN)) return;
		
		this.publicService.loadVendorQuotations(this.TOKEN)
		.subscribe(
			data =>  this.setData(data),
			error => AlertMessage.Error = error
		);			
	}

	setData(data){

		this.DataArray = data;

		for(let item of this.DataArray) {
			item['Quantity'] = Library.valueDouble(item.Quantity);
			item['Rate'] = Library.valueDouble(item.Rate);
		}

		this.calculateAmount();
				
		setTimeout("initJS()", 100);
	}


	calculateAmount(){

		this.DataArray['TotalAmount'] = 0;

		for(let item of this.DataArray)
		{
			item.Amount = Library.valueDouble(item.Quantity) * Library.valueDouble(item.Rate);

			this.DataArray['TotalAmount'] += Library.valueDouble(item.Amount);
		}
	}


	submitVendorEntry(){

		var vendorentry: {
			RequisitionCode: string,
			MaterialCode: string,
			Quantity: number,
			Rate: number,
		}[] = [];

		for (let item of this.DataArray) {
			vendorentry.push({
				RequisitionCode: item['RequisitionCode'],
				MaterialCode: item['MaterialCode'],
				Quantity: item['Quantity'],
				Rate: item['Rate']
			});			
		}

		// console.log(vendorentry);
		
		var Data = Library.encode(vendorentry);
		this.publicService.submitVentorQuotationEntry(this.TOKEN, Data, this.vendorRemarks)
		.subscribe(		
			response => this.setSubmitSuccess(response),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setSubmitSuccess(response){
		AlertMessage.setSuccessMessage(response);
	
		setTimeout(() => {
			AlertMessage.clear();
		}, 1000); 
	}

}
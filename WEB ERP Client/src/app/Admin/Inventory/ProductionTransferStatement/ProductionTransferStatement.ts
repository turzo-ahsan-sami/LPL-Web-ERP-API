import { Component,OnInit} from '@angular/core';

import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";

//Service
import { UserService } from '../../../services/user.service';
import { InventoryService } from "../../../services/inventory.service";


//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $ :any;
declare var moment :any;


@Component({
	templateUrl: 'ProductionTransferStatement.html'
})

export class ProductionTransferStatement implements OnInit {

	user: any;

	fromDate: any;
	toDate: any;

	transferproductionList: any[];
	AllTransferproductionList: any[];
	FilteredTransferproductionList: any[];

	showFilter: boolean = false;

	fromDateFilter: string = "";
	toDateFilter: string = "";


	status: number = 0;
	dateType: number = 0;

	isTransferDate: boolean = false;
	isReleaseDate: boolean = false;

	constructor	( private authGuard: AuthGuard, private inventoryService: InventoryService, private userService: UserService ) {	}

	ngOnInit() {

		AlertMessage.init();
		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		$('#datepicker').val(moment().startOf('month').format('L'));
		$('#datepicker2').val(moment().format('L'));
		
		$('#datepicker3').val(moment().startOf('month').format('L'));
		$('#datepicker4').val(moment().format('L'));
				
		this.getProductionTransferStatement();
	}
	


	getProductionTransferStatement() {	

		AlertMessage.clear();

		this.fromDate = Library.getDatePart($('#datepicker').val(), 0);
		this.toDate = Library.getDatePart($('#datepicker2').val(), 0);

		this.inventoryService.getProductionTransferStatement(this.fromDate, this.toDate)
		.subscribe(
			data => this.setProductionTransferStatement(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}
	


	setProductionTransferStatement(data){

		for(var x=0; x<data.length; x++){
			if (data[x]['TransferDate']) {
				data[x]['TransferDate'] = data[x]['TransferDate'].split('T');
				data[x]['TransferDate'] = data[x]['TransferDate'][0];
			}
			if (data[x]['ReleaseDate']) {
				data[x]['ReleaseDate'] = data[x]['ReleaseDate'].split('T');
				data[x]['ReleaseDate'] = data[x]['ReleaseDate'][0];
			}
		}
		
		this.transferproductionList = data;
		this.AllTransferproductionList = data;
		this.FilteredTransferproductionList = data;

		setTimeout("calculateTableTotal('tblFTransferProductionStatement')",500);		
	}




	sortArray(filedName:string){
		this.transferproductionList = Library.sortArray(this.transferproductionList, filedName);	
	}








	showFilterPanel(){
			
		this.showFilter = !this.showFilter;
		this.Reset();
	 
		setTimeout(() => {
			$('#datepicker3').val(moment().startOf('month').format('L'));
			$('#datepicker4').val(moment().format('L'));		
		}, 200);
	}



	


	filterByStatus(status: number){		
		this.status =  Library.valueInt(status);
		this.FILTER();
	}


	filterByDate(dateType: number){		
		this.dateType =  Library.valueInt(dateType);		
		this.FILTER();
	}


	Reset(){
		this.fromDateFilter = "";
		this.toDateFilter = "";
		this.status = 0;
		this.dateType = 0;

		this.transferproductionList = [...this.AllTransferproductionList];
		this.FilteredTransferproductionList = [...this.AllTransferproductionList];
	}


	FILTER(){
		
		
		this.fromDateFilter =  Library.getDatePart($('#datepicker3').val(), 0);
		this.toDateFilter =  Library.getDatePart($('#datepicker4').val(), 0);

		console.log(this.fromDateFilter, this.toDateFilter);
	
		// all, all
		if(this.status == 0 && this.dateType == 0){
			this.FilteredTransferproductionList = [...this.AllTransferproductionList]; 
		}
	
		// released, all
		else if(this.status == 1 && this.dateType == 0){
			this.FilteredTransferproductionList = this.AllTransferproductionList.filter( r => r.ReleaseStatus == "Released"); 
		}
	
		// not released, all
		else if(this.status == 2 && this.dateType == 0){
			this.FilteredTransferproductionList = this.AllTransferproductionList.filter( r => r.ReleaseStatus == "Not Released");
		}
		
		// all, transfer date
		else if(this.status == 0 && this.dateType == 1){
			this.FilteredTransferproductionList = this.AllTransferproductionList.filter( r => ( (r.TransferDate >= this.fromDateFilter) && (r.TransferDate <= this.toDateFilter) ) );	
		}
		// released, transfer date
		else if(this.status == 1 && this.dateType == 1){
			this.FilteredTransferproductionList = this.AllTransferproductionList.filter( r => ( (r.TransferDate >= this.fromDateFilter) && (r.TransferDate <= this.toDateFilter) && (r.ReleaseStatus == "Released") ) );	
		}
		// not released, transfer date
		else if(this.status == 2 && this.dateType == 1){
			this.FilteredTransferproductionList = this.AllTransferproductionList.filter( r => ( (r.TransferDate >= this.fromDateFilter) && (r.TransferDate <= this.toDateFilter) && (r.ReleaseStatus == "Not Released") ) );	
		}
			
		// all, release date
		else if(this.status == 0 && this.dateType == 2){
			this.FilteredTransferproductionList = this.AllTransferproductionList.filter( r => ( (r.ReleaseDate >= this.fromDateFilter) && (r.ReleaseDate <= this.toDateFilter) ) );
		}
		// released, release date
		else if(this.status == 1 && this.dateType == 2){
			this.FilteredTransferproductionList = this.AllTransferproductionList.filter( r => ( (r.ReleaseDate >= this.fromDateFilter) && (r.ReleaseDate <= this.toDateFilter) && (r.ReleaseStatus == "Released") ) );
		}
		// not released, release date
		else if(this.status == 2 && this.dateType == 2){
			this.FilteredTransferproductionList = this.AllTransferproductionList.filter( r => ( (r.ReleaseDate >= this.fromDateFilter) && (r.ReleaseDate <= this.toDateFilter) && (r.ReleaseStatus == "Not Released") ) );
		}
			
	
		this.transferproductionList = JSON.parse(JSON.stringify(this.FilteredTransferproductionList));
	
	}




	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}

} 









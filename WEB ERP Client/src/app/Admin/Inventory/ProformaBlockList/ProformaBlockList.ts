import { Component, OnInit} from '@angular/core';

import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
import { AuthorizedUser } from "../../../library/AuthorizedUser";

//Service
import { UserService } from '../../../services/user.service';
import { ProformaService } from "../../../services/proforma.service";
import { BillService } from "../../../services/bill.service";

//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { Config } from '../../../config';

declare var $: any;
declare var moment: any;

declare function printReportById(divid:string, printheader: string) : any;

@Component({
	templateUrl: 'ProformaBlockList.html'
})

export class ProformaBlockList implements OnInit {

	user: any;
	
	lastyear: string = moment().subtract(1,'year').format('YYYY');

	ProformaBlockList: any[] = [];

	CurrentFinancialYear: string = "";
	FinancialYearList: any[] = [];

	SelectedBlockListCode: string = "";
	SelectedBlockList: any = null;

	IsNewBlockList: boolean = false;
	NewBlockListEntry: BlockListEntry = <BlockListEntry> {
		BlockListCode: "",
		ReferenceCode: "",
		SubmissionDate: "",
		FinancialYear: "",
		FinancialYearStart: "",
		FinancialYearEnd: "",
		ProductExecutiveID: "",
	};

	PMDEmployeeList: any[] = [];
	
	// Add Material
	proformaReceiveStatus: any = {
		pending: 0,
		received: 1,
	};

	ProformaMaterials: any[] = [];
	BlockListMaterials: any[] = [];

	CurrencyList: any[] = [];

	CurrentYear: string = moment().format('YYYY');
	LastYear: string = moment().subtract(1, 'year').format('YYYY');

	lastyeartotalimportamount: number = 0;
	lastyearvatamount: number = 0;

	ApprovalNumber: string = "";
	ApprovedOn: string = moment().format(Common.SQLDateFormat);

	// Block List Ledger
	selectedMaterialForLedger: any = null;
	BlockListLedger: any[] = [];

	// All block list materials
	AllBlockListMaterials: any[] = [];


	constructor(private authGuard: AuthGuard, private userService: UserService, private proformaService: ProformaService, private billService: BillService) { }


	ngOnInit() {
		AlertMessage.init();

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);
		
		this.generateFinancialYears();
		// this.getCurrencyList();
		// this.loadEmployees('pmd');
		
		// if((Library.getLength(this.CurrencyList) > 0) && (Library.getLength(this.PMDEmployeeList) > 0)) {
		// 	// Getting PI for new Block List
		// 	this.getProformaInvitations(this.proformaReceiveStatus.received);
		// }		
	}

	
	// Proforma Invitation Materials
	getProformaInvitations(receiveStatus: number){
		AlertMessage.clear();

		// set New Block List form
		this.ProformaMaterials = [];
		var financialyear = this.CurrentFinancialYear.split('-');
		var productexecutivename =  this.PMDEmployeeList.filter(r=> r.EmployeeID == "LPL00038")[0]['EmployeeName'];

		this.NewBlockListEntry = {
			BlockListCode: "",
			ReferenceCode: "DA/12-08/12/",
			SubmissionDate: moment().format(Common.SQLDateFormat),
			FinancialYear: this.CurrentFinancialYear,
			FinancialYearStart: moment(financialyear[0]+"-07-01T00:00:00").format(Common.SQLDateFormat),
			FinancialYearEnd: moment(financialyear[1]+"-06-30T00:00:00").format(Common.SQLDateFormat),
			ProductExecutiveID: "LPL00038",
			ProductExecutiveName: productexecutivename,
		};	

		this.proformaService.getProformaInvitations(receiveStatus)
		.subscribe(
			data => this.setProformaInvitations(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setProformaInvitations(data){		
		this.ProformaMaterials = [];
		
		if(Library.isNullOrEmpty(data)) return;

		console.log(data);

		for (let item of data) {

			if(!Library.isNullOrEmpty(item.CurrencyName)) {
				var currency = this.CurrencyList.filter(c => c.CurrencyName == item.CurrencyName);
				item['CurrencyID'] = currency[0]['CurrencyID'];
				item['CurrencyConversionRate'] = currency[0]['CurrencyConversionRate'];
			}

			if(item == null) continue;

			this.ProformaMaterials.push({

				'RequisitionCode' : item.RequisitionCode,
				'MaterialCode' : item.MaterialCode,
				'MaterialName' : item.MaterialName,
				'MaterialGrade' : item.MaterialGrade,

				'SupplierCode' : item.SupplierCode,
				'ManufacturerCode' : item.ManufacturerCode,

				'SupplierName' : item.SupplierName,
				'ManufacturerName' : item.ManufacturerName,

				'BlockStatus' : item.BlockStatus,
				'ReasonToAmendment' : item.ReasonToAmendment,

				'CurrencyID' : item.CurrencyID,
				'CurrencyName' : item.CurrencyName,
				'CurrencyConversionRate' : item.CurrencyConversionRate,
				'Quantity' : item.Quantity,
				'QuantityInWords' : Common.PriceInWords(item.Quantity),
				'UOM' : item.UOM,
				'UnitPrice' : item.Rate,
				'AmountInBDT' : Library.valueDouble(item.Quantity) * Library.valueDouble(item.Rate) * Library.valueDouble(item.CurrencyConversionRate),
				'ModeOfShipment' : item.ModeOfShipment,
				'DeliveryMode' : item.DeliveryMode,
								
				'FinishGoodProductName' : item.FinishGoodBrands,
				'LastYearFinishGoodQuantity' : "",
				'LastYearImportQuantity' : 0,
				'CurrentYearImportQuantity' : 0,
				'DMLInclude' : "DML",
				'CurrentYearApprovedQuantity' : 0,
				'Remarks' : "",
			});			
		}
	}


	// Remove Proforma Materials
	removeMaterial(index: number){
		this.ProformaMaterials.splice(index, 1);
	}



	


	

	setProformaBlockListReport(data){
		
		this.SelectedBlockList = data['BlockList'][0];
		this.SelectedBlockList['FinancialYear'] = moment(this.SelectedBlockList.FinancialYearStart).format('YYYY') + '-' + moment(this.SelectedBlockList.FinancialYearEnd).format('YYYY');
			
		this.setProformaInvitations(data['BlockListDetails'])
	}
	

	// Save New Block list
	saveNewBlockList(){
		AlertMessage.clear();

		

		var financialyear = this.NewBlockListEntry.FinancialYear.split('-');		
		this.NewBlockListEntry.FinancialYearStart = moment(financialyear[0]+"-07-01T00:00:00").format(Common.SQLDateFormat);
		this.NewBlockListEntry.FinancialYearEnd = moment(financialyear[1]+"-06-30T00:00:00").format(Common.SQLDateFormat);
				
		if(Library.isNullOrEmpty(this.NewBlockListEntry.ReferenceCode)) { AlertMessage.setCustomErrorMessage("Reference Code can not be empty"); return; }	
		if(Library.isNullOrEmpty(this.NewBlockListEntry.SubmissionDate)) { AlertMessage.setCustomErrorMessage("Invalid Submission Date"); return; }						
		if(Library.isNullOrEmpty(this.NewBlockListEntry.ProductExecutiveID)) { AlertMessage.setCustomErrorMessage("Please select a Product Executive"); return; }

		this.proformaService.saveProformaBlockList(this.NewBlockListEntry, this.user.employeeid)
		.subscribe(
			response => { this.SaveProformaMaterials(response) },
			error => AlertMessage.setErrorMessage(error)
		)
		

	}

	// Save Proforma Materials
	SaveProformaMaterials(BlockListID: any){
		AlertMessage.clear();
		
		var proformaMaterials : {
			BlockListID: string,
			RequisitionCode : string,
			MaterialCode: string,
			SupplierCode: string,
			ManufacturerCode: string,	
			BlockStatus: string,
			Quantity: number,
			UOM: string,
			UnitPrice: number,	
			CurrencyID: string,
			CountryName: string,
			CurrencyConversionRate: number,

			FinishGoodProductName: string,
			LastYearFinishGoodQuantity: number,
			LastYearImportQuantity: number,
			CurrentYearImportQuantity: number,
			DMLInclude: string,
			CurrentYearApprovedQuantity: number,
			Remarks: string,
		} [] = [];

		for(let item of this.ProformaMaterials){
			proformaMaterials.push({
				BlockListID: BlockListID,
				RequisitionCode : item.RequisitionCode,
				MaterialCode: item.MaterialCode,
				SupplierCode: item.SupplierCode,
				ManufacturerCode: item.ManufacturerCode,	
				BlockStatus: item.BlockStatus,	
				UOM: item.UOM,
				Quantity: item.Quantity,
				UnitPrice: item.UnitPrice,	
				CurrencyID: item.CurrencyID,
				CurrencyConversionRate: item.CurrencyConversionRate,
				CountryName: item.CountryName,
				FinishGoodProductName: item.FinishGoodProductName,
				LastYearFinishGoodQuantity: item.LastYearFinishGoodQuantity,
				LastYearImportQuantity: item.LastYearImportQuantity,
				CurrentYearImportQuantity: item.CurrentYearImportQuantity,
				DMLInclude: item.DMLInclude,
				CurrentYearApprovedQuantity: item.CurrentYearApprovedQuantity,
				Remarks: item.Remarks,
			});
		}


		console.log(proformaMaterials);

		var data = Library.encode(proformaMaterials);

		if(Library.isNullOrEmpty(data)) return;

		this.proformaService.SaveProformaMaterials(data, this.user.employeeid)
		.subscribe(
			response => {		
				AlertMessage.setSuccessMessage();		
				setTimeout(() => {
					AlertMessage.clear();
					this.ProformaBlockList = [];
					this.BlockListMaterials = [];		
					this.ProformaMaterials = [];		
					this.getProformaBlockList(1);
				}, 1000);
			},
			error => AlertMessage.setErrorMessage(error)
		);
	}

	
	
	


	

	
	// APPROVAL BLOCK LIST
	getBlockListWaitingForApproval(){
		this.getProformaBlockList(0);		
	}



	// AMENDMENT BLOCK LIST
	getBlockListWaitingForAmendment(){

	}


	// Block List Details
	getProformaBlockListDetails(blocklistcode: string){	
	
		this.BlockListMaterials = [];		
		this.SelectedBlockListCode = (blocklistcode);
		
		if(Library.isNullOrEmpty(this.SelectedBlockListCode)) return;
		
		this.getProformaBlockListDetailsForApproval(this.SelectedBlockListCode);
	}


	// Waiting for Approval Block List
	getProformaBlockList(ApproveStatus: number){
		this.ProformaBlockList = [];
		this.proformaService.getProformaBlockList('0', ApproveStatus)
		.subscribe(
			data => this.setBlockListMaterials(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}

	setBlockListMaterials(data){
		this.ProformaBlockList = Config.log(data);
		var blockListCode =  ""; 
		if(this.ProformaBlockList.length > 0) this.ProformaBlockList[0]['BlockListCode'];
		if(!Library.isNullOrEmpty(blockListCode)) this.SelectedBlockListCode = blockListCode;

		//this.getProformaBlockListDetailsForApproval(this.SelectedBlockListCode);
	}

	


	getProformaBlockListDetailsForApproval(BlockListCode: string){
		if(Library.isNullOrEmpty(BlockListCode)) return;

		this.proformaService.getProformaBlockListReport(BlockListCode)
		.subscribe(
			data => this.setForApproval(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}

	setForApproval(data){
		// this.BlockListMaterials = Config.log(data);
		Config.log(data);

		var BlockList = data['BlockList'];
		var BlockListDetails = data['BlockListDetails'];

		this.ApprovalNumber = BlockList[0].ApprovedReferenceNumber;
		this.ApprovedOn =  moment(BlockList[0].ApprovedOn).format(Common.SQLDateFormat);


		this.BlockListMaterials = [];

		console.log(BlockListDetails);

		for (let item of BlockListDetails) {

			if(!Library.isNullOrEmpty(item.CurrencyName)) {
				var currency = this.CurrencyList.filter(c => c.CurrencyName == item.CurrencyName);
				item['CurrencyID'] = currency[0]['CurrencyID'];
				item['CurrencyConversionRate'] = currency[0]['CurrencyConversionRate'];
			}

			if(item == null) continue;

			this.BlockListMaterials.push({
				'MaterialCode' : item.MaterialCode,
				'MaterialName' : item.MaterialName,
				'MaterialGrade' : item.MaterialGrade,

				'SupplierCode' : item.SupplierCode,
				'ManufacturerCode' : item.ManufacturerCode,

				'SupplierName' : item.SupplierName,
				'ManufacturerName' : item.ManufacturerName,

				'CurrencyID' : item.CurrencyID,
				'CurrencyName' : item.CurrencyName,
				'CurrencyConversionRate' : item.CurrencyConversionRate,
				'Quantity' : item.Quantity,
				'QuantityInWords' : Common.PriceInWords(item.Quantity),
				'UOM' : item.UOM,
				'UnitPrice' : item.UnitPrice,
				'AmountInBDT' : Library.valueDouble(item.Quantity) * Library.valueDouble(item.UnitPrice) * Library.valueDouble(item.CurrencyConversionRate),

								
				'FinishGoodProductName' : item.FinishGoodProductName,
				'LastYearFinishGoodQuantity' : item.LastYearFinishGoodQuantity,
				'LastYearImportQuantity' : item.LastYearImportQuantity,
				'CurrentYearImportQuantity' : item.CurrentYearImportQuantity,
				'DMLInclude' : item.DMLInclude,
				'CurrentYearApprovedQuantity' :item.CurrentYearApprovedQuantity,
				'Remarks' : item.Remarks,
			});			
		}

	}

	saveApprovedBlockList(){
		AlertMessage.clear();

		if(Library.isNullOrEmptyInput(this.ApprovalNumber)) { AlertMessage.setCustomErrorMessage("Approval number can not be empty"); return; }
		if(Library.isNullOrEmptyInput(this.ApprovedOn)) { AlertMessage.setCustomErrorMessage("Approval date can not be empty"); return; }

		this.proformaService.updateProformaBlockList(this.SelectedBlockListCode, this.ApprovalNumber, this.ApprovedOn, this.user.employeeid)
		.subscribe(
			//data => this.setProformaBlockListReport(data),
			error => AlertMessage.setErrorMessage(JSON.stringify(error))
		);

		var blockListID = this.ProformaBlockList.filter(r=> r.BlockListCode == this.SelectedBlockListCode)[0]['ID'];

		console.log(blockListID);

		this.updateProformaMaterials(blockListID);

	}

	// PROFORMA BLOCK LIST REPORT
	getProformaBlockListReport(BlockListCode: string){
		this.proformaService.getProformaBlockListReport(BlockListCode)
		.subscribe(
			data => this.setProformaBlockListReport(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	updateProformaMaterials(BlockListID: string){
		AlertMessage.clear();
		
		var proformaMaterials : {
			BlockListID: string,
			MaterialCode: string,
			SupplierCode: string,
			ManufacturerCode: string,	
			Quantity: number,
			UOM: string,
			UnitPrice: number,	
			CurrencyID: string,
			CountryName: string,
			CurrencyConversionRate: number,

			FinishGoodProductName: string,
			LastYearFinishGoodQuantity: number,
			LastYearImportQuantity: number,
			CurrentYearImportQuantity: number,
			DMLInclude: string,
			CurrentYearApprovedQuantity: number,
			Remarks: string,
		} [] = [];

		for(let item of this.BlockListMaterials){
			proformaMaterials.push({
				BlockListID: BlockListID,
				MaterialCode: item.MaterialCode,
				SupplierCode: item.SupplierCode,
				ManufacturerCode: item.ManufacturerCode,	
				UOM: item.UOM,
				Quantity: item.Quantity,
				UnitPrice: item.UnitPrice,	
				CurrencyID: item.CurrencyID,
				CurrencyConversionRate: item.CurrencyConversionRate,
				CountryName: item.CountryName,
				FinishGoodProductName: item.FinishGoodProductName,
				LastYearFinishGoodQuantity: item.LastYearFinishGoodQuantity,
				LastYearImportQuantity: item.LastYearImportQuantity,
				CurrentYearImportQuantity: item.CurrentYearImportQuantity,
				DMLInclude: item.DMLInclude,
				CurrentYearApprovedQuantity: item.CurrentYearApprovedQuantity,
				Remarks: item.Remarks,
			});
		}


		console.log(proformaMaterials);

		var data = Library.encode(proformaMaterials);

		if(Library.isNullOrEmpty(data)) return;

		this.proformaService.SaveProformaMaterials(data, this.user.employeeid)
		.subscribe(
			response => this.setUpdateSuccess(),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setUpdateSuccess(){
		AlertMessage.setSuccessMessage();
	}

	deleteApprovedBlockList(){
		AlertMessage.clear();

		if(Library.isNullOrEmpty(this.SelectedBlockListCode) || this.SelectedBlockListCode == '0') return;		
		if(!Library.isNullOrEmpty(this.ApprovalNumber)) return;

		this.proformaService.deleteProformaBlockList(this.SelectedBlockListCode)
		.subscribe(
			response => {
				AlertMessage.setDeleteSuccess();
				setTimeout(() => {
					AlertMessage.clear();
					this.ProformaBlockList = [];
					this.BlockListMaterials = [];		
					this.ProformaMaterials = [];		
					this.getBlockListWaitingForApproval();
				}, 1000);
			},
			error => AlertMessage.setErrorMessage(error)
		);
	}


	// BLOCK LIST LEDGER
	getBlockListLedger(material: any){
		this.selectedMaterialForLedger = material;
		this.proformaService.getBlockListLedger(this.selectedMaterialForLedger.MaterialCode)
		.subscribe(
			data => this.setBlockListLedger(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}

	setBlockListLedger(data){
		data.map(item => item['FinancialYear'] = (moment(item['FinancialYearStart']).format('YYYY') + ' - ' + moment(item['FinancialYearEnd']).format('YYYY')));
		this.BlockListLedger = data;
	}



	

	// generate financial years
	generateFinancialYears() {
		this.CurrentFinancialYear = moment().subtract(1, 'year').format('YYYY') + '-' + moment().format('YYYY');
		for (let i = 0; i < 10; i++) {
			this.FinancialYearList.push({
				'FinancialYear': moment().add(i, 'year').format('YYYY') + '-' + moment().add(i + 1, 'year').format('YYYY')
			});
		}
		this.getCurrencyList();
	}

	// Currency List
	getCurrencyList() {
		this.billService.getCurrencyList()
		.subscribe( 
			data => { this.CurrencyList = (data); this.loadEmployees('pmd'); }, 
			error => AlertMessage.setErrorMessage(error) 
		);
	}

	// PMD Employees
	loadEmployees(searchText: string) {
		this.userService.searchEmployee(searchText)
		.subscribe( 
			data => { this.PMDEmployeeList = (data);  this.getProformaInvitations(this.proformaReceiveStatus.received); }, 
			error => AlertMessage.setErrorMessage(error)
		);
	}

	
	// Others
	IsNewData(ApprovedOn: string) { return Library.isNewData(ApprovedOn); }

	// sort
	sortData(Data: any[], fieldName: string){ Data = Library.sortArray(Data, fieldName); }

	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) { Common.setReferenceModule(ModuleName, RefCode); }

}




interface BlockListEntry {
	BlockListCode: string,
	ReferenceCode: string,
	SubmissionDate: string,
	FinancialYear: string,
	FinancialYearStart: string,
	FinancialYearEnd: string,
	ProductExecutiveID: string,
	ProductExecutiveName: string,
}

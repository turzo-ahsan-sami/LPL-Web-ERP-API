import { Component, OnInit} from '@angular/core';
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";


//Service
import { UserService } from '../../../services/user.service';
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
import { ProductService } from '../../../services/product.service';


//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $: any;
declare var moment: any;


@Component({
	templateUrl: 'ProductionSchedule.html'
})
export class ProductionSchedule implements OnInit {

	hasEditAuth: boolean = false;

	user: any;

	ScheduleID: string = "";
	ScheduleCode: string = "";
	ScheduleMonth: string = "";
	ScheduleStartDate: string = "";
	ScheduleEndDate: string = "";
	ScheduleRemarks: string = "";

	productionScheduleDetails: any[] = [];

	isProductionScheduleList: boolean = false;
	productionScheduleList: any[] = [];
	isNewSchedule: boolean = false;

	currentYear: string = moment().format('YYYY');
	currentMonth: string = moment().format('MMMM');
	scheduleStartDate: string = moment().format(Common.SQLDateFormat);
	scheduleEndDate: string = moment().add(7, 'days').format(Common.SQLDateFormat);
	newScheduleRemarks: string = "";


	yearNumber: number[] = Array(4).fill(0).map((x, i) => i);
	years: any[] = [];
	selectedYear: any = "";
	monthNumber: number[] = Array(12).fill(0).map((x, i) => i);
	months: any[] = moment.monthsShort();
	monthNames: any[] = [];
	selectedMonth: any = "";
	selectedMonthNo: number = 0;

	PSRequiredBatchGeneral: number = 0;
	PSRequiredBatchCepha: number = 0;
	PSRequiredBatchALL: number = 0;
	PSRequiredBatch: number = 0;
	PSTotalBatchQualify: number = 0;
	PSTotalBatch: number = 0;
	PSTotalBatchCreated: number = 0;
	PSTotalBatchPending: number = 0;

	productMaterialDetails: any[] = [];


	isMaterialDetailsPanel: boolean = false;
	materialDetails: any[] = [];
	ProductName: string;
	ProductID: string;
	MaterialName: string;
	MaterialCode: string;
	FreeStock: number;
	QuarantineQuantity: number;
	RequisitionQuantity: number;
	BookingQuantity: number;
	ActualFreeStock: number;

	productTotalMonth1: number = 0;
	productTotalMonth2: number = 0;
	productTotalMonth3: number = 0;
	productTotalMonth4: number = 0;
	productTotalMonth5: number = 0;
	productTotalMonth6: number = 0;

	productbatchQtyMonth1: number = 0;
	productbatchQtyMonth2: number = 0;
	productbatchQtyMonth3: number = 0;
	productbatchQtyMonth4: number = 0;
	productbatchQtyMonth5: number = 0;
	productbatchQtyMonth6: number = 0;

	productMonthBatchTotal: number = 0;
	productMonthGrandTotal1: number = 0;
	productMonthGrandTotal2: number = 0;

	isNegativeMaterial: boolean = false;
	isNoRequisitionMaterial: boolean = false;
	isLessRequisitionMaterial: boolean = false;

	isNewRequisition: boolean = false;

	FilterSection: number = -1;
	FilterValue: string = "";

	todayDate: string = "";
	totalMonths: number = 0;
	twoMonthAgoMonthName: string = "";
	lastMonthName: string = "";

	isProductTab: boolean = true;
	isMaterialTab: boolean = false;

	products: any[];
	materialTypes: any[] = [];
	materialCategories: any[] = [];

	shortageMaterials: any[] = [];
	AllShortageMaterials: any[] = [];

	searchByMaterialCode: string = "";

	showFilter: boolean = false;
	filterCategoryName: string = "";
	filterMaterialType: string = "";
	filterSourceType: number = 0;

	MonthNames: string[] = [];

	today: string = moment().format(Common.SQLDateFormat);

	tempproducts: any[];
	productionLocation: string = "";

	productPriority: string = "";
	productPriorityList: any[] = [];

	MPSList: any[] = [];
	selectedMPS: string = "";
	selectedMPSID: string = "";

	isReportMonth: boolean = true;

	subReportName: string = "";
	ProfileMaterial: any = null;

	totalRequisitionQuantity: number = 0;
	totalBookingQuantity: number = 0;
	totalQuarantineQuantity: number = 0;
	totalAvailableQty: number = 0;

	TotalRequiredQuantity: number = 0;

	productBatchsStatus: boolean;
	productBatchs: any[];

	isBatchStatusBottomPanel: boolean = false;

	isInProgressBatchDetails: boolean = false;
	inProgressBatchDetails: any[] = [];

	isBatchCreatedDetails: boolean = false;
	BatchCreatedDetails: any[] = [];


	// Update Production Schedule
	selectedProductionSchedule: any = null;


	// Add Product
	isAddProductScreen: boolean = false;
	ProductList: any[] = [];
	searchProduct: string = "";



	constructor(private authGuard: AuthGuard, private planningService: ProductionPlanningService, private userService: UserService, private productService:ProductService) { }

	ngOnInit() {
		AlertMessage.init();
		
		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		if (this.user['employeeid'] == 'LPL03654' || this.user['employeeid'] == 'LPL00243' || this.user['employeeid'] == 'LPL03791' || this.user['employeeid'] == 'LPL02306' || this.user['department'] == 'Information Technology') this.hasEditAuth = true;
		else this.hasEditAuth = false;


		var yearfirstdate = moment().startOf('year');
		for (var x = 1; x <= 12; x++) this.monthNames[x] = [
			moment(yearfirstdate).add(x - 1, 'months').format('MMM')
		];

		for (var x = 0; x < 4; x++) {
			this.years[x] = moment().add(x, 'years').format('YYYY');
		}


		for (var x = 0; x < 6; x++)	this.MonthNames[x] = moment().add(x, 'month').format();


		this.selectedYear = this.years[0];
		this.selectedMonth = moment().format('MMM');
		this.selectedMPS = "";


		this.loadProductionScheduleList();
		this.getProductionScheduleDetails(0);
	}


	getProductionScheduleList() {
		this.isProductionScheduleList = true;
		this.isNewSchedule = false;
		this.selectedProductionSchedule = null;

		this.planningService.getProductionScheduleList()
		.subscribe(
			data => this.setProductionScheduleList(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setProductionScheduleList(data) {
		this.ScheduleCode = data[0]['ScheduleCode'];
		this.productionScheduleList = data;
	}


	loadProductionScheduleList() {
		this.planningService.getProductionScheduleList()
		.subscribe(
			data => this.saveProductionScheduleList(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	saveProductionScheduleList(data) {
		this.ScheduleCode = data[0]['ScheduleCode'];
		this.ScheduleID = data[0].ID;
		this.ScheduleMonth = this.monthNames[data[0].MonthNo] + ", " + data[0].YearNo;
		this.ScheduleStartDate = data[0].ScheduleStartDate;
		this.ScheduleEndDate = data[0].ScheduleEndDate;
		this.ScheduleRemarks = data[0].Remarks;

		var today = moment().format('MMM');
		if (today == this.monthNames[data[0].MonthNo]) this.isReportMonth = true;
		else this.isReportMonth = false;
	}


	loadProductionScheduleDetails(schedule) {
		this.ScheduleID = schedule.ID;
		this.ScheduleCode = schedule.ScheduleCode;
		this.ScheduleMonth = this.monthNames[schedule.MonthNo] + ", " + schedule.YearNo;
		this.ScheduleStartDate = schedule.ScheduleStartDate;
		this.ScheduleEndDate = schedule.ScheduleEndDate;
		this.ScheduleRemarks = schedule.Remarks;

		var today = moment().format('MMM');
		if (today == this.monthNames[schedule.MonthNo]) this.isReportMonth = true;
		else this.isReportMonth = false;

		this.getProductionScheduleDetails(this.ScheduleID);
	}



	getProductionScheduleDetails(scheduleid) {

		this.isProductionScheduleList = false;

		this.planningService.getProductionScheduleDetails(scheduleid)
		.subscribe(
			data => this.setProductionScheduleDetails(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setProductionScheduleDetails(data) {
		
		this.productionScheduleDetails = data;

		this.PSRequiredBatch = 0;
		this.PSTotalBatchQualify = 0;
		this.PSTotalBatch = 0;
		this.PSTotalBatchCreated = 0;
		this.PSTotalBatchPending = 0;
		for (var x = 0; x < this.productionScheduleDetails.length; x++) 
		{

			this.productionScheduleDetails[x].IsOpen = false;
			this.productionScheduleDetails[x]['TotalBatchPending'] = Library.valueInt(this.productionScheduleDetails[x]['TotalBatch']) - Library.valueInt(this.productionScheduleDetails[x]['TotalBatchCreated']);

			// eliminating negative value
			if(this.productionScheduleDetails[x]['TotalBatchPending'] < 0) this.productionScheduleDetails[x]['TotalBatchPending'] = 0;

			this.PSRequiredBatch += Library.valueInt(this.productionScheduleDetails[x]['RequiredBatch']);
			this.PSTotalBatchQualify += Library.valueInt(this.productionScheduleDetails[x]['TotalBatchQualify']);
			this.PSTotalBatch += Library.valueInt(this.productionScheduleDetails[x]['TotalBatch']);


			this.PSTotalBatchCreated += Library.valueInt(this.productionScheduleDetails[x]['TotalBatchCreated']);
			this.PSTotalBatchPending += Library.valueInt(this.productionScheduleDetails[x]['TotalBatchPending']);

		}


		// this.productionScheduleDetails.forEach(item => console.log(item['TotalBatchPending']))

		this.tempproducts = JSON.parse(JSON.stringify(this.productionScheduleDetails));

		this.getTotalBatchForProductionLocation();

		this.getProductPriorityList();		
	}


	getTotalBatchForProductionLocation() {
		this.PSRequiredBatchGeneral = 0;
		this.PSRequiredBatchCepha = 0;
		this.PSRequiredBatchALL = 0;

		for (var x = 0; x < this.productionScheduleDetails.length; x++) 
		{
			if (this.productionScheduleDetails[x]['ProductionLocation'] == 'General') this.PSRequiredBatchGeneral += Library.valueInt(this.productionScheduleDetails[x]['TotalBatch']);
			else if (this.productionScheduleDetails[x]['ProductionLocation'] == 'Cepha') this.PSRequiredBatchCepha += Library.valueInt(this.productionScheduleDetails[x]['TotalBatch']);
		}
		this.PSRequiredBatchALL = Library.valueInt(this.PSRequiredBatchGeneral) + Library.valueInt(this.PSRequiredBatchCepha);
	}


	getTotalBatch(index) {

		if (this.productionScheduleDetails[index].TotalBatch > this.productionScheduleDetails[index].RequiredBatch) {
			this.productionScheduleDetails[index].TotalBatch = this.productionScheduleDetails[index].RequiredBatch;
		}

		this.PSTotalBatch = 0;
		for (var x = 0; x < this.productionScheduleDetails.length; x++) {
			this.PSTotalBatch += Library.valueInt(this.productionScheduleDetails[x]['TotalBatch']);
		}

		this.getTotalBatchForProductionLocation();
	}


	getProductPriorityList(){
		this.productService.getProductPriorityList()
		.subscribe(
			data => this.setProductPriorityList(data),
			error => AlertMessage.setErrorMessage(error)
		);			
	}


	setProductPriorityList(data){
		
		this.productPriorityList = data;

		for(var x=0; x<this.productPriorityList.length; x++)
		{
			this.productPriorityList[x]['totalProducts'] = 0;
		}

		for(var x=0; x<this.productPriorityList.length; x++)
		{
			for(var y=0; y<this.productionScheduleDetails.length; y++)
			{
				if(this.productPriorityList[x]['ProductPriorityCode'] == this.productionScheduleDetails[y]['ProductPriorityCode']){
					this.productPriorityList[x]['totalProducts'] += Library.valueInt(this.productionScheduleDetails[y]['TotalBatch']);
				}
			}
		}
	}



	copyReqBatch() {
		this.PSTotalBatch = 0;
		for (var x = 0; x < this.productionScheduleDetails.length; x++) {
			this.productionScheduleDetails[x].TotalBatch = this.productionScheduleDetails[x].RequiredBatch;
			this.PSTotalBatch += Library.valueInt(this.productionScheduleDetails[x]['TotalBatch']);
		}

		this.getTotalBatchForProductionLocation();
	}

	clear(param: string) {

		if (param == 'totalbatch') {
			this.PSTotalBatch = 0;
			for (var x = 0; x < this.productionScheduleDetails.length; x++) {
				this.productionScheduleDetails[x].TotalBatch = 0;
				this.PSTotalBatch += Library.valueInt(this.productionScheduleDetails[x]['TotalBatch']);
			}
		}
		else if (param == 'priority') {
			for (var x = 0; x < this.productionScheduleDetails.length; x++) {
				this.productionScheduleDetails[x].BatchPriority = '';
			}
		}

		this.getTotalBatchForProductionLocation();
	}


	saveTotalBatch() {

		var log: {
			ProductID: string,
			TotalBatch: number,
			BatchPriority: number,
			Remarks: string;
		}[] = [];

		for (var x = 0; x < this.productionScheduleDetails.length; x++) {
			if (this.productionScheduleDetails[x].TotalBatch != "" && this.productionScheduleDetails[x].TotalBatch != null) {
				var item = {
					ProductID: this.productionScheduleDetails[x].ProductID,
					TotalBatch: this.productionScheduleDetails[x].TotalBatch,
					BatchPriority: this.productionScheduleDetails[x].BatchPriority,
					Remarks: this.productionScheduleDetails[x].Remarks
				};
				log.push(item);
			}
		}

		var data = Library.encode(log);

		this.planningService.saveProductScheduleTotalBatch(this.ScheduleID, data, this.user['employeeid'])
		.subscribe(
			response => this.saveProductScheduleTotalBatch(response),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	saveProductScheduleTotalBatch(response: any) {
		AlertMessage.setUpdateSuccess(response);
		setTimeout(() => {
			AlertMessage.clear();
			this.loadProductionScheduleList();
			this.getProductionScheduleDetails(0);
		}, 100);
	}





	NewSchedule() {
		this.isProductionScheduleList = false;
				
		var today = moment().format(Common.SQLDateFormat);
		var startofmonth = moment().startOf('month').format(Common.SQLDateFormat);
		var middleofmonth = moment().startOf('month').add(15, 'days').format(Common.SQLDateFormat);
		var endofmonth = moment().endOf('month').format(Common.SQLDateFormat);

		(today < middleofmonth) ? this.scheduleStartDate = startofmonth : this.scheduleStartDate = middleofmonth;
		(today < middleofmonth) ? this.scheduleEndDate = middleofmonth : this.scheduleEndDate = endofmonth;

		this.isNewSchedule = true;

		this.getMPSList();

		setTimeout("setJQueryDatePicker()", 100);
	}

	changeSelectedMonthYear(){
		this.selectedMonth = moment(this.scheduleStartDate).format('MMM');
		this.selectedYear = moment(this.scheduleStartDate).format('YYYY');
	}

	saveNewSchedule() {

		AlertMessage.init();

		// this.scheduleStartDate = Library.getDatePart($('#datepicker').val(), 0);
		// this.scheduleEndDate = Library.getDatePart($('#datepicker2').val(), 0);
		// setTimeout("setJQueryDatePicker()", 100);

		for (var x = 0; x < this.months.length; x++) {
			if (this.selectedMonth == this.months[x])
				this.selectedMonthNo = x + 1;
		}

		if ( Library.isNullOrEmpty(this.selectedMPSID)) {
			AlertMessage.Warning = "Please Select MPS";
			return;
		}
		else {
			this.planningService.saveProductionScheduleList(this.scheduleStartDate, this.scheduleEndDate, this.selectedMPSID, this.newScheduleRemarks, this.user['employeeid'])
			.subscribe(
				response => this.saveNewScheduleSuccess(response),
				error => AlertMessage.setErrorMessage(error)
			);
		}

	}



	saveNewScheduleSuccess(response: any) {

		AlertMessage.setSuccessMessage(response);
		this.isNewSchedule = false;
		this.isProductionScheduleList = false;
		this.selectedMPS = "";
		this.selectedMPSID = "";

		setTimeout(() => {
			AlertMessage.clear();
			this.loadProductionScheduleList();
			this.getProductionScheduleDetails(0);
		}, 100);

	}


	sortProductionScheduleDetails(filedName: string) {
		this.productionScheduleDetails = Library.sortArray(this.productionScheduleDetails, filedName);
	}




	showProductWiseScheduleDetails(index) {
		this.productMaterialDetails = [];
		this.materialDetails = [];

		this.ProductName = this.productionScheduleDetails[index]['ProductName'];
		this.ProductID = this.productionScheduleDetails[index]['ProductID'];

		for (let i = 0; i < this.productionScheduleDetails.length; i++) {
			if (i == index) continue;
			else this.productionScheduleDetails[i].IsOpen = false;
		}

		this.productionScheduleDetails[index].IsOpen = !this.productionScheduleDetails[index].IsOpen;

		if (this.productionScheduleDetails[index].IsOpen) {
			this.planningService.getProductWiseScheduleDetails(this.productionScheduleDetails[index].ProductID)
			.subscribe(
				data => this.setProductWiseScheduleDetails(data),
				error => AlertMessage.setErrorMessage(error)
			);
		}
	}

	setProductWiseScheduleDetails(data) {
		this.productMaterialDetails = data;
		for (var x = 0; x < this.productMaterialDetails.length; x++) {
			if (this.productMaterialDetails[x]['TotalBatchQualify'] == 99999) this.productMaterialDetails[x]['TotalBatchQualify'] = "";

			this.productMaterialDetails[x]['ActualQuantity'] = Library.valueDouble(this.productMaterialDetails[x]['FreeStockQuantity']) + Library.valueDouble(this.productMaterialDetails[x]['QuarantineQuantity']) - Library.valueDouble(this.productMaterialDetails[x]['BookingQuantity']);
		}
	}



	showMaterialDetails(item, index) {
		this.materialDetails = [];

		for (let i = 0; i < this.productMaterialDetails.length; i++) {
			if (i == index) continue;
			else this.productMaterialDetails[i].IsSelected = false;
		}

		this.productMaterialDetails[index].IsSelected = !this.productMaterialDetails[index].IsSelected;

		this.MaterialName = item.MaterialName;
		this.MaterialCode = item.MaterialCode;
		this.FreeStock = item.FreeStock;
		this.QuarantineQuantity = item.QuarantineQuantity;
		this.RequisitionQuantity = item.RequisitionQuantity;
		this.BookingQuantity = item.BookingQuantity;
		this.ActualFreeStock = Library.valueDouble(item.FreeStock) + Library.valueDouble(item.QuarantineQuantity) - Library.valueDouble(item.BookingQuantity);

		this.planningService.getMaterialShortageDetails(item.MaterialCode)
		.subscribe(
			data => this.setMaterialShortageDetails(data),
			error => AlertMessage.setErrorMessage(error)
		);

	}


	setMaterialShortageDetails(data) {

		this.materialDetails = data;

		for (let x = 0; x < this.materialDetails.length; x++) {

			this.materialDetails[x]['Month1Total'] = 0.0;
			this.materialDetails[x]['Month2Total'] = 0.0;
			this.materialDetails[x]['Month3Total'] = 0.0;
			this.materialDetails[x]['Month4Total'] = 0.0;
			this.materialDetails[x]['Month5Total'] = 0.0;
			this.materialDetails[x]['Month6Total'] = 0.0;

			this.materialDetails[x]['batchTotal'] = 0;
			this.materialDetails[x]['productTotal'] = 0;
		}

		this.productMonthGrandTotal1 = 0;
		this.productMonthBatchTotal = 0;
		for (let x = 0; x < this.materialDetails.length; x++) {

			this.materialDetails[x].Month1Total = Library.valueDouble(Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x].Month1BatchQuantity));
			this.materialDetails[x].Month2Total = Library.valueDouble(Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x].Month2BatchQuantity));
			this.materialDetails[x].Month3Total = Library.valueDouble(Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x].Month3BatchQuantity));
			this.materialDetails[x].Month4Total = Library.valueDouble(Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x].Month4BatchQuantity));
			this.materialDetails[x].Month5Total = Library.valueDouble(Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x].Month5BatchQuantity));
			this.materialDetails[x].Month6Total = Library.valueDouble(Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x].Month6BatchQuantity));

			let tempproductTotal = this.materialDetails[x].Month1Total
				+ this.materialDetails[x].Month2Total
				+ this.materialDetails[x].Month3Total
				+ this.materialDetails[x].Month4Total
				+ this.materialDetails[x].Month5Total
				+ this.materialDetails[x].Month6Total;
			this.materialDetails[x]['productTotal'] = tempproductTotal;
			this.productMonthGrandTotal1 += tempproductTotal;

			let tempbatchTotal = Library.valueInt(this.materialDetails[x].Month1BatchQuantity)
				+ Library.valueInt(this.materialDetails[x].Month2BatchQuantity)
				+ Library.valueInt(this.materialDetails[x].Month3BatchQuantity)
				+ Library.valueInt(this.materialDetails[x].Month4BatchQuantity)
				+ Library.valueInt(this.materialDetails[x].Month5BatchQuantity)
				+ Library.valueInt(this.materialDetails[x].Month6BatchQuantity);
			this.materialDetails[x]['batchTotal'] = tempbatchTotal;
			this.productMonthBatchTotal += tempbatchTotal;

		}


		this.productTotalMonth1 = 0;
		this.productTotalMonth2 = 0;
		this.productTotalMonth3 = 0;
		this.productTotalMonth4 = 0;
		this.productTotalMonth5 = 0;
		this.productTotalMonth6 = 0;

		this.productbatchQtyMonth1 = 0;
		this.productbatchQtyMonth2 = 0;
		this.productbatchQtyMonth3 = 0;
		this.productbatchQtyMonth4 = 0;
		this.productbatchQtyMonth5 = 0;
		this.productbatchQtyMonth6 = 0;

		for (let x = 0; x < this.materialDetails.length; x++) {
			this.productTotalMonth1 += this.materialDetails[x].Month1BatchQuantity;
			this.productTotalMonth2 += this.materialDetails[x].Month2BatchQuantity;
			this.productTotalMonth3 += this.materialDetails[x].Month3BatchQuantity;
			this.productTotalMonth4 += this.materialDetails[x].Month4BatchQuantity;
			this.productTotalMonth5 += this.materialDetails[x].Month5BatchQuantity;
			this.productTotalMonth6 += this.materialDetails[x].Month6BatchQuantity;

			this.productbatchQtyMonth1 += this.materialDetails[x].Month1Total;
			this.productbatchQtyMonth2 += this.materialDetails[x].Month2Total;
			this.productbatchQtyMonth3 += this.materialDetails[x].Month3Total;
			this.productbatchQtyMonth4 += this.materialDetails[x].Month4Total;
			this.productbatchQtyMonth5 += this.materialDetails[x].Month5Total;
			this.productbatchQtyMonth6 += this.materialDetails[x].Month6Total;
		}

		this.productMonthGrandTotal2 = this.productbatchQtyMonth1
										+ this.productbatchQtyMonth2
										+ this.productbatchQtyMonth3
										+ this.productbatchQtyMonth4
										+ this.productbatchQtyMonth5
										+ this.productbatchQtyMonth6;

	}




	getShortQuantity(BatchRequireQuantity, ActualQuantity) {
		return Math.abs(Library.valueDouble(BatchRequireQuantity) - Math.abs(Library.valueDouble(ActualQuantity)));
	}



	//// Production Location

	setProductionLocation(productionLocation){

		if(this.productionLocation != productionLocation) this.productionLocation = productionLocation;
		else if(this.productionLocation == productionLocation) this.productionLocation = "";

		this.filterProducts();		
	}

	//// Product Category 

	setProductPriority(productPriority){

		if(this.productPriority != productPriority) this.productPriority = productPriority;
		else if(this.productPriority == productPriority) this.productPriority = "";

		this.filterProducts();
	}


	filterProducts(){

		this.productionScheduleDetails = JSON.parse(JSON.stringify(this.tempproducts));
		
		// location wise filter
		if(this.productionLocation != ""){
			if(this.productionLocation == 'General') {
				this.productionScheduleDetails = JSON.parse(JSON.stringify(this.productionScheduleDetails.filter(r=> r.ProductionLocation == "General")));
			}
			else if(this.productionLocation == 'Cepha') {
				this.productionScheduleDetails = JSON.parse(JSON.stringify(this.productionScheduleDetails.filter(r=> r.ProductionLocation == "Cepha")));
			}
			else if(this.productionLocation == 'New') {
				this.productionScheduleDetails = JSON.parse(JSON.stringify(this.productionScheduleDetails.filter(r=> r.SalesUptoQty == null && r.LastMonthSalesQty == null && r.TwoMonthsAgoSalesQty == null)));
			}
		}

		// priority wise filter
		if(this.productPriority != ""){
			this.productionScheduleDetails = JSON.parse(JSON.stringify(this.productionScheduleDetails.filter(r=> r.ProductPriorityCode == this.productPriority)));
		}


		this.PSRequiredBatch = 0;
		this.PSTotalBatchQualify = 0;
		this.PSTotalBatch = 0;
		this.PSTotalBatchCreated = 0;
		this.PSTotalBatchPending = 0;
		for (var x = 0; x < this.productionScheduleDetails.length; x++) 
		{
			this.PSRequiredBatch += Library.valueInt(this.productionScheduleDetails[x]['RequiredBatch']);
			this.PSTotalBatchQualify += Library.valueInt(this.productionScheduleDetails[x]['TotalBatchQualify']);
			this.PSTotalBatch += Library.valueInt(this.productionScheduleDetails[x]['TotalBatch']);
			this.PSTotalBatchCreated += Library.valueInt(this.productionScheduleDetails[x]['TotalBatchCreated']);
			this.PSTotalBatchPending += Library.valueInt(this.productionScheduleDetails[x]['TotalBatchPending']);
		}

	}






	getMPSList() {

		this.planningService.getProductionPlanningSchedule()
		.subscribe(
			data => this.setMPSDetails(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setMPSDetails(data) {
		this.MPSList = data;
		setTimeout("initJS()", 100);
	}

	setMPS(MPSID) {
		this.selectedMPSID = MPSID;
	}






	getMaterialProfile(item) {
		this.subReportName = "";
		this.ProfileMaterial = item;
		setTimeout(() => {this.subReportName = 'MaterialProfile';}, 500);		
	}



	getBookingQtyDetails(item) {
		this.ProfileMaterial = item;
		this.subReportName = "";	
		setTimeout(() => {this.subReportName = 'BookingQtyDetails';}, 500);	
	}


	
	getQuarantineDetails(item) {
		this.ProfileMaterial = item;
		this.subReportName = "";	
		setTimeout(() => {this.subReportName = 'QuarantineDetails';}, 500);	
	}





	// In progress/release batch details

	getProductBatchDetails(ProductID, ProductName, status: string) {

		this.isBatchStatusBottomPanel = true;
		this.isInProgressBatchDetails = false;
		this.ProductName = ProductName;
		this.productBatchs = null;


		// 0: in progress, 1: in release

		if (status == "inProgress") {
			this.productBatchsStatus = true;
			this.planningService.getBatchProgressDetails(ProductID, 0)
			.subscribe(
				response => this.productBatchs = response,
				error => AlertMessage.setErrorMessage(error)
			);
		}

		else if (status == "inRelease") {
			this.productBatchsStatus = false;
			this.planningService.getBatchProgressDetails(ProductID, 1)
			.subscribe(
				response => this.productBatchs = response,
				error => AlertMessage.setErrorMessage(error)
			);
		}
	}



	getInProgressBatchDetails(ProductID: string, ProductName: string) {
		this.isInProgressBatchDetails = true;
		this.isBatchStatusBottomPanel = false;
		this.ProductName = ProductName;
		this.planningService.getInProgressBatchDetails(ProductID, '0')
		.subscribe(
			data => this.inProgressBatchDetails = data,
			error => AlertMessage.setErrorMessage(error)
		);
	}





	getPendingBatch(Item) {
		return Library.valueInt(Item['TotalBatch']) - Library.valueInt(Item['TotalBatchCreated']);
	}


	getBatchCreatedDetails(item) {
		this.ProductID = item.ProductID;
		this.ProductName = item.ProductName;
		this.isBatchCreatedDetails = true;
		this.BatchCreatedDetails = [];

		this.planningService.getBatchCreatedDetails(this.ScheduleCode, item.ProductCode)
		.subscribe(
			data => this.BatchCreatedDetails = data,
			error => AlertMessage.setErrorMessage(error)
		);
	}



	// UPDATE PRODUCTION SCHEDULE
	editProductionSchedule(item: any){
		AlertMessage.init();
		this.selectedProductionSchedule = {
			'ID' : item.ID,
			'MPSID' : item.MPSID,
			'CreatedBy' : item.CreatedBy,
			'CreatedOn' : item.CreatedOn,

			'ScheduleCode' : item.ScheduleCode,
			'ScheduleNo' : item.ScheduleNo,
			'MonthNo' : item.MonthNo,
			'YearNo' : item.YearNo,
			'ScheduleStartDate' : moment(item.ScheduleStartDate).format(Common.SQLDateFormat),
			'ScheduleEndDate' : moment(item.ScheduleEndDate).format(Common.SQLDateFormat),
			'Remarks' : item.Remarks,
		}
	}
	
	
	updateProductionSchedule(){
		AlertMessage.clear();
		console.log(this.selectedProductionSchedule);
		if(Library.isNullOrEmpty(this.selectedProductionSchedule.ScheduleCode)) { AlertMessage.setCustomErrorMessage('Schedule Code can not be empty'); return; }
		if(Library.isNullOrEmpty(this.selectedProductionSchedule.ScheduleNo)) { AlertMessage.setCustomErrorMessage('Schedule No. can not be empty'); return; }
		if(Library.isNullOrEmpty(this.selectedProductionSchedule.MonthNo)) { AlertMessage.setCustomErrorMessage('Month can not be empty'); return; }
		if(Library.isNullOrEmpty(this.selectedProductionSchedule.YearNo)) { AlertMessage.setCustomErrorMessage('Year can not be empty'); return; }

		this.planningService.updateProductionSchedule(this.selectedProductionSchedule, this.user.employeeid)
		.subscribe(
			response => { AlertMessage.setUpdateSuccess(); setTimeout(() => { AlertMessage.clear(); this.getProductionScheduleList(); }, 1000); },
			error => AlertMessage.setErrorMessage(error)
		);
	}


	// Add Product

	getProductList(){
		AlertMessage.clear();
		this.ProductList = [];
		this.productService.getProductList()
		.subscribe( data => this.setProductList(data), error => AlertMessage.setErrorMessage(error) );
	}
	setProductList(data){
		this.ProductList = data;
		this.ProductList.forEach(item => item['BatchNo'] = "");
	}

	saveAddedProducts(){
		AlertMessage.clear();
		var addedProducts = [];
		this.ProductList.forEach(item => {
			if(!Library.isNullOrZero(item['BatchNo'])){
				addedProducts.push({
					'ProductID' : item['ProductID'],
					'BatchNo' : item['BatchNo'],
				});
			}
		});
		console.log(addedProducts, this.ScheduleID, this.ScheduleCode);
		
		var encodedData = Library.encode(addedProducts);

		this.planningService.saveAddedProducts(this.ScheduleID, encodedData, this.user.employeeid)
		.subscribe(
			response => { AlertMessage.setSuccessMessage(); setTimeout(() => { AlertMessage.clear(); this.getProductionScheduleDetails(this.ScheduleID); this.isAddProductScreen = false; }, 1000); },
			error => AlertMessage.setErrorMessage(error)
		);
	}

	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}


}
// End of MAIN CLASS

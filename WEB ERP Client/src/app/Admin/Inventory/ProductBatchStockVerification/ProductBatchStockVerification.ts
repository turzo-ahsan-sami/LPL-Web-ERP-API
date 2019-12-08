import { Component, OnInit } from '@angular/core';

import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";


//Service
import { UserService } from '../../../services/user.service';
import { MaterialService } from "../../../services/material.service";
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
import { ProductService } from "../../../services/product.service";

//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $: any;
declare var moment: any;


@Component({
	templateUrl: 'ProductBatchStockVerification.html'
})


export class ProductBatchStockVerification implements OnInit {

	user: any;

	materialTypes: any[] = [];
	materialCategories: any[] = [];

	showFilter: boolean = false;

	materials: any[] = [];
	filterMaterials: any[] = [];

	materialDetails: any[] = [];
	
	materialName: string = "";
	searchByMaterialCode: string = "";
	
	subReportName: string = "";
	ProfileMaterial: any = null;

	productMonthBatchTotal: number = 0;
	productMonthGrandTotal1: number = 0;
	
	SelectedMaterial: any;
	Months: string[] = new Array<string>(6);
	productTotalMonth: number[] = new Array<number>(6);
	productbatchQtyMonth: number[] = new Array<number>(6);

	
	filterCategoryName: string = "";
	filterMaterialType: string = "";
	filterSourceType: number = 0;


	productTotal : {
		Month1Total: number, 
		Month2Total: number, 
		Month3Total: number, 
		Month4Total: number, 
		Month5Total: number, 
		Month6Total: number, 
		Month1BatchQty: number
		Month2BatchQty: number
		Month3BatchQty: number
		Month4BatchQty: number
		Month5BatchQty: number
		Month6BatchQty: number
	}[] = [];

	// ProductList

	ProductList: any[] = [];
	SelectedProduct: any;

	TAB: string = "";
	numbers: number[] = new Array<number>(10);
	SelectedNumber: number = -1;


	constructor(private authGuard: AuthGuard, private userService: UserService, private productService : ProductService, private planningService: ProductionPlanningService, private materialService: MaterialService, ) { }



	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		for(let n=1; n<=6; n++) this.Months[n-1] = moment().add(n-1, 'months').format('MMM YYYY');

		this.getMaterialTypes();
		this.getMaterialCategories();
		this.getProductList();
	}



	getProductList(){
		
		AlertMessage.clear();

		this.TAB = "Products"

		this.productService.getProductList()
		.subscribe(
			data => this.setProductList(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setProductList(data){
		this.ProductList = data;
		this.ProductList.forEach(function(product){ product['IsSelected'] = false; });
	}

	loadProductDetails(item: any, indx: number){
		this.SelectedProduct = item;
		this.ProductList[indx].IsSelected = !this.ProductList[indx].IsSelected;
	}



	setNumber(number: number){
		this.SelectedNumber = number;
	}



	getProductStockVerification() {

		AlertMessage.clear();

		this.TAB = "Materials";

		this.planningService.getProductStockVerification()
			.subscribe(
				data => this.setProductStockVerification(data),
				error => AlertMessage.setErrorMessage(error)
			);
	}

	setProductStockVerification(data) {
		
		this.materials = data;

		this.materials.forEach(function(item){
			item['ActualStock'] = Common.getActualFreeStock(item.FreeStock, item.QuarantineQuantity, item.BookingQuantity);
			item['ShortQuantity'] = Library.valueDouble(item['ActualStock']) - Library.valueDouble(item['OneBatchRequiredQuantity']);
		});

		this.filterMaterials = Common.jsonData(this.materials);

		setTimeout("initJS()", 100);
	}

	sortArray(filedName: string) {
		this.materials = Library.sortArray(this.materials, filedName);
	}

	getShortForm(SourceType: string) {
		SourceType = SourceType.toLowerCase();
		if (SourceType == "local") return "L";
		else if (SourceType == "import") return "I";
		else return "L/I";
	}


	


	/////// material Details ///////////////////////////////////////////////////////////



	showMaterialDetails(item, indx, search) {

		AlertMessage.clear();

		this.materialDetails = [];
		this.SelectedMaterial = item;

		for (var x = 0; x < this.materials.length; x++) {
			this.materials[x]['IsSelected'] = false;
		}
		this.materials[indx]['IsSelected'] = true;
		
		this.SelectedMaterial['ActualFreeStock'] = Common.getActualFreeStock(this.SelectedMaterial.FreeStock, this.SelectedMaterial.QuarantineQuantity, this.SelectedMaterial.BookingQuantity);

		this.planningService.getMaterialShortageDetails(this.SelectedMaterial.MaterialCode)
			.subscribe(
				data => this.setMaterialShortageDetails(data),
				error => AlertMessage.setErrorMessage(error)
			);


		if (search == 1) setTimeout("manualSearch('tblMaterialShortage','" + this.SelectedMaterial.MaterialCode + "')", 10);
	}


	setMaterialShortageDetails(data) {

		this.materialDetails = data;

		for (let x = 0; x < this.materialDetails.length; x++) 
		{
			for(let n=1; n<=6; n++) this.materialDetails[x][this.getMonthNTotal(n)] = 0.0;	
			this.materialDetails[x]['batchTotal'] = 0;
			this.materialDetails[x]['productTotal'] = 0;
		}

		this.productMonthGrandTotal1 = 0;
		this.productMonthBatchTotal = 0;
		
		for (let x = 0; x < this.materialDetails.length; x++) 
		{

			for(let n=1; n<=6; n++) this.materialDetails[x][this.getMonthNTotal(n)] = Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x][this.getMonthNBatchQuantity(n)]);

			let tempproductTotal = 0;
			for(let n=1; n<=6; n++) tempproductTotal +=  Library.valueDouble(this.materialDetails[x][this.getMonthNTotal(n)]);			
			this.materialDetails[x]['productTotal'] = tempproductTotal;
			this.productMonthGrandTotal1 += tempproductTotal;

			let tempbatchTotal = 0;
			for(let n=1; n<=6; n++) tempbatchTotal += Library.valueDouble(this.materialDetails[x][this.getMonthNBatchQuantity(n)]);				
			this.materialDetails[x]['batchTotal'] = tempbatchTotal;
			this.productMonthBatchTotal += tempbatchTotal;

		}


		for(let n=1; n<=6; n++)
		{
			this.productTotal[this.getproductTotalMonth(n)] = 0;
			this.productTotal[this.getproductbatchQtyMonth(n)] = 0;
		}

		for (let x = 0; x < this.materialDetails.length; x++) 
		{
			for(let n=1; n<=6; n++)
			{
				this.productTotal[this.getproductTotalMonth(n)] +=  Library.valueDouble(this.materialDetails[x][this.getMonthNTotal(n)]);
				this.productTotal[this.getproductbatchQtyMonth(n)] += Library.valueDouble(this.materialDetails[x][this.getMonthNBatchQuantity(n)]);	
			}			
		}

	}



	getMaterialTypes(){
		this.materialService.getMaterialTypes()
		.subscribe(
			data => this.setMaterialTypes(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setMaterialTypes(data){
		this.materialTypes = data;
		for(let item of this.materialTypes) {
			item['IsSelected'] = false;
		}
	}
	
	getMaterialCategories(){
		this.materialService.getMaterialCategories()
		.subscribe(
			data => this.setMaterialCategories(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setMaterialCategories(data){
		this.materialCategories = data;
		for(let item of this.materialCategories) {
			item['IsSelected'] = false;
		}
	}


	showFilterPanel() {
		this.showFilter = !this.showFilter;
	}



	filterBySource(sourceType: number) {
		this.filterSourceType = sourceType;
	}


	setFilter(FilterSection: number, FilterValue: string) {

		
		this.materials = JSON.parse(JSON.stringify(this.filterMaterials));

		// Material Types
		if(FilterSection == 0) this.filterSourceType = Library.valueInt(FilterValue);

		if(this.filterSourceType > 0) {
			let sourceType = "";
			if (this.filterSourceType == 1) sourceType = "Local";
			else if (this.filterSourceType == 2) sourceType = "Import";
			else if (this.filterSourceType == 3) sourceType = "Local/Import";

			this.materials = this.materials.filter(r => r.SourceType == sourceType);
		}


		// Material Types
		if(FilterSection == 1) this.filterMaterialType = FilterValue;

		if(this.filterMaterialType != "") {
			this.materials = this.materials.filter(r => r.ProductTypeName == this.filterMaterialType);
		}

		// Category
		if(FilterSection == 2) this.filterCategoryName = FilterValue;

		if(this.filterCategoryName != "") {
			this.materials = this.materials.filter(r => r.CategoryName == this.filterCategoryName);
		}
	}


	clearSelection() {
		this.filterCategoryName = "";
		this.filterMaterialType = "";
		this.filterSourceType = 0;
		this.materials = JSON.parse(JSON.stringify(this.filterMaterials));
	}



	// Object Property Name for 6 Months
	getMonthNTotal(N: number){ return 'Month'+N.toString()+'Total'; }
	getMonthNBatchQuantity(N: number){ return 'Month'+N.toString()+'BatchQuantity';	}
	getproductTotalMonth(N: number){ return 'ProductMonth'+N.toString()+'Total'; }
	getproductbatchQtyMonth(N: number){ return 'ProductMonth'+N.toString()+'BatchQty'; }







	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}


	






}
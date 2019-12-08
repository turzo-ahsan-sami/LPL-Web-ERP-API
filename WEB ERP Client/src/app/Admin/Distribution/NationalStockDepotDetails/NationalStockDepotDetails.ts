import { Component, OnInit } from "@angular/core";

import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";

//Service
import { UserService } from "../../../services/user.service";
import { DepotService } from "../../../services/depot.service";
import { ProductService } from '../../../services/product.service';
import { ProductionPlanningService } from '../../../services/productionPlanning.service';

//Guard
import { AuthGuard } from "../../../authGuard.guard";

declare var $: any;
declare var moment: any;


@Component({
	templateUrl: 'NationalStockDepotDetails.html'
})


export class NationalStockDepotDetails implements OnInit {
	 
	user: any;

	fromDate: string = moment().startOf('month').format(Common.SQLDateFormat);
	toDate: string = moment().format(Common.SQLDateFormat);
	
	Last3Month: string = moment().subtract(3, 'months').format('MMM,YY') + " - " + moment().endOf('month').subtract(1, 'months').format('MMM,YY');
	currentMonthUpto: string = moment().startOf('month').format('D MMM,YY') + " - " + moment().format('D MMM,YY');
	LastMonth: string = moment().subtract(1, 'months').format('MMM, YY');

	ProductList: any[] = [];
	ProductListFilter: any[] = [];

	AllDepotSalesProduct: any[] = [];
	productPriorityList: any[] = [];

	productPriority: string = "";
	
	selectedProduct: any = null;
	stockStatus: string = "";
	productBatchDetails: any[] = [];
	productQuantityDetails: any[] = [];

	constructor(private userService: UserService, private productService: ProductService, private depotService: DepotService, private authGuard: AuthGuard, private productionPlanningService: ProductionPlanningService) { }

	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.Last3Month = moment().subtract(3, 'months').format('MMM,YY') + " - " + moment().endOf('month').subtract(1, 'months').format('MMM,YY');
		this.currentMonthUpto = moment().startOf('month').format('DD MMM,YY') + " - " + moment().format('DD MMM,YY');
		this.LastMonth = moment().subtract(1, 'months').format('MMM, YY');

		this.getProductPriorityList();
		this.getProductList();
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

		for(var x=0; x<this.productPriorityList.length; x++){
			this.productPriorityList[x]['totalProducts'] = 0;
		}
	}


	getProductList(){
		this.depotService.getDepoSalesProductReport()
		.subscribe(
			data => this.setProductList(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setProductList(data){
		this.ProductList = data;	
		for(let item of this.ProductList) {
			item['IsSelected'] = false;
			item['AllDepotSalesProduct'] = [];
		}

		this.ProductListFilter = JSON.parse(JSON.stringify(this.ProductList));

		for(var x=0; x<this.productPriorityList.length; x++){
			for(let item of this.ProductList){
				if(this.productPriorityList[x]['ProductPriorityCode'] == item['ProductPriorityCode'])
					this.productPriorityList[x]['totalProducts'] += 1;
			}
		}
	}



	getProductSalesAllDepo(item: any, index: number){
		item.IsSelected = !item.IsSelected;
		if(!item.IsSelected) return;

		this.depotService.getProductSalesAllDepo(item.ProductCode)
		.subscribe(
			data => this.setProductSalesAllDepo(index, data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setProductSalesAllDepo(index: number, data){
		
		this.ProductList[index]['totalLast3MonthsAVGSalesQuantity'] = 0;
		this.ProductList[index]['totalLastMonthSalesQuantity'] = 0;
		this.ProductList[index]['totalUpto'] = 0;
		this.ProductList[index]['totalStock'] = 0;
		this.ProductList[index]['transitStock'] = 0;
		this.ProductList[index]['AllDepoStock'] = 0;
		this.ProductList[index]['totalDayCoverSales'] = 0;


		this.ProductList[index]['AllDepotSalesProduct'] = [];

		for(let sale of data){
			this.ProductList[index]['AllDepotSalesProduct'].push({
				'LocationCode' : sale.LocationCode,
				'LocationName' : sale.LocationName,
				'Last3MonthsAVGSalesQuantity' : sale.Last3MonthsAVGSalesQuantity,
				'LastMonthSalesQuantity' : sale.LastMonthSalesQuantity,
				'SalesQuantityUpto' : sale.SalesQuantityUpto,
				'Stock' : sale.Stock,
				'TransitStock' : sale.TransitStock,
				'TotalStock' : sale.TotalStock,
				'DayCoverSales' : sale.DayCoverSales,
			});

			this.ProductList[index]['totalLast3MonthsAVGSalesQuantity'] += Library.valueInt(sale.Last3MonthsAVGSalesQuantity);
			this.ProductList[index]['totalLastMonthSalesQuantity'] += Library.valueInt(sale.LastMonthSalesQuantity);
			this.ProductList[index]['totalUpto'] += Library.valueInt(sale.SalesQuantityUpto);
			this.ProductList[index]['totalStock'] += Library.valueInt(sale.Stock);
			this.ProductList[index]['transitStock'] += Library.valueInt(sale.TransitStock);
			this.ProductList[index]['AllDepoStock'] += Library.valueInt(sale.Stock) + Library.valueInt(sale.TransitStock);
			this.ProductList[index]['totalDayCoverSales'] += Library.valueInt(sale.DayCoverSales);
		}

		setTimeout("scrollToDiv2('divAllDepotSalesProduct"+ index +"',100)", 100);
	}

	printData(i){
		setTimeout("printReportById('divAllDepotSalesProduct"+ i +"','All Depot Sales Product')",500);
	}

	sortData(Data: any[], fieldName: string){
		if(Library.getLength(Data) == 0) return;
		Data = Library.sortArray(Data, fieldName);
	}

	//// Product Category 

	setProductPriority(productPriority : string){

		this.productPriority = productPriority;		
		this.filterProducts();
	}

	filterProducts(){

		this.ProductList = JSON.parse(JSON.stringify(this.ProductListFilter));

		if(Library.isNullOrEmpty(this.productPriority)) return;

		this.ProductList = this.ProductList.filter(item => item.ProductPriorityCode == this.productPriority);	
	}




	getBatchStockDetails(item: any, status: string){

		this.selectedProduct = null;
		this.stockStatus = "";
		this.productBatchDetails = [];
		this.productQuantityDetails = [];

		this.selectedProduct = item;
		this.stockStatus = status;

		if(this.stockStatus == 'Progress'){
			this.productionPlanningService.getBatchProgressDetails(this.selectedProduct.ProductID, 0)
			.subscribe(
				data => this.productBatchDetails = (data),
				error => AlertMessage.setErrorMessage(error)
			);

			this.productionPlanningService.getInProgressBatchDetails(this.selectedProduct.ProductID, '0')
			.subscribe(		
				data => this.productQuantityDetails = (data),
				error => AlertMessage.setErrorMessage(error)
			);
		}
		else if(this.stockStatus == 'Release'){
			this.productionPlanningService.getBatchProgressDetails(this.selectedProduct.ProductID, 1)
			.subscribe(
				data => this.productBatchDetails = (data),
				error => AlertMessage.setErrorMessage(error)
			);
		}
	}



	
	// Shared Component
	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}




}
// end of main class
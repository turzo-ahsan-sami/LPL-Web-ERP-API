import { Component,OnInit } from '@angular/core';


import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";


//Service
import { UserService } from '../../../services/user.service';
import { SalesService } from '../../../services/Sales.service';
import { ProductService } from '../../../services/product.service';
import { SalesSearchService } from '../../../services/salesSearch.service';


//Guard
import { AuthGuard } from '../../../authGuard.guard';

declare var $ :any;
declare var moment: any;



@Component({
	templateUrl: 'ProductSalesAnalysis.html'
})
export class ProductSalesAnalysis implements OnInit {
	
	user: any;


	Products: any[] = [];
	selectedProduct: any;

	DepoSales: any[] = [];

	InProcessQuantity: number = 0;
	InReleaseQuantity: number = 0;
	TotalFreeStock: number = 0;





	constructor
	(
		private authGuard: AuthGuard,private userService: UserService, private productService : ProductService, private salesSearch: SalesSearchService, private salesService: SalesService, 
	) 
	{ }

	ngOnInit() {

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.getProducts();
	}

	getProducts(){
		this.productService.getProductList()
			.subscribe(
				data => this.Products = (data),
				error => AlertMessage.Error = error
			);
	}


	loadProductReport(product: any){
		this.selectedProduct = product;
		

		this.productService.getProductAnalysis(this.selectedProduct)
			.subscribe(
				data => this.setReport(data),
				error => AlertMessage.Error = error
			);	
	}

	setReport(Data){
		console.log(Data);

		this.DepoSales = Data['DepoSales'];
		this.TotalFreeStock = Library.getTotalValue(this.DepoSales, "ClosingQuantity");
		this.InProcessQuantity = Library.valueInt( Data['InRelease'][0]['BatchOutputInProcess']);
		this.InReleaseQuantity = Library.valueInt( Data['InRelease'][0]['BatchInReleaseOutput']);
	}

}
import { Component,OnInit, ViewChild, ElementRef } from '@angular/core';

import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
import { Config } from "../../../config";

//Service
import { UserService } from '../../../services/user.service';
import { ProductService } from "../../../services/product.service";


//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { AuthorizedUser } from '../../../library/AuthorizedUser';


declare var moment: any;

@Component({
	templateUrl: 'ProductSampleInformation.html'
})
export class ProductSampleInformation implements OnInit {

	user: any;
	products: any[];
	printDate: string = moment().format('DD MMM, YY');
	selectedProduct: any = null;
	productMaterialDetails: any[] = [];

	hasMaterialProfileAuth: boolean = false;

	constructor(private authGuard: AuthGuard, private productService: ProductService, private userService: UserService) { }

	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.hasMaterialProfileAuth = AuthorizedUser.isItLogin(this.user) || AuthorizedUser.isPMDDepartment(this.user) || AuthorizedUser.isSupplyChainEmployee(this.user);
		
		this.getProductMapping();
	}


	getProductMapping(){
		this.selectedProduct = null;
		this.productService.getProductMapping()
		.subscribe(
			data => this.setReport(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setReport(data){
		this.products = data;

		for(let item of this.products){
			item['ProductType'] = item['ProductType'].split(' ')[2];
		}

		Common.setGroupRow(this.products, 'BrandName');
	}

	

	IsNewData(TP, ProductType: string){

		if(Library.isNullOrEmpty(TP) && ProductType.toLowerCase() == 'commercial') return true;

		return false;
	}

	// product materials

	loadProductMaterials(item){

		this.productMaterialDetails = [];
		this.selectedProduct = item;

		this.productService.getMaterialList(this.selectedProduct.ProductID)
		.subscribe(
			data => this.setProductMaterials(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setProductMaterials(data){

		this.productMaterialDetails = data;
	}



	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}


}
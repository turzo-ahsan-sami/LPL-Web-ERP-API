import { Component,OnInit, ViewChild, ElementRef } from '@angular/core';

import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
import { Config } from "../../../config";

//Service
import { UserService } from '../../../services/user.service';
import { MaterialService } from "../../../services/material.service";


//Guard
import { AuthGuard } from '../../../authGuard.guard';

declare var moment: any;

@Component({
	templateUrl: 'MaterialStockAnalysis.html'
})
export class MaterialStockAnalysis implements OnInit {

	user: any;
	productMaterialStock: any[] = [];

	constructor(private authGuard: AuthGuard, private materialService: MaterialService, private userService: UserService) { }

	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);
		
		this.getProductMaterialStockAnalysis();
	}


	getProductMaterialStockAnalysis(){
		AlertMessage.clear();

		this.productMaterialStock = [];

		this.materialService.getProductMaterialStockAnalysis()
		.subscribe(
			data => this.productMaterialStock = data,
			error => AlertMessage.setErrorMessage(error)
		)
	}

	// sort
	sortData(Data: any[], fieldName: string){ Data = Library.sortArray(Data, fieldName); }

	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) { Common.setReferenceModule(ModuleName, RefCode); }

}
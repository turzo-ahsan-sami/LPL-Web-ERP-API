import { Component,OnInit } from '@angular/core';

// Library
import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";


//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { MISService } from '../../../services/mis.service';
import { InventoryService } from '../../../services/inventory.service';
import { MaterialService } from '../../../services/material.service';

//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $: any;
declare var moment: any;

@Component({
	templateUrl: 'IntermediateMaterialConversion.html'
})
export class IntermediateMaterialConversion implements OnInit {

	user: any;

	ProductionLocationID: string = "";

	MaterialConversionList: any[] = [];

	MaterialFrom: any[] = [];
	MaterialTo: any[] = [];

	searchMaterialFrom: string = "";
	searchMaterialTo: string = "";

	selectedMaterialCodesFrom: string = "";
	selectedMaterialCodesTo: string = "";

	constructor( private authGuard: AuthGuard, private userService : UserService, private dashboardService : DashboardService, private misService : MISService, private inventoryService : InventoryService, private materialService : MaterialService) { }


	ngOnInit() {

		AlertMessage.init();
		
		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);
		
		this.MaterialConversionList = [];

		this.getIntermediateMaterialConversionList();
	}


	getIntermediateMaterialConversionList(){
		
		this.MaterialConversionList = [];
		
		this.materialService.getIntermediateMaterialConversionList().subscribe(
			data => this.setIntermediateMaterialConversionList(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setIntermediateMaterialConversionList(data){
		
		this.MaterialConversionList = data;
		var productionLocation = "";
		for(var x=0; x<this.MaterialConversionList.length; x++)
		{
			if(this.MaterialConversionList[x]['LocationName'] != productionLocation) productionLocation = this.MaterialConversionList[x]['LocationName'];
			else this.MaterialConversionList[x]['LocationName'] = "";
		}
	}



	createNewMaterialConversion(){
		
		this.ProductionLocationID = "";		
		this.getMaterialList();
	}	


	getMaterialList(){

		this.MaterialFrom = [];
		this.MaterialTo = [];

		this.materialService.getMaterialList("0").subscribe(
			data => this.setMaterialList(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}


	setMaterialList(data){
		
		for(var x=0; x<data.length; x++) data[x]['IsSelected'] = false;

		this.MaterialFrom = JSON.parse(JSON.stringify(data));
		this.MaterialTo = JSON.parse(JSON.stringify(data));
	}


	setProductionLocation(productionLocation: string){
		if(productionLocation == 'Cepha')
			this.ProductionLocationID = '1';
		else if(productionLocation == 'General')
			this.ProductionLocationID = '2';
	}


	selectMaterialsFrom(selectedMaterial: any){

		this.selectedMaterialCodesFrom = "";

		for(var x=0; x<this.MaterialFrom.length; x++)
		{
			if(this.MaterialFrom[x]['MaterialCode'] == selectedMaterial.MaterialCode){
				this.MaterialFrom[x]['IsSelected'] = !this.MaterialFrom[x]['IsSelected'];
			}
		
			if(this.MaterialFrom[x]['IsSelected']){
				this.selectedMaterialCodesFrom += this.MaterialFrom[x]['MaterialCode'] + ";";
			}
		}
	}

	selectMaterialsTo(selectedMaterial: any){

		this.selectedMaterialCodesTo = "";

		for(var x=0; x<this.MaterialTo.length; x++)
		{
			if(this.MaterialTo[x]['MaterialCode'] == selectedMaterial.MaterialCode){
				this.MaterialTo[x]['IsSelected'] = !this.MaterialTo[x]['IsSelected'];
			}

			if(this.MaterialTo[x]['IsSelected']){
				this.selectedMaterialCodesTo += this.MaterialTo[x]['MaterialCode'] + ";";
			}
		}
	}




	saveNewMaterialConversion(){

		AlertMessage.clear();
		
		if(this.selectedMaterialCodesFrom == "" || this.selectedMaterialCodesTo == "" || this.ProductionLocationID == ""){			
			AlertMessage.Warning = "Must Select production Location & Materials From & Materials To";
		}
		else{			
			this.materialService.saveNewMaterialConversion(this.ProductionLocationID, this.selectedMaterialCodesFrom, this.selectedMaterialCodesTo)
			.subscribe(
				res => this.setSaveSuccess(res, "Successfully Saved"),
				error => AlertMessage.setErrorMessage(error)
			);			
		}
	}


	setSaveSuccess(res, message: string){

		AlertMessage.setSuccessMessage();
		setTimeout(() => {
			AlertMessage.clear();			
			this.clearSelection();
			this.getIntermediateMaterialConversionList();		
		}, 2000);
	}


	clearSelection(){
		this.selectedMaterialCodesFrom = "";
		this.selectedMaterialCodesTo = "";
		this.MaterialFrom = [];
		this.MaterialTo = [];
	}


	deleteConvertedMaterials(item:any){

		this.materialService.deleteConvertedMaterials(item.ID)
		.subscribe(
			res => this.setSaveSuccess(res, "Successfully Deleted"),
			error => AlertMessage.setErrorMessage(error)
		);
	}



	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}

		


}
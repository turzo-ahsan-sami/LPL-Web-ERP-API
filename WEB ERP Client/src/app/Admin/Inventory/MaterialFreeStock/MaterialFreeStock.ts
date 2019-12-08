import { Component, OnInit} from '@angular/core';

import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";

//Service
import { UserService } from '../../../services/user.service';
import { InventoryService } from "../../../services/inventory.service";
import { MaterialService } from "../../../services/material.service";

//Guard
import { AuthGuard } from '../../../authGuard.guard';



@Component({
	templateUrl: 'MaterialFreeStock.html'
})


export class MaterialFreeStock implements OnInit {

	user: any;

	materials: any[];
	filteredMaterials: any[];
	AllMaterials: any[];
	AllMaterialsTemp: any[];
	materialName: string = "";

	materialCategories: any[];
	materialTypes: any[];

	minBatchFailed: number = 0;

	requisitionDetails: any[];
	bookingDetails: any[];
	quarantineDetails: any[];
	freeStockGrnDetails: any[];

	showFilter: boolean = false;

	selectedMaterialType: string = "All";
	selectedCategory: string = "All";
	selectedSourceType: string = "All";

	allSourceType: any[] = [];
	allMaterialType: any[] = [];
	allCategory: any[] = [];

	subReportName: string = "";
	ProfileMaterial: any = null;

	constructor(private authGuard: AuthGuard, private materialService: MaterialService, private inventoryService: InventoryService, private userService: UserService) { }

	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.getMaterialTypes();
		this.getMaterialCategories();
		this.getMaterialFreeStock();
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


	getMaterialFreeStock() {

		AlertMessage.clear();

		this.inventoryService.getMaterialStockDetails()
		.subscribe(
			data => this.setMaterialFreeStock(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setMaterialFreeStock(data) {
		this.filteredMaterials = JSON.parse(JSON.stringify(data));
		this.materials = JSON.parse(JSON.stringify(data));
		this.AllMaterials = JSON.parse(JSON.stringify(data));
	}


	sortArray(Data: any[], fieldName: string) {
		Data = Library.sortArray(Data, fieldName);
	}


	showMaterials(material: any, index: number) {
		this.materials[index].IsOpen = !this.materials[index].IsOpen;
	}


	////////////////////////////// Filters ////////////////////////


	displayFilter() {
		this.showFilter = !this.showFilter;
		this.filteredMaterials = JSON.parse(JSON.stringify(this.AllMaterials));
	}


	FilterBySourceType(sourcetype) {
		this.selectedSourceType = sourcetype;
		this.FILTER();
	}


	FilterByMaterialType(materialtype: string, index: number) {

		for(let item of this.materialTypes) {
			item['IsSelected'] = false;
		}

		if (index != -1) this.materialTypes[index]['IsSelected'] = true;

		this.selectedMaterialType = materialtype;

		this.FILTER();
	}

	FilterByCategory(category: string, index: number) {

		for(let item of this.materialCategories) {
			item['IsSelected'] = false;
		}

		if (index != -1) this.materialCategories[index]['IsSelected'] = true;

		this.selectedCategory = category;

		this.FILTER();
	}


	FILTER() {

		this.AllMaterialsTemp = this.AllMaterials;


		if (this.selectedSourceType == 'All' && this.selectedMaterialType == 'All' && this.selectedCategory == 'All') {
			this.filteredMaterials = this.AllMaterialsTemp;
		}

		else if (this.selectedSourceType != 'All' && this.selectedMaterialType == 'All' && this.selectedCategory == 'All') {
			this.filteredMaterials = this.AllMaterialsTemp.filter(r => r.SourceType == this.selectedSourceType);
		}

		else if (this.selectedSourceType == 'All' && this.selectedMaterialType != 'All' && this.selectedCategory == 'All') {
			this.filteredMaterials = this.AllMaterialsTemp.filter(r => r.MaterialType == this.selectedMaterialType);
		}

		else if (this.selectedSourceType == 'All' && this.selectedMaterialType == 'All' && this.selectedCategory != 'All') {
			this.filteredMaterials = this.AllMaterialsTemp.filter(r => r.MaterialCategory == this.selectedCategory);
		}


		else if (this.selectedSourceType != 'All' && this.selectedMaterialType != 'All' && this.selectedCategory == 'All') {
			this.filteredMaterials = this.AllMaterialsTemp.filter(r => (r.SourceType == this.selectedSourceType) && (r.MaterialType == this.selectedMaterialType));
		}

		else if (this.selectedSourceType != 'All' && this.selectedMaterialType == 'All' && this.selectedCategory != 'All') {
			this.filteredMaterials = this.AllMaterialsTemp.filter(r => (r.SourceType == this.selectedSourceType) && (r.MaterialCategory == this.selectedCategory));
		}

		else if (this.selectedSourceType == 'All' && this.selectedMaterialType != 'All' && this.selectedCategory != 'All') {
			this.filteredMaterials = this.AllMaterialsTemp.filter(r => (r.MaterialCategory == this.selectedCategory) && (r.MaterialType == this.selectedMaterialType));
		}


		else if (this.selectedSourceType != 'All' && this.selectedMaterialType != 'All' && this.selectedCategory != 'All') {
			this.filteredMaterials = this.AllMaterialsTemp.filter(r => (r.SourceType == this.selectedSourceType) && (r.MaterialType == this.selectedMaterialType) && (r.MaterialCategory == this.selectedCategory));
		}

		this.materials = this.filteredMaterials;
	}



	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}


}	
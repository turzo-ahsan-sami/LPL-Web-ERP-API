import { Component, OnInit} from '@angular/core';


//Guard
import { AuthGuard } from '../../../authGuard.guard';


// Library
import { Config } from '../../../config';
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
import { AuthorizedUser } from "../../../library/AuthorizedUser";


//Service
import { UserService } from '../../../services/user.service';
import { ProformaService } from "../../../services/proforma.service";


declare var $: any;
declare var moment: any;

@Component({
	templateUrl: 'BlockListMaterialStatus.html'	
})


export class BlockListMaterialStatus implements OnInit {

    user: any;

    selectedMaterial: any = null;
    blocklistMaterialStatus: any[] = [];
    blocklistMaterialStatusDetails: any[] = [];

    FromDate: string = moment().startOf('year').format(Common.SQLDateFormat);

    constructor(private authGuard: AuthGuard, private userService: UserService, private proformaService: ProformaService){}

    ngOnInit(){

        AlertMessage.init();

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);
        
        this.getBlockListMaterialStatus();
    }


    getBlockListMaterialStatus(){
        AlertMessage.clear();
        this.selectedMaterial = null;
        this.blocklistMaterialStatus = [];
        this.blocklistMaterialStatusDetails = [];

        this.proformaService.getBlockListMaterialStatus(this.FromDate)
        .subscribe(
            data => this.setBlockListMaterialStatus(data),
            error => AlertMessage.setErrorMessage(error)
        )
    }


    setBlockListMaterialStatus(data){
        data.forEach(item => {
            item['IsSelected'] = false;
            item['AvailableQuantity'] = this.getAvailableQuantity(item['ApprovedQuantity'], item['LCQuantity']);
        });
        this.blocklistMaterialStatus = data;
    }




    getBlockListMaterialStatusDetails(material: any){
        AlertMessage.clear();

        material['IsSelected'] = !material['IsSelected'];
        if(!material['IsSelected']) return;	
        	
        this.selectedMaterial = material;
        this.proformaService.getBlockListMaterialStatusDetails(this.selectedMaterial.MaterialCode, this.FromDate)
        .subscribe(
            data => this.setBlockListMaterialStatusDetails(material, data),
            error => AlertMessage.setErrorMessage(error)
        )
    }


    setBlockListMaterialStatusDetails(material, data){
        console.log(data);
        // this.blocklistMaterialStatusDetails = data;
        material['blocklistMaterialStatusDetails'] = data;
    }


    getAvailableQuantity(ApprovedQty: any, LCQty: any) { 
        var AvailableQuantity = 0;
        AvailableQuantity = Library.valueDouble(ApprovedQty) - Library.valueDouble(LCQty);
        return AvailableQuantity;
    }


    getMaterialSpecs(material: any){ return Common.getMaterialSpecs(material);}

    sortData(Data:any[], filedName:string){ Data = Library.sortArray(Data, filedName);	}

	IsNewData(Date: string){ return Library.isNewData(Date); }

    printReport(id: string){ setTimeout("printReportById('"+ id +"', 'Material Worksheet')",500); }

	exportReport(id: string){ setTimeout("tableToExcelByID('"+ id +"', 'Material Worksheet')",500); }

    // Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) { Common.setReferenceModule(ModuleName, RefCode); }

}
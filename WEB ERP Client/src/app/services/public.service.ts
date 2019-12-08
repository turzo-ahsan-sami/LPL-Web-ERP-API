import { Injectable } from '@angular/core';
import { MasterService } from './masterService';
import 'rxjs/add/operator/map';


@Injectable()
export class PublicService{


    constructor(private masterService: MasterService) { }
    

    loadVendorQuotations(TOKEN: string){

        return this.masterService.get("inventory/quotation/by/token/" + TOKEN);
    }


    submitVentorQuotationEntry(Token: string, Data: string, Remarks: string){
        return this.masterService.post("inventory/vendor/quotation/receive/save", { Token: Token, Data: Data, Remarks: Remarks });
    }

}
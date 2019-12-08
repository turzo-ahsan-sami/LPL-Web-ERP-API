var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { Library } from "../../library/library";
import { AlertMessage } from "../../library/AlertMessage";
//Service
import { PublicService } from "../../services/public.service";
//Guard
import { AuthGuard } from "../../authGuard.guard";
let VendorQuotationEntry = class VendorQuotationEntry {
    constructor(activatedRoute, authGuard, publicService, sanitizer) {
        this.activatedRoute = activatedRoute;
        this.authGuard = authGuard;
        this.publicService = publicService;
        this.sanitizer = sanitizer;
        this.TOKEN = "";
        this.DataArray = [];
        this.vendorRemarks = "";
        this.vendorTermsAndConditions = "";
        this.activatedRoute.queryParams.subscribe(params => {
            this.TOKEN = params['Token'].trim();
        });
    }
    ngOnInit() {
        this.DataArray = [];
        this.vendorRemarks = "";
        this.vendorTermsAndConditions = "";
        this.getData();
        setTimeout("initJS()", 100);
    }
    getData() {
        if (Library.isNullOrEmpty(this.TOKEN))
            return;
        this.publicService.loadVendorQuotations(this.TOKEN)
            .subscribe(data => this.setData(data), error => AlertMessage.Error = error);
    }
    setData(data) {
        this.DataArray = data;
        for (let item of this.DataArray) {
            item['Quantity'] = Library.valueDouble(item.Quantity);
            item['Rate'] = Library.valueDouble(item.Rate);
        }
        this.calculateAmount();
        setTimeout("initJS()", 100);
    }
    calculateAmount() {
        this.DataArray['TotalAmount'] = 0;
        for (let item of this.DataArray) {
            item.Amount = Library.valueDouble(item.Quantity) * Library.valueDouble(item.Rate);
            this.DataArray['TotalAmount'] += Library.valueDouble(item.Amount);
        }
    }
    submitVendorEntry() {
        var vendorentry = [];
        for (let item of this.DataArray) {
            vendorentry.push({
                RequisitionCode: item['RequisitionCode'],
                MaterialCode: item['MaterialCode'],
                Quantity: item['Quantity'],
                Rate: item['Rate']
            });
        }
        // console.log(vendorentry);
        var Data = Library.encode(vendorentry);
        this.publicService.submitVentorQuotationEntry(this.TOKEN, Data, this.vendorRemarks)
            .subscribe(response => this.setSubmitSuccess(response), error => AlertMessage.setErrorMessage(error));
    }
    setSubmitSuccess(response) {
        AlertMessage.setSuccessMessage(response);
        setTimeout(() => {
            AlertMessage.clear();
        }, 1000);
    }
};
VendorQuotationEntry = __decorate([
    Component({
        templateUrl: 'VendorQuotationEntry.html',
        styles: [`
		
	input[type=number]::-webkit-inner-spin-button, 
		input[type=number]::-webkit-outer-spin-button { 
			-webkit-appearance: none; 
			margin: 0; 
		}

		input[type=number] { 
			-moz-appearance: textfield;
			appearance: textfield;
			margin: 0; 
		}

	`]
    }),
    __metadata("design:paramtypes", [ActivatedRoute, AuthGuard, PublicService, DomSanitizer])
], VendorQuotationEntry);
export { VendorQuotationEntry };
//# sourceMappingURL=VendorQuotationEntry.js.map
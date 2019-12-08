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
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { InventoryService } from "../../../services/inventory.service";
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
import { SupplierService } from "../../../services/supplier.service";
import { RequisitionService } from "../../../services/requisition.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let QuotationInvitation = class QuotationInvitation {
    constructor(authGuard, inventoryService, userService, comparativeStudy, supplierService, requisitionService) {
        this.authGuard = authGuard;
        this.inventoryService = inventoryService;
        this.userService = userService;
        this.comparativeStudy = comparativeStudy;
        this.supplierService = supplierService;
        this.requisitionService = requisitionService;
        this.tabNumber = 1;
        this.MaterialTypes = [];
        this.txtReportDate = "";
        this.LastReceiveDate = "";
        this.isAllSelected = false;
        this.selectAllSupplier = true;
        this.selectAllMaterial = true;
        this.requisitionPendingList = [];
        this.requisitionPendingListFilter = [];
        this.selectedQuotations = "";
        this.selectedSuppliers = "";
        this.MaterialCodes = "";
        this.hasSpecifications = true;
        this.indentorList = [];
        this.QuotationDetails = [];
        this.isOnlyMaterialSelected = false;
        this.isOnlySupplierSelected = false;
        this.subReportName = "";
        this.ProfileMaterial = null;
        this.searchindentors = "";
        this.filterMaterialType = "All Material Types";
        this.searchText = "";
        this.materialSource = "";
        this.ProfileSupplier = null;
        // Requisitions
        this.RequisitionSearchText = "";
        this.InventoryRequisitions = [];
        this.latestRequistions = [];
        // Local
        this.HasQuotationInvitationLocalAuth = false;
        this.HasQuotationInvitationImportAuth = false;
        this.QuotationSource = "";
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.checkUserAuthorization();
    }
    checkUserAuthorization() {
        // if(AuthorizedUser.isItLogin(this.user) || AuthorizedUser.isCommercialManager(this.user)) {
        // 	this.HasQuotationInvitationLocalAuth = true;
        // 	this.HasQuotationInvitationImportAuth = true;
        // 	this.QuotationSource = "Import";
        // }
        // else //if(AuthorizedUser.isCommercialAsistantManager(this.user) || this.user['employeeid']=='LPL02641') 
        // {
        // 	this.HasQuotationInvitationLocalAuth = true;
        // 	this.HasQuotationInvitationImportAuth = false;
        // 	this.QuotationSource = "Local";
        // }
        this.HasQuotationInvitationLocalAuth = true;
        this.HasQuotationInvitationImportAuth = true;
        this.QuotationSource = "Import";
    }
    setQuotationSource(quotationsource) {
        this.QuotationSource = quotationsource;
    }
};
QuotationInvitation = __decorate([
    Component({
        templateUrl: 'QuotationInvitation.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, InventoryService, UserService, ComparativeStudyService, SupplierService, RequisitionService])
], QuotationInvitation);
export { QuotationInvitation };
// End of Main Class
//# sourceMappingURL=QuotationInvitation.js.map
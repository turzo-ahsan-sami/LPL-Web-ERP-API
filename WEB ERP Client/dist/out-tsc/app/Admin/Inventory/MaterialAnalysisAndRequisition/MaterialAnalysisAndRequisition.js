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
import { FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { InventoryService } from "../../../services/inventory.service";
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
import { SharedComponentServiceService } from "../../../services/sharedComponentService.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { Common } from '../../../library/common';
import { RequisitionService } from '../../../services/requisition.service';
let MaterialAnalysisAndRequisition = class MaterialAnalysisAndRequisition {
    constructor(fb, authGuard, userService, router, planningService, inventoryService, sharedService, requisitionService) {
        this.fb = fb;
        this.authGuard = authGuard;
        this.userService = userService;
        this.router = router;
        this.planningService = planningService;
        this.inventoryService = inventoryService;
        this.sharedService = sharedService;
        this.requisitionService = requisitionService;
        this.todayDate = "";
        this.totalMonths = 0;
        this.monthNames = [];
        this.twoMonthAgoMonthName = "";
        this.lastMonthName = "";
        this.selectedYearNo = "";
        this.selectedMonthNo = "";
        this.materialTypes = [];
        this.materialCategories = [];
        this.shortageMaterials = [];
        this.AllShortageMaterials = [];
        this.productMaterialDetails = [];
        this.canceledRequisitions = [];
        this.searchByMaterialCode = "";
        this.showFilter = false;
        this.showNewRequisition = false;
        this.filterCategoryName = "";
        this.filterMaterialType = "";
        this.filterSourceType = 0;
        this.productTotalMonth1 = 0;
        this.productTotalMonth2 = 0;
        this.productTotalMonth3 = 0;
        this.productTotalMonth4 = 0;
        this.productTotalMonth5 = 0;
        this.productTotalMonth6 = 0;
        this.productbatchQtyMonth1 = 0;
        this.productbatchQtyMonth2 = 0;
        this.productbatchQtyMonth3 = 0;
        this.productbatchQtyMonth4 = 0;
        this.productbatchQtyMonth5 = 0;
        this.productbatchQtyMonth6 = 0;
        this.productMonthBatchTotal = 0;
        this.productMonthGrandTotal1 = 0;
        this.productMonthGrandTotal2 = 0;
        this.isMaterialDetailsPanel = false;
        this.materialDetails = [];
        this.isNegativeMaterial = false;
        this.isNoRequisitionMaterial = false;
        this.isLessRequisitionMaterial = false;
        this.FilterSection = -1;
        this.FilterValue = "";
        this.productionLocation = "All";
        this.PSRequiredBatchGeneral = 0;
        this.PSRequiredBatchCepha = 0;
        this.PSRequiredBatchALL = 0;
        this.selectedMonth = "";
        this.newReqList = [];
        this.newReqListTemp = [];
        this.Remarks = "";
        // quotation invitation
        this.txtReportDate = "";
        this.LastReceiveDate = "";
        this.isAllSelected = false;
        this.selectAllSupplier = true;
        this.selectAllMaterial = true;
        this.latestRequistions = [];
        this.selectedQuotations = "";
        this.selectedSuppliers = "";
        this.isRequisitionApproved = false;
        this.selectedRequisitionID = "";
        this.selectedMaterial = "";
        this.subReportName = "";
        this.ProfileMaterial = null;
        this.groupFilterData = [];
        this.IntermediateMaterialDetails = [];
        // Requisitions
        this.RequisitionSearchText = "";
        this.InventoryRequisitions = [];
        this.requisitionSummary = [];
        this.RequirementAnalysis = null;
        this.canCreate = true;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.twoMonthAgoMonthName = Library.getFullMonthName(Library.currentMonthNumber() - 2).substr(0, 3);
        this.lastMonthName = Library.getFullMonthName(Library.currentMonthNumber() - 1).substr(0, 3);
        $('#datepicker').val(moment().subtract(1, 'month').format('L'));
        this.txtReportDate = Library.getDatePart(moment().subtract(1, 'month').format('L'), 0);
        for (var x = 0; x < 6; x++)
            this.monthNames[x] = moment().add(x, 'month').format();
        this.totalMonths = 0;
        this.selectedMonth = this.monthNames[0];
        this.selectedYearNo = moment().format('YYYY');
        this.selectedMonthNo = moment().format('M');
        this.getLatestRequisition();
        //this.selectMaterialReport();
        this.initiateForm();
    }
    initiateForm() {
        this.newRequForm = this.fb.group({
            'remarks': [null, null],
        });
    }
    getProductReport() {
        this.planningService.getProductMonthlyShortageReport()
            .subscribe(data => this.setProductReport(data), error => AlertMessage.setErrorMessage(error));
    }
    setProductReport(data) {
        this.products = data['report'];
        this.tempproducts = data['report'];
        this.PSRequiredBatchGeneral = 0;
        this.PSRequiredBatchCepha = 0;
        this.PSRequiredBatchALL = 0;
        for (var x = 0; x < this.products.length; x++) {
            if (this.products[x]['ProductionLocation'] == 'General')
                this.PSRequiredBatchGeneral += Library.valueInt(this.products[x]['Month1BatchQuantity']);
            else if (this.products[x]['ProductionLocation'] == 'Cepha')
                this.PSRequiredBatchCepha += Library.valueInt(this.products[x]['Month1BatchQuantity']);
        }
        this.PSRequiredBatchALL = Library.valueInt(this.PSRequiredBatchGeneral) + Library.valueInt(this.PSRequiredBatchCepha);
    }
    selectMaterialReport() {
        if (this.AllShortageMaterials.length > 0)
            return;
        this.getProductMaterialMonthlyShortageReport();
    }
    getProductMaterialMonthlyShortageReport() {
        this.AllShortageMaterials = [];
        this.shortageMaterials = [];
        this.planningService.getProductMaterialMonthlyShortageReport(this.selectedYearNo, this.selectedMonthNo)
            .subscribe(data => this.setProductMaterialMonthlyShortageReport(data), error => AlertMessage.setErrorMessage(error));
    }
    setProductMaterialMonthlyShortageReport(data) {
        for (var x = 0; x < data.length; x++) {
            data[x]['IsSelected'] = false;
            // data[x]['ActualFreeStock'] = Common.getActualFreeStock(data[x].FreeStock, data[x].QuarantineQuantity, Library.valueDouble(data[x].BookingQuantity));
            // data[x]['AvailableQuantity'] = Common.getAvailableQuantity(data[x].ActualFreeStock, data[x].TotalBatchRequiredQuantity);
            // data[x]['NewRequisitionQuantity'] = Common.getNewRequisitionQuantity(data[x].ActualFreeStock, data[x].TotalBatchRequiredQuantity, data[x].RequisitionQuantity, data[x].POQuantity, this.getPORemainingQuantity(data[x]));
            if (Library.valueDouble(data[x]['NewRequisitionQuantity']) > 0)
                data[x]['IsSelected'] = true;
        }
        this.shortageMaterials = this.AllShortageMaterials = data;
        console.log(this.shortageMaterials);
    }
    loadDataUptoMonth(i, selecteddate) {
        this.selectedYearNo = moment(selecteddate).format('YYYY');
        this.selectedMonthNo = moment(selecteddate).format('M');
        this.getProductMaterialMonthlyShortageReport();
        this.totalMonths = i;
        this.selectedMonth = this.monthNames[i];
        this.shortageMaterials = JSON.parse(JSON.stringify(this.AllShortageMaterials));
    }
    getMaterialType() {
        this.inventoryService.getMaterialCategories("types").subscribe(data => this.materialTypes = data, error => AlertMessage.setErrorMessage(error));
    }
    getmaterialTypesAndCategories() {
        this.getMaterialType();
        this.inventoryService.getMaterialCategories("categories")
            .subscribe(data => this.materialCategories = data, error => AlertMessage.setErrorMessage(error));
    }
    sortArray(filedName) {
        this.shortageMaterials = Library.sortArray(this.shortageMaterials, filedName);
    }
    getShortForm(SourceType) {
        if (SourceType == null)
            return null;
        SourceType = SourceType.toLowerCase();
        if (SourceType == "local")
            return "L";
        else if (SourceType == "import")
            return "I";
        else
            return "L/I";
    }
    showFilterPanel() {
        this.showFilter = !this.showFilter;
        this.filterCategoryName = "";
        this.filterMaterialType = "";
        this.filterSourceType = 0;
        this.getmaterialTypesAndCategories();
    }
    setFilter(FilterSection, FilterValue) {
        this.FilterSection = FilterSection;
        this.FilterValue = FilterValue;
        this.shortageMaterials = this.AllShortageMaterials;
        this.FilterBySourceMaterialCategory();
    }
    FilterBySourceMaterialCategory() {
        this.newReqList = JSON.parse(JSON.stringify(this.newReqListTemp));
        // Material Types
        if (this.FilterSection == 0)
            this.filterSourceType = Library.valueInt(this.FilterValue);
        if (this.filterSourceType > 0) {
            let sourceType = "";
            if (this.filterSourceType == 1)
                sourceType = "Local";
            else if (this.filterSourceType == 2)
                sourceType = "Import";
            else if (this.filterSourceType == 3)
                sourceType = "Local/Import";
        }
        // Material Types
        if (this.FilterSection == 1)
            this.filterMaterialType = this.FilterValue;
        if (this.filterMaterialType != "") {
            this.shortageMaterials = JSON.parse(JSON.stringify(this.shortageMaterials.filter(r => r.ProductTypeName == this.filterMaterialType)));
        }
        // Category
        if (this.FilterSection == 2)
            this.filterCategoryName = this.FilterValue;
        if (this.filterCategoryName != "") {
            this.shortageMaterials = JSON.parse(JSON.stringify(this.shortageMaterials.filter(r => r.CategoryName == this.filterCategoryName)));
        }
    }
    clearSelection() {
        this.filterCategoryName = "";
        this.filterMaterialType = "";
        this.filterSourceType = 0;
    }
    /////// material Details ///////////////////////////////////////////////////////////
    showMaterialDetails(item, indx, search) {
        this.materialDetails = [];
        if (this.shortageMaterials.length == 0)
            this.shortageMaterials = this.productMaterialDetails;
        for (var x = 0; x < this.shortageMaterials.length; x++) {
            this.shortageMaterials[x]['IsSelected'] = false;
        }
        this.shortageMaterials[indx]['IsSelected'] = true;
        this.isMaterialDetailsPanel = true;
        this.MaterialName = item.MaterialName;
        this.searchByMaterialCode = this.MaterialCode = item.MaterialCode;
        this.FreeStock = item.FreeStock;
        this.QuarantineQuantity = item.QuarantineQuantity;
        this.RequisitionQuantity = item.RequisitionQuantity;
        this.BookingQuantity = item.BookingQuantity;
        this.ActualFreeStock = Library.valueDouble(item.FreeStock) + Library.valueDouble(item.QuarantineQuantity) - Library.valueDouble(item.BookingQuantity);
        this.planningService.getMaterialShortageDetails(item.MaterialCode)
            .subscribe(data => this.setMaterialShortageDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setMaterialShortageDetails(data) {
        this.materialDetails = data;
        for (let x = 0; x < this.materialDetails.length; x++) {
            this.materialDetails[x]['Month1Total'] = 0.0;
            this.materialDetails[x]['Month2Total'] = 0.0;
            this.materialDetails[x]['Month3Total'] = 0.0;
            this.materialDetails[x]['Month4Total'] = 0.0;
            this.materialDetails[x]['Month5Total'] = 0.0;
            this.materialDetails[x]['Month6Total'] = 0.0;
            this.materialDetails[x]['batchTotal'] = 0;
            this.materialDetails[x]['productTotal'] = 0;
        }
        this.productMonthGrandTotal1 = 0;
        this.productMonthBatchTotal = 0;
        for (let x = 0; x < this.materialDetails.length; x++) {
            this.materialDetails[x].Month1Total = Library.valueDouble(Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x].Month1BatchQuantity));
            this.materialDetails[x].Month2Total = Library.valueDouble(Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x].Month2BatchQuantity));
            this.materialDetails[x].Month3Total = Library.valueDouble(Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x].Month3BatchQuantity));
            this.materialDetails[x].Month4Total = Library.valueDouble(Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x].Month4BatchQuantity));
            this.materialDetails[x].Month5Total = Library.valueDouble(Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x].Month5BatchQuantity));
            this.materialDetails[x].Month6Total = Library.valueDouble(Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x].Month6BatchQuantity));
            let tempproductTotal = this.materialDetails[x].Month1Total
                + this.materialDetails[x].Month2Total
                + this.materialDetails[x].Month3Total
                + this.materialDetails[x].Month4Total
                + this.materialDetails[x].Month5Total
                + this.materialDetails[x].Month6Total;
            this.materialDetails[x]['productTotal'] = tempproductTotal;
            this.productMonthGrandTotal1 += tempproductTotal;
            let tempbatchTotal = Library.valueInt(this.materialDetails[x].Month1BatchQuantity)
                + Library.valueInt(this.materialDetails[x].Month2BatchQuantity)
                + Library.valueInt(this.materialDetails[x].Month3BatchQuantity)
                + Library.valueInt(this.materialDetails[x].Month4BatchQuantity)
                + Library.valueInt(this.materialDetails[x].Month5BatchQuantity)
                + Library.valueInt(this.materialDetails[x].Month6BatchQuantity);
            this.materialDetails[x]['batchTotal'] = tempbatchTotal;
            this.productMonthBatchTotal += tempbatchTotal;
        }
        this.productTotalMonth1 = 0;
        this.productTotalMonth2 = 0;
        this.productTotalMonth3 = 0;
        this.productTotalMonth4 = 0;
        this.productTotalMonth5 = 0;
        this.productTotalMonth6 = 0;
        this.productbatchQtyMonth1 = 0;
        this.productbatchQtyMonth2 = 0;
        this.productbatchQtyMonth3 = 0;
        this.productbatchQtyMonth4 = 0;
        this.productbatchQtyMonth5 = 0;
        this.productbatchQtyMonth6 = 0;
        for (let x = 0; x < this.materialDetails.length; x++) {
            this.productTotalMonth1 += this.materialDetails[x].Month1BatchQuantity;
            this.productTotalMonth2 += this.materialDetails[x].Month2BatchQuantity;
            this.productTotalMonth3 += this.materialDetails[x].Month3BatchQuantity;
            this.productTotalMonth4 += this.materialDetails[x].Month4BatchQuantity;
            this.productTotalMonth5 += this.materialDetails[x].Month5BatchQuantity;
            this.productTotalMonth6 += this.materialDetails[x].Month6BatchQuantity;
            this.productbatchQtyMonth1 += this.materialDetails[x].Month1Total;
            this.productbatchQtyMonth2 += this.materialDetails[x].Month2Total;
            this.productbatchQtyMonth3 += this.materialDetails[x].Month3Total;
            this.productbatchQtyMonth4 += this.materialDetails[x].Month4Total;
            this.productbatchQtyMonth5 += this.materialDetails[x].Month5Total;
            this.productbatchQtyMonth6 += this.materialDetails[x].Month6Total;
        }
        this.productMonthGrandTotal2 = this.productbatchQtyMonth1
            + this.productbatchQtyMonth2
            + this.productbatchQtyMonth3
            + this.productbatchQtyMonth4
            + this.productbatchQtyMonth5
            + this.productbatchQtyMonth6;
    }
    getMaterialShortageDetails(index, ProductID) {
        this.productMaterialDetails = [];
        if (this.products[index].IsOpen == false) {
            this.products[index].IsOpen = true;
            this.planningService.getProductMonthlyShortageDetails(ProductID)
                .subscribe(data => this.setMaterialDetails(data), error => AlertMessage.setErrorMessage(error));
        }
        else
            this.products[index].IsOpen = false;
    }
    setMaterialDetails(data) {
        for (var x = 0; x < data.length; x++) {
            data[x]['ActualFreeStock'] = Library.valueDouble(data[x].FreeStock) + Library.valueDouble(data[x].QuarantineQuantity) - Library.valueDouble(data[x].BookingQuantity);
        }
        this.productMaterialDetails = data;
    }
    // NEW Requisition Quantity Calculation Report
    getNewReqQtyCalculation(item) {
        this.RequirementAnalysis = item;
        this.RequirementAnalysis['TotalPipelineQuantity'] = Library.valueDouble(item['RequisitionQuantity']) + Library.valueDouble(item['POQuantity']) + Library.valueDouble(item['PORemainingQuantity']);
    }
    ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    setNewRequisition() {
        this.Remarks = "";
        // for(var x=0; x<this.shortageMaterials.length; x++){
        // 	this.shortageMaterials[x]['OrderDeliveryDate'] = Library.getDatePart(moment().add(7, 'days').format('L'), 0);
        // }
        this.newReqList = Library.setDataFilter(this.shortageMaterials, "IsSelected", true);
        if (this.newReqList.length == 0) {
            AlertMessage.Warning = "Plesae select some materials";
            return;
        }
        this.showNewRequisition = true;
        for (var x = 0; x < this.newReqList.length; x++) {
            if (this.newReqList[x].SourceType == 'Import')
                this.newReqList[x].ModeOfShipment = "Road";
        }
        console.log(this.newReqList);
    }
    setFilteredNewRequisition(data) {
        this.materialTypes = data;
        this.groupFilterData = [];
        for (var x = 0; x < this.materialTypes.length; x++) {
            var items = this.newReqList.filter(m => m.ProductTypeName == this.materialTypes[x].MaterialTypeName);
            var newItem = {
                MaterialTypeCode: this.materialTypes[x].UDID,
                MaterialTypeName: this.materialTypes[x].MaterialTypeName,
                IsSelected: false,
                Items: items,
                Remarks: "",
            };
            this.groupFilterData.push(newItem);
        }
        for (let groupItem of this.groupFilterData) {
            if (groupItem.Items.length > 0) {
                this.changeSelection(groupItem);
                return;
            }
        }
    }
    // Production Location
    setProductionLocation(productionLocation) {
        this.productionLocation = productionLocation;
        if (this.productionLocation == 'All') {
            this.products = JSON.parse(JSON.stringify(this.tempproducts));
        }
        else {
            this.products = JSON.parse(JSON.stringify(this.tempproducts.filter(r => r.ProductionLocation == this.productionLocation)));
        }
    }
    createRequisition() {
        AlertMessage.clear();
        this.canCreate = true;
        var log = [];
        for (var x = 0; x < this.newReqList.length; x++) {
            if (Library.valueDouble(this.newReqList[x]['OrderRequisitionQuantity']) > 0) {
                var item = {
                    MaterialCode: Library.getValue(this.newReqList[x]['MaterialCode']),
                    RequisitionQuantity: this.newReqList[x]['OrderRequisitionQuantity'],
                    VersionNo: Library.getValue(this.newReqList[x]['VersionNo']),
                    MaterialGrade: Library.getValue(this.newReqList[x]['MaterialGrade']),
                    ModeOfShipment: Library.getValue(this.newReqList[x]['ModeOfShipment']),
                    DeliveryDate: moment(this.newReqList[x]['OrderDeliveryDate']).format('MM/DD/YYYY'),
                };
                console.log(item);
                if (!this.hasVersionForMaterial(this.newReqList[x]['MaterialName'], item.VersionNo)) {
                    AlertMessage.Warning = "SAVE FAILD!!! Please enter version number for " + this.newReqList[x]['MaterialName'];
                    return;
                }
                if (!Library.isValidDate(item.DeliveryDate)) {
                    AlertMessage.Warning = "SAVE FAILD!!! Please enter valid delivery date (DD/MM/YYYY) for " + this.newReqList[x]['MaterialName'];
                    return;
                }
                log.push(item);
            }
        }
        if (log.length == 0) {
            AlertMessage.Warning = "SAVE FAILD!!! Please enter material quantity";
            return;
        }
        var data = Library.encode(log);
        this.canCreate = false;
        this.inventoryService.savePPICRequistion(this.monthNames[this.totalMonths], "", data, this.user['employeeid'], this.Remarks)
            .subscribe(response => this.setSaveSuccess(response), error => AlertMessage.setErrorMessage(error));
    }
    setSaveSuccess(res) {
        AlertMessage.setSuccessMessage("Successfully Created");
        setTimeout(() => { AlertMessage.clear(); this.showNewRequisition = false; this.canCreate = true; }, 500);
    }
    // Latest Requisition
    getLatestRequisition() {
        this.requisitionService.getPPICRequisitionPending()
            .subscribe(data => this.setLatestRequisition(data), error => AlertMessage.setErrorMessage(error));
    }
    setLatestRequisition(data) {
        this.latestRequistions = data;
    }
    getRequisitionMaterialList(requisition) {
        this.isRequisitionApproved = requisition.IsApproved;
        this.selectedRequisitionID = requisition.RequisitionID;
        this.inventoryService.getRequisitionMaterialList(this.selectedRequisitionID)
            .subscribe(data => this.setRequisitonMaterialList(data), error => AlertMessage.setErrorMessage(error));
    }
    setRequisitonMaterialList(data) {
        this.requisitionMaterials = data['materials'];
    }
    closePanel() {
        this.requisitionMaterials = null;
    }
    deleteRequisition() {
        this.inventoryService.deleteRequisition(this.selectedRequisitionID, this.user['employeeid'])
            .subscribe(response => this.deleteRequisitionSuccess(response), error => AlertMessage.setErrorMessage(error));
    }
    deleteRequisitionSuccess(response) {
        AlertMessage.setDeleteSuccess();
        // setTimeout(() => { AlertMessage.clear(); this.closePanel(); this.getLatestRequisition();} , 500);
    }
    IsNewData(ApprovedOn) {
        return Library.isNewData(ApprovedOn);
    }
    getIntermediateMaterialDetails(item) {
        this.SelectedMaterial = item;
        this.planningService.getIntermediateMaterialDetails(this.SelectedMaterial.MaterialCode)
            .subscribe(data => this.IntermediateMaterialDetails = (data), error => AlertMessage.setErrorMessage(error));
    }
    clearMaterialSelection() {
        this.newReqList = [];
        for (let item of this.shortageMaterials)
            item.IsSelected = false;
    }
    changeSelection(item) {
        item.IsSelected = !item.IsSelected;
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
    // Requisitions By Search
    loadInventoryRequisitionsbySearch() {
        this.InventoryRequisitions = [];
        this.requisitionService.loadInventoryRequisitionsbySearch(this.RequisitionSearchText)
            .subscribe(data => this.setInventoryRequisitions(data), error => AlertMessage.setErrorMessage(error));
    }
    setInventoryRequisitions(data) {
        this.InventoryRequisitions = data;
    }
    // Canceled Requisition
    getRequisitionCanceled() {
        this.requisitionService.getRequisitionCanceled()
            .subscribe(data => this.canceledRequisitions = (data), error => AlertMessage.setErrorMessage(error));
    }
    getVersionNo(VersionNo) {
        if (!Library.isNullOrEmpty(VersionNo))
            return "| Version: " + VersionNo;
    }
    hasVersionForMaterial(MaterialName, VersionNo) {
        MaterialName = MaterialName.toLocaleLowerCase();
        if (MaterialName.indexOf("catch cover") > -1 ||
            MaterialName.indexOf("alu-lid foil") > -1 ||
            MaterialName.indexOf("inner carton") > -1 ||
            MaterialName.indexOf("insert") > -1 ||
            MaterialName.indexOf("label") > -1) {
            if (Library.isNullOrEmpty(VersionNo))
                return false;
        }
        return true;
    }
    // PO Remaining Qty
    getPORemainingQuantity(item) {
        var PORemainingQty;
        PORemainingQty = Library.valueDouble(item['PORequisitionQuantity']) - Library.valueDouble(item['PODoneQuantity']);
        return PORemainingQty;
    }
};
MaterialAnalysisAndRequisition = __decorate([
    Component({
        templateUrl: 'MaterialAnalysisAndRequisition.html',
        styles: [` 
		input[type="date"]::-webkit-clear-button {
			display: none;
		}

		input[type="date"]::-webkit-inner-spin-button {
			display: none;
		}
	`]
    }),
    __metadata("design:paramtypes", [FormBuilder, AuthGuard, UserService, Router,
        ProductionPlanningService, InventoryService,
        SharedComponentServiceService, RequisitionService])
], MaterialAnalysisAndRequisition);
export { MaterialAnalysisAndRequisition };
// End of Main class
//# sourceMappingURL=MaterialAnalysisAndRequisition.js.map
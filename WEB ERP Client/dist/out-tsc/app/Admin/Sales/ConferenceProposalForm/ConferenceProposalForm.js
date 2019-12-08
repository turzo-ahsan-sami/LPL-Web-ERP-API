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
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { AuthorizedUser } from "../../../library/AuthorizedUser";
//Service
import { UserService } from '../../../services/user.service';
import { EmployeeService } from "../../../services/employee.service";
import { HRMSService } from "../../../services/hrms.service";
import { SalesService } from "../../../services/Sales.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let ConferenceProposalForm = class ConferenceProposalForm {
    constructor(userService, authGuard, employeeService, hrmsService, salesService) {
        this.userService = userService;
        this.authGuard = authGuard;
        this.employeeService = employeeService;
        this.hrmsService = hrmsService;
        this.salesService = salesService;
        this.tabCode = "";
        this.ConferenceProposalList = [];
        this.ConferenceProposalListFilter = [];
        this.ApprovedCPList = [];
        this.ApprovedCPListFilter = [];
        this.isNewForm = false;
        this.formType = "0";
        this.formTypeFilter = "0";
        this.selectedCPCode = "";
        this.RegionList = [];
        this.AMList = [];
        this.allAMList = [];
        this.MPOList = [];
        this.allMPOList = [];
        this.ProposalForm = {
            formType: this.formType,
            AMID: "",
            AMName: "",
            AreaName: "",
            AreaCode: "",
            MPOID: "",
            MPOName: "",
            TerritoryName: "",
            TerritoryCode: "",
            InstituteName: "",
            Venue: "",
            ProposedConferenceDate: "",
            PCOrRPMPerticipants: 0,
            DoctorCumChemistPerticipants: 0,
            InHousePerticipants: 0,
            TotalParticipantDoctors: 0,
            TotalParticipants: 0,
            ConferenceTopics: "",
            VenueCharge: 0,
            FoodCharge: 0,
            TotalFoodCharge: 0,
            MiscellaneousCharge: 0,
            MiscellaneousChargeName: "",
            TotalCharge: 0,
            PresentationSlidesRequired: false,
            GiftItemRequired: false,
            PrintedMaterialsRequired: false,
            ExpectedOutcome: ""
        };
        this.isIT = false;
        this.isOA = false;
        this.isZSM = false;
        this.isRSM = false;
        this.isPMD = false;
        this.isPMDManager = false;
        this.canApprove = false;
        this.isEdit = false;
        this.RSMCode = "";
        this.IsDelete = false;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.isOA = AuthorizedUser.isSalesGeneralManager(this.user) || AuthorizedUser.isSalesDeputyManager(this.user) || false;
        this.isZSM = AuthorizedUser.isSalesManager(this.user) || false;
        this.isRSM = AuthorizedUser.isRSM(this.user) || false;
        this.isPMD = (AuthorizedUser.isPMDDepartment(this.user) && (this.user['designation'] != 'Manager, PMD')) || false;
        this.isPMDManager = AuthorizedUser.isPMDManager(this.user) || false;
        this.isIT = AuthorizedUser.isItLogin(this.user) || false;
        this.canApprove = false || this.isOA || this.isZSM || this.isPMDManager;
        this.isEdit = false || this.isIT || this.isRSM || this.isPMD;
        this.getPendingCPList();
        this.getAllAreasAndTerritories();
        if (this.isRSM) {
            this.getAMList(this.user.locationcode);
            return;
        }
        this.getRegionList();
    }
    getPendingCPList() {
        this.tabCode = "pending";
        this.ConferenceProposalList = [];
        var employeeid = this.user.employeeid;
        if (this.isPMD)
            employeeid = "0";
        this.salesService.getPendingConferenceProposalList(employeeid)
            .subscribe(data => this.setConferenceProposalList(data), error => AlertMessage.setErrorMessage(error));
    }
    setConferenceProposalList(data) {
        this.ConferenceProposalList = JSON.parse(JSON.stringify(data));
        this.ConferenceProposalListFilter = JSON.parse(JSON.stringify(data));
        this.filterConferenceProposalList();
    }
    calculateTotalBudget() {
        this.ProposalForm.TotalParticipantDoctors = Library.valueInt(this.ProposalForm.PCOrRPMPerticipants) + Library.valueInt(this.ProposalForm.DoctorCumChemistPerticipants);
        this.ProposalForm.TotalParticipants = Library.valueInt(this.ProposalForm.TotalParticipantDoctors) + Library.valueInt(this.ProposalForm.InHousePerticipants);
        this.ProposalForm.TotalFoodCharge = Library.valueDouble(this.ProposalForm.FoodCharge) * Library.valueInt(this.ProposalForm.TotalParticipants);
        this.ProposalForm.TotalCharge = Library.valueDouble(this.ProposalForm.VenueCharge) + Library.valueDouble(this.ProposalForm.TotalFoodCharge) + Library.valueDouble(this.ProposalForm.MiscellaneousCharge);
    }
    validateInputs(proposalForm) {
        if (Library.isNullOrEmpty(proposalForm.MPOName)) {
            AlertMessage.setCustomErrorMessage("Please select (S)MPO");
            return false;
        }
        if (Library.isNullOrEmpty(proposalForm.ProposedConferenceDate)) {
            AlertMessage.setCustomErrorMessage("Please select proposed conference date");
            return false;
        }
        if (Library.isNullOrEmpty(proposalForm.InstituteName)) {
            if (proposalForm.formType == 'PC')
                AlertMessage.setCustomErrorMessage("Please enter place/market");
            if (proposalForm.formType == 'CME')
                AlertMessage.setCustomErrorMessage("Please enter institute/organization");
            return false;
        }
        if (Library.isNullOrEmpty(proposalForm.Venue)) {
            AlertMessage.setCustomErrorMessage("Please enter venue");
            return false;
        }
        if (Library.isNullOrEmpty(proposalForm.ConferenceTopics)) {
            AlertMessage.setCustomErrorMessage("Please enter conference topics");
            return false;
        }
        if (Library.isNullOrEmpty(proposalForm.ExpectedOutcome)) {
            AlertMessage.setCustomErrorMessage("Please enter expected outcome");
            return false;
        }
        if (proposalForm.MiscellaneousCharge > 0 && Library.isNullOrEmpty(proposalForm.MiscellaneousChargeName)) {
            AlertMessage.setCustomErrorMessage("Please specify miscellaneous charge");
            return false;
        }
        return true;
    }
    saveProposalForm() {
        AlertMessage.clear();
        var proposalForm = this.ProposalForm;
        proposalForm.formType = this.formType;
        if (Library.isNullOrEmptyInput(proposalForm.PCOrRPMPerticipants))
            proposalForm.PCOrRPMPerticipants = 0;
        if (Library.isNullOrEmptyInput(proposalForm.DoctorCumChemistPerticipants))
            proposalForm.DoctorCumChemistPerticipants = 0;
        if (Library.isNullOrEmptyInput(proposalForm.InHousePerticipants))
            proposalForm.InHousePerticipants = 0;
        if (Library.isNullOrEmptyInput(proposalForm.VenueCharge))
            proposalForm.VenueCharge = 0;
        if (Library.isNullOrEmptyInput(proposalForm.FoodCharge))
            proposalForm.FoodCharge = 0;
        if (Library.isNullOrEmptyInput(proposalForm.MiscellaneousCharge))
            proposalForm.MiscellaneousCharge = 0;
        if (!this.validateInputs(proposalForm))
            return;
        var CPCode = this.selectedCPCode;
        var CreatedByID = this.user['employeeid'];
        this.salesService.saveConferenceProposal(CPCode, proposalForm, CreatedByID)
            .subscribe(response => {
            AlertMessage.setSuccessMessage();
            setTimeout(() => {
                AlertMessage.init();
                this.isNewForm = false;
                this.clearProposalForm();
                this.getPendingCPList();
            }, 1000);
        }, error => AlertMessage.setErrorMessage(error));
    }
    deleteProposalForm() {
        AlertMessage.clear();
        if (Library.isNullOrEmpty(this.selectedCPCode))
            return;
        this.salesService.deleteConferenceProposal(this.selectedCPCode, this.user.employeeid)
            .subscribe(response => {
            AlertMessage.setDeleteSuccess();
            setTimeout(() => {
                AlertMessage.init();
                this.isNewForm = false;
                this.clearProposalForm();
                this.getPendingCPList();
            }, 1000);
        }, error => AlertMessage.setErrorMessage(error));
    }
    ApproveConferenceProposal() {
        AlertMessage.clear();
        if (Library.isNullOrEmpty(this.selectedCPCode))
            return;
        var SalesLocationLevel = this.isPMDManager ? 'PMD' : this.user.locationlevel;
        this.salesService.approveConferenceProposal(this.selectedCPCode, this.user.employeeid, SalesLocationLevel)
            .subscribe(response => {
            AlertMessage.setApproveSuccess();
            setTimeout(() => {
                AlertMessage.init();
                this.isNewForm = false;
                this.clearProposalForm();
                this.getPendingCPList();
            }, 1000);
        }, error => AlertMessage.setErrorMessage(error));
    }
    editProposalForm(item) {
        this.IsDelete = false;
        this.formType = item.TypeOfCP;
        this.selectedCPCode = item.CPCode;
        var SelectedArea = this.allAMList.filter(r => r.LocationCode == item.AreaID);
        var SelectedTerritory = this.allMPOList.filter(r => r.LocationCode == item.MPOID);
        var ConferenceDate = moment(item.ConferenceDate).format('MM/DD/YYYY');
        this.ProposalForm = {
            formType: item.TypeOfCP,
            AMID: SelectedArea[0]['EmployeeCode'],
            AMName: SelectedArea[0]['EmployeeName'],
            AreaCode: item.AreaID,
            AreaName: item.AreaName,
            MPOID: SelectedTerritory[0]['EmployeeCode'],
            MPOName: item.EmployeeName,
            TerritoryCode: item.MPOID,
            TerritoryName: item.TerritoryName,
            InstituteName: item.InstituteName,
            Venue: item.VenueName,
            ProposedConferenceDate: ConferenceDate,
            ConferenceTopics: item.ConferenceTopics,
            PCOrRPMPerticipants: item.PCOrRPMPerticipants,
            DoctorCumChemistPerticipants: item.DoctorCumChemistPerticipants,
            InHousePerticipants: item.TotalParticipantDoctors,
            TotalParticipantDoctors: item.InHousePerticipants,
            TotalParticipants: 0,
            VenueCharge: item.VenueCharge,
            FoodCharge: item.PerPersonFoodCharge,
            TotalFoodCharge: 0,
            MiscellaneousChargeName: item.OtherChargeName,
            MiscellaneousCharge: item.OtherCharge,
            TotalCharge: 0,
            PresentationSlidesRequired: item.IsPresentationSlideRequired,
            GiftItemRequired: item.HasGiftItem,
            PrintedMaterialsRequired: item.HasPrintedMaterials,
            ExpectedOutcome: item.ExpectedOutcome
        };
        this.calculateTotalBudget();
        this.isNewForm = true;
    }
    clearProposalForm() {
        (this.formTypeFilter == '0') ? (this.formType = 'PC') : (this.formType = this.formTypeFilter);
        this.selectedCPCode = '';
        this.IsDelete = false;
        this.ProposalForm = {
            formType: this.formType,
            AMID: "",
            AMName: "",
            AreaName: "",
            AreaCode: "",
            MPOID: "",
            MPOName: "",
            TerritoryName: "",
            TerritoryCode: "",
            InstituteName: "",
            Venue: "",
            ProposedConferenceDate: "",
            PCOrRPMPerticipants: 0,
            DoctorCumChemistPerticipants: 0,
            InHousePerticipants: 0,
            TotalParticipantDoctors: 0,
            TotalParticipants: 0,
            ConferenceTopics: "",
            VenueCharge: 0,
            FoodCharge: 0,
            TotalFoodCharge: 0,
            MiscellaneousCharge: 0,
            MiscellaneousChargeName: "",
            TotalCharge: 0,
            PresentationSlidesRequired: false,
            GiftItemRequired: false,
            PrintedMaterialsRequired: false,
            ExpectedOutcome: ""
        };
    }
    setFormType(formType) {
        AlertMessage.clear();
        this.formTypeFilter = formType;
        this.filterConferenceProposalList();
    }
    filterConferenceProposalList() {
        if (this.tabCode == "pending") {
            this.ConferenceProposalList = JSON.parse(JSON.stringify(this.ConferenceProposalListFilter));
            if (this.formTypeFilter != '0')
                this.ConferenceProposalList = this.ConferenceProposalList.filter(r => r.TypeOfCP == this.formTypeFilter);
        }
        else if (this.tabCode == "approved") {
            this.ApprovedCPList = JSON.parse(JSON.stringify(this.ApprovedCPListFilter));
            if (this.formTypeFilter != '0')
                this.ApprovedCPList = this.ApprovedCPList.filter(r => r.TypeOfCP == this.formTypeFilter);
        }
    }
    getRegionList() {
        this.userService.getSalesEmployeesLocationWise('RM', '0')
            .subscribe(data => this.RegionList = (data), error => AlertMessage.setErrorMessage(error));
    }
    getAMList(selectedRSM) {
        if (Library.isNullOrEmpty(selectedRSM))
            return;
        this.ProposalForm.AMID = "";
        this.ProposalForm.AMName = "";
        this.ProposalForm.AreaCode = "";
        this.ProposalForm.AreaName = "";
        this.ProposalForm.MPOID = "";
        this.ProposalForm.MPOName = "";
        this.ProposalForm.TerritoryCode = "";
        this.ProposalForm.TerritoryName = "";
        if (this.isRSM) {
            this.userService.getSalesEmployeesLocationWise('AM', selectedRSM)
                .subscribe(data => this.setAMList(data), error => AlertMessage.setErrorMessage(error));
            return;
        }
        var SelectedRegion = this.RegionList.filter(rsm => rsm.EmployeeCode == selectedRSM);
        this.userService.getSalesEmployeesLocationWise('AM', SelectedRegion[0]['LocationCode'])
            .subscribe(data => this.setAMList(data), error => AlertMessage.setErrorMessage(error));
    }
    setAMList(data) {
        this.AMList = (data);
    }
    getMPOList(selectedAM) {
        if (Library.isNullOrEmpty(selectedAM))
            return;
        var SelectedArea = this.AMList.filter(am => am.EmployeeCode == selectedAM);
        this.ProposalForm.AMID = SelectedArea[0]['EmployeeID'];
        this.ProposalForm.AMName = SelectedArea[0]['EmployeeName'];
        this.ProposalForm.AreaCode = SelectedArea[0]['LocationCode'];
        this.ProposalForm.AreaName = SelectedArea[0]['LocationName'];
        this.ProposalForm.MPOID = "";
        this.ProposalForm.MPOName = "";
        this.ProposalForm.TerritoryCode = "";
        this.ProposalForm.TerritoryName = "";
        this.userService.getSalesEmployeesLocationWise('TM', SelectedArea[0]['LocationCode'])
            .subscribe(data => this.setMPOList(data), error => AlertMessage.setErrorMessage(error));
    }
    setMPOList(data) {
        this.MPOList = (data);
    }
    selectMPO(selectedMPO) {
        if (Library.isNullOrEmpty(selectedMPO))
            return;
        var SelectedMPO = this.MPOList.filter(mpo => mpo.EmployeeCode == selectedMPO);
        this.ProposalForm.MPOID = SelectedMPO[0]['EmployeeCode'];
        this.ProposalForm.MPOName = SelectedMPO[0]['EmployeeName'];
        this.ProposalForm.TerritoryCode = SelectedMPO[0]['LocationCode'];
        this.ProposalForm.TerritoryName = SelectedMPO[0]['LocationName'];
    }
    getAllAreasAndTerritories() {
        this.userService.getSalesEmployeesLocationWise('AM', '0')
            .subscribe(data => this.allAMList = (data), error => AlertMessage.setErrorMessage(error));
        this.userService.getSalesEmployeesLocationWise('TM', '0')
            .subscribe(data => this.allMPOList = (data), error => AlertMessage.setErrorMessage(error));
    }
    // Approved CP
    getApprovedCPList() {
        this.tabCode = "approved";
        this.ApprovedCPList = [];
        var employeeid = this.user.employeeid;
        if (this.isPMD)
            employeeid = "0";
        this.salesService.getApprovedConferenceProposalList(employeeid)
            .subscribe(data => this.setApprovedConferenceProposalList(data), error => AlertMessage.setErrorMessage(error));
    }
    setApprovedConferenceProposalList(data) {
        this.ApprovedCPList = JSON.parse(JSON.stringify(data));
        this.ApprovedCPListFilter = JSON.parse(JSON.stringify(data));
        this.filterConferenceProposalList();
    }
    IsNewData(ApprovedOn) {
        return Library.isNewData(ApprovedOn);
    }
};
ConferenceProposalForm = __decorate([
    Component({
        templateUrl: 'ConferenceProposalForm.html'
    }),
    __metadata("design:paramtypes", [UserService, AuthGuard, EmployeeService, HRMSService, SalesService])
], ConferenceProposalForm);
export { ConferenceProposalForm };
//# sourceMappingURL=ConferenceProposalForm.js.map
import { Component, OnInit} from '@angular/core';


import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
import { Config } from "../../../config";
import { AuthorizedUser } from '../../../library/AuthorizedUser';

//Service
import { UserService } from '../../../services/user.service';
import { InventoryService } from "../../../services/inventory.service";
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
import { SupplierService } from "../../../services/supplier.service";
import { RequisitionService } from "../../../services/requisition.service";


//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';


declare var $: any;
declare var moment: any;


@Component({
	templateUrl: 'QuotationInvitation.html'
})

export class QuotationInvitation implements OnInit {

	user: any;

	tabNumber: number = 1;

	MaterialTypes: any[] = [];

	txtReportDate: string = "";
	LastReceiveDate: string = "";

	isAllSelected: boolean = false;
	selectAllSupplier: boolean = true;
	selectAllMaterial: boolean = true;
	
	requisitionPendingList: any[] = [];
	requisitionPendingListFilter: any[] = [];
	selectedQuotations: string = "";
	selectedSuppliers: string = "";
	MaterialCodes: string = "";
	
	requisitionMaterials: any[];
	supplierList: any[];
	invitationDetails: any[];
	QuotationMaterials: any[];
	hasSpecifications: boolean = true;

	quotationPendingList: any[];
	quotationPendingListFilter: any[];


	indentorList: any[] = [];

	QuotationDetails: any[] = [];
	FilterQuotationDetails: any[];


	selectedQuotation: any;


	isOnlyMaterialSelected: boolean = false;
	isOnlySupplierSelected: boolean = false;

	subReportName: string = "";
	ProfileMaterial: any = null;

	searchindentors: string = "";

	filterMaterialType : string = "All Material Types";	
	searchText: string = "";
	materialSource: string = "";

	ProfileSupplier: any = null;


	// Requisitions

	RequisitionSearchText: string = "";
	InventoryRequisitions: any[] = [];

	latestRequistions: any [] = [];


	// Local

	HasQuotationInvitationLocalAuth: boolean = false;
	HasQuotationInvitationImportAuth: boolean = false;

	QuotationSource: string = "";

	constructor(private authGuard: AuthGuard,private inventoryService: InventoryService, private userService: UserService, private comparativeStudy: ComparativeStudyService,  private supplierService: SupplierService, private requisitionService: RequisitionService) { }


	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.checkUserAuthorization();
	}

	checkUserAuthorization(){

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
	
	setQuotationSource(quotationsource: string){
		this.QuotationSource = quotationsource;
	}


}
// End of Main Class
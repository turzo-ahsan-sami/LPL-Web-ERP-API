import { Component, OnInit, Input }  from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';


import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";

//Service
import { UserService } from '../../../services/user.service';
import { SalesService } from '../../../services/Sales.service';

//Guard
import { AuthGuard } from '../../../authGuard.guard';

declare var $ :any;

declare var moment: any;

@Component({
	selector: 'MonthlySalesComparison',
	templateUrl: 'MonthlySalesComparison.html'
})
export class MonthlySalesComparison implements OnInit {

	user: any;
	employeeID: string;
	
	fromDate: string = "";
	toDate: string = "";

	minimumACHPercent: number = 50;

	monthlySalesComparison: any[] = [];
	oaMonthlySalesComparison: any[] = [];
	zoneMonthlySalesComparison: any[] = [];
	regionMonthlySalesComparison: any[] = [];
	areaMonthlySalesComparison: any[] = [];
	territoryMonthlySalesComparison: any[] = [];


	yearEndSaleValue: number;

	constructor (
		private fb: FormBuilder, private authGuard: AuthGuard,private userService: UserService,
		private salesService: SalesService,private router: Router, private route: ActivatedRoute 
	)
	{ }




	ngOnInit() {

		
		AlertMessage.Message = "";
		AlertMessage.Error = "";

		this.employeeID = "";
		
		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.employeeID = this.user['employeeid'];
		
		var today = new Date();	

		$('#DateRange').val( moment(today).startOf('year').format('L') + " - " + moment(today).format('L') );			
		this.fromDate = Library.getDatePart($('#DateRange').val(),0);
		this.toDate = Library.getDatePart($('#DateRange').val(),1);

		this.getMonthlySalesComparisonData();

		setTimeout( ()=>{ this.getYearEndSale(); },2000 );

	}

	//////////////////////////////////////////////////////////



	getMonthlySalesComparisonData(){

		setTimeout("showLoader()", 100);

		this.monthlySalesComparison = [];
		this.oaMonthlySalesComparison = [];
		this.zoneMonthlySalesComparison = [];
		this.regionMonthlySalesComparison = [];
		this.areaMonthlySalesComparison = [];
		this.territoryMonthlySalesComparison = [];

		this.fromDate = Library.getDatePart($('#DateRange').val(),0);
		this.toDate = Library.getDatePart($('#DateRange').val(),1);
		
		this.salesService.getMonthlySalesComparisonData(this.employeeID, this.fromDate, this.toDate)
		.subscribe(
			data => this.setMonthlySalesComparisonData(data),
			error => AlertMessage.Error = error
		);

	}

	setMonthlySalesComparisonData(data){
		
		
	
		this.monthlySalesComparison = JSON.parse(JSON.stringify(data));
		
		this.oaMonthlySalesComparison = JSON.parse(JSON.stringify(
			this.monthlySalesComparison.filter( r => r.LocationLevel === 'OA')
		));

		this.zoneMonthlySalesComparison = JSON.parse(JSON.stringify(
			this.monthlySalesComparison.filter( r => r.LocationLevel === 'ZM')
		));
		
		this.regionMonthlySalesComparison = JSON.parse(JSON.stringify(
			this.monthlySalesComparison.filter( r => r.LocationLevel === 'RM')
		));
		
		this.areaMonthlySalesComparison = JSON.parse(JSON.stringify(
			this.monthlySalesComparison.filter( r => r.LocationLevel === 'AM')
		));
		
		this.territoryMonthlySalesComparison = JSON.parse(JSON.stringify(
			this.monthlySalesComparison.filter( r => r.LocationLevel === 'TM')
		));
	}






	getYearEndSale(){
		this.yearEndSaleValue = this.salesService.getYearEndSale();
	}

















	









































































































}
// End of Main Class
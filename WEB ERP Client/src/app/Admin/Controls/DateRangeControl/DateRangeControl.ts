import { Component,OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Common } from "../../../library/common";
import { Library } from "../../../library/library";

declare var moment: any;
declare var $: any;

@Component({
	selector: 'DateRangeControl',
	templateUrl: 'DateRangeControl.html'
})
export class DateRangeControl implements OnInit {

	@Input() DateRangeType: string;

	@Output() initialized: EventEmitter<boolean> = new EventEmitter<boolean>();

	@Output() fromdate: EventEmitter<string> = new EventEmitter<string>();
	@Output() todate: 	EventEmitter<string> = new EventEmitter<string>();


	@Input() ReportDateRangeType: string = 'currentMonth';
	
	currentMonth: string = moment().format('MMM,YY');
	lastMonth: string = moment().subtract(1,'month').format('MMM,YY');
	lastYear: string = moment().subtract(1, 'year').format('YYYY');
	thisYear: string = moment().format('YYYY');

	FromDate: string = "";
	ToDate: string = "";
	
	constructor() { setTimeout("setCustomDateFormat()",100); }

	ngOnInit() {
				
		// console.log(this.ReportDateRangeType);
		this.setReportDateRangeType(this.ReportDateRangeType);		
	}

	

	setReportDateRangeType(selection: string){

		this.ReportDateRangeType = selection;
		var fromdate = Common.getDateRange(selection);
		var todate = Common.getDateRange('todate');

		if(selection == 'lastYear') todate = moment().subtract(1,'years').endOf('year').format(Common.SQLDateFormat);
		if(selection == 'thisYear') todate = moment().format(Common.SQLDateFormat);
		if(selection == 'lastMonth') todate = moment().subtract(1,'month').endOf('month').format(Common.SQLDateFormat);

		// $('#datepicker3').val(fromdate);
		// $('#datepicker4').val(todate);

		this.FromDate = moment(fromdate).format(Common.SQLDateFormat);
		this.ToDate = moment(todate).format(Common.SQLDateFormat);

		// console.log('common control:', this.FromDate);

		this.loadReportByDate();
	}



	loadReportByDate(){

		// var FromDate = Library.getDatePart($('#datepicker3').val(), 0);
		// var ToDate = Library.getDatePart($('#datepicker4').val(), 0);

		var FromDate =  moment(this.FromDate).format(Common.SQLDateFormat);
		var ToDate = moment(this.ToDate).format(Common.SQLDateFormat);
		
		// console.log(FromDate, FromDate.length);
		
		if(FromDate.length<10) return;

		this.fromdate.emit( FromDate );		
		this.todate.emit( ToDate );

		this.initialized.emit(true);
	}

	

}
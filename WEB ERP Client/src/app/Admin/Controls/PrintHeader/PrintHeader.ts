import { Component,OnInit, Input } from '@angular/core';

import { CompanyConstants } from './../../../classes/CompanyConstants.class';

@Component({
	selector: 'PrintHeader',
	templateUrl: 'PrintHeader.html'
})
export class PrintHeader implements OnInit {

	@Input() Message: string = "";
	@Input() Token: string = "";
	@Input() Title: string = "";
	@Input() Title2: string = "";
	
	@Input() AdditionalMessage: string = "";

	@Input() IsPrintLogo: boolean = true;

	companyConstants = new CompanyConstants();

	constructor() { }

	ngOnInit() {
		
	}

}
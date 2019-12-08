
import { Component,OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Common } from "../../../library/common";
import { Library } from "../../../library/library";



@Component({
	templateUrl: 'DataFormat.html',
	selector: 'DF'
})
export class DataFormat implements OnInit {

	@Input() Type: string = 'qty-l';
	@Input() Value: any;
	@Input() UOM: string = '';
	@Input() Currency: string = '';
	@Input() Code: any;

	@Input() Name: string = '';
	@Input() Source: string = '';
	
	@Input() TopContent: any;
	@Input() BottomContent: any;

	@Input() AdditionalInformation: any = null;

	constructor() { }

	ngOnInit() {
		// console.log(this.Value);
	}


	// Source
    getSource(source: string){
		if(Library.isNullOrEmpty(source)) return '';
		else if(source == 'Local') return 'L';
		else if(source == 'Import') return 'I';
		else if(source == 'Local/Import') return 'L/I';
	}

	// Version
	getVersionNo(VersionNo: string){
		if(!Library.isNullOrEmpty(VersionNo)) return "| Version: " + VersionNo;
	}
    
    // Grade
	getMaterialGrade(Grade: string){
		if(!Library.isNullOrEmpty(Grade)) return "| Grade: " + Grade;
	}


}
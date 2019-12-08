import { Component,OnInit, Input } from '@angular/core';

@Component({
	selector: 'NoDataFound',
	templateUrl: 'NoDataFound.html'
})
export class NoDataFound implements OnInit {

	@Input() Message: string = "";
	@Input() Token: string = "";
	

	constructor() { }

	ngOnInit() {
		
	}

}
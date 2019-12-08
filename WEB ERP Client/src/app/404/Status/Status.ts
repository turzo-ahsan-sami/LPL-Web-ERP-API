import { Component,OnInit, Input } from '@angular/core';

@Component({
	selector: 'Status',
	templateUrl: 'Status.html'
})
export class Status implements OnInit {

	@Input() Type: string = "";

	@Input() By: string = "";
	@Input() Date: string = "";
	@Input() Reason: string = "";
	

	constructor() { }

	ngOnInit() {
		
	}

}
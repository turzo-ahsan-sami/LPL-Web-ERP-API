import { Component,OnInit, Input } from '@angular/core';

@Component({
	selector: 'Canceled',
	templateUrl: 'Canceled.html'
})
export class Canceled implements OnInit {

	@Input() Date: string = "";
	@Input() Reason: string = "";
	@Input() CanceledBy: string = "";
	

	constructor() { }

	ngOnInit() {
		
	}

}
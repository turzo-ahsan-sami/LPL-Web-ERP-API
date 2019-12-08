import { Component,OnInit, Input } from '@angular/core';

@Component({
	templateUrl: 'InlineMessage.html',
	selector: 'InlineMessage'
})
export class InlineMessage implements OnInit {

	@Input() Message: string = "";
	@Input() MessageType: string = "";


	constructor() { }

	ngOnInit() {
// /		this.MessageType = 'im'
	}

}
import { Component,OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
	selector: 'testSub',
	templateUrl: 'testSub.html'
})
export class TestSub implements OnInit {

	@Input() message: string;
	@Output() notify: 	EventEmitter<string> = new EventEmitter<string>();


	constructor() { }

	ngOnInit() {
	}

	callParent(){
		this.notify.emit("I am calling you from child");
	}

}
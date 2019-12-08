import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Config } from "../config";
import { AlertMessage } from '../library/AlertMessage';



@Injectable()
export class MasterService{

    constructor(private http: HttpClient) { }


	get(URL: string) : any{
		
		if(URL.indexOf('user/last/notification')==-1) AlertMessage.init();

		var data = this.http.get(Config.getAPI(URL.trim()), Config.getHeaders());
		setTimeout(() => {
			AlertMessage.hideLoader();
		}, 1000); 
		return data;
	}

	post(URL: string, Body: any) {
		AlertMessage.init();
		return this.http.post(Config.getAPI(URL.trim()), Body, Config.getHeaders());
	}

	login(URL: string, Body: any) {
		AlertMessage.init();
		return this.http.post(Config.getBaseUrl + URL, Body);
	}

	put(URL: string, Body: any) {
		AlertMessage.init();
		return this.http.put(Config.getAPI(URL.trim()), Body, Config.getHeaders());
	}

	delete(URL: string) {
		AlertMessage.init();
		return this.http.delete(Config.getAPI(URL.trim()), Config.getHeaders());
	}
	


    

}
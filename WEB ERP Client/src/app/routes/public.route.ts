import { ModuleWithProviders } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


import { Login } from "../public/login/login";
import { VendorQuotationEntry } from "../public/VendorQuotationEntry/VendorQuotationEntry";






export const PublicRoutes : Routes =[

	{path: 'login',   component: Login},
	{path: 'vendor/quotation/entry',   component: VendorQuotationEntry},
	
];
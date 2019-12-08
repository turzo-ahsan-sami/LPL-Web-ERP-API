import { ModuleWithProviders } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


import { Login } from "../public/login/login";


export const PublicRoutes : Routes =[

	{path: 'login',   component: Login},
	
];
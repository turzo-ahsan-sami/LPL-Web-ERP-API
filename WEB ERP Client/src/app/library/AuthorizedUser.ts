import { Departments } from '../classes/Departments.class';
import { Library } from './library';
import { Config } from './../config';
import { Router } from '@angular/router';

declare var $ :any;
declare var moment :any;


export class AuthorizedUser{

    // Department
    private static Departments = new Departments();

    // Designation
    private static ManagingDirector = 'managing director';
    private static GeneralManager = 'general manager';
    private static Manager = 'manager';
    private static DeputyManager = 'deputy manager';
    private static SalesDeputyGeneralManager = 'deputy general manager';
    private static SalesGeneralManager = 'general manager, sales';
    private static AssistantManager = 'assistant manager';
    
    
    // Managing Director
    public static isManagingDirector(User: any): boolean{
        if(User['designation']) if(User['designation'].toLowerCase() == this.ManagingDirector) return true;
        return false;
    }



    // General Manager

    // Sales General Manager
    public static isSalesGeneralManager(User: any): boolean{
        if(User['department'] && User['designation']) if(User['department'].toLowerCase() == this.Departments.Sales.toLowerCase() && User['designation'].toLowerCase() == this.SalesGeneralManager) return true;
        return false;
    }
    
    // Sales Deputy Manager
    public static isSalesDeputyManager(User: any): boolean{
        if(User['department'] && User['designation']) if(User['department'].toLowerCase() == this.Departments.Sales.toLowerCase() && User['designation'].toLowerCase() == this.SalesDeputyGeneralManager) return true;
        return false;
    }
     
    
    // Marketing General Manager
    public static isMarketingGeneralManager(User: any): boolean{
        if(User['department'] && User['designation']) if(User['department'].toLowerCase() == this.Departments.Marketing.toLowerCase() && (User['designation'].toLowerCase() == this.GeneralManager || User['designation'].toLowerCase() == "gm, marketing")) return true;
        return false;
    }

    public static isSupplyChainEmployee(User: any){
        if(User['department'].toLowerCase() == 'commercial' || User['department'].toLowerCase() == 'supply chain management') return true;

        return false;
    }

    // Manager
    
    // Commercial Manager
    public static isCommercialManager(User: any): boolean{
        if(User['department'] && User['designation']) if(User['department'].toLowerCase() == this.Departments.Commercial.toLowerCase() && User['designation'].toLowerCase() == this.Manager) return true;
        return false;
    }
    
    // Accounts Manager
    public static isAccountsManager(User: any): boolean{
        if(User['department'] && User['designation']) if(User['department'].toLowerCase() == this.Departments.Finance_Accounts.toLowerCase() && User['designation'].toLowerCase() == this.Manager) return true;
        // exception for taher vai 
        if(User.employeeid == 'LPL02924') return true;
        return false;
    }
    
    // PMD Manager
    public static isPMDManager(User: any): boolean{
        if(User['department'] && User['designation']) if(User['department'].toLowerCase() == this.Departments.PMD.toLowerCase() && (User['designation'].toLowerCase() == 'manager, pmd') ) return true;
        return false;
    }
    public static isPMDAssistantManager(User: any): boolean{
        if(User['department'] && User['designation']) if(User['department'].toLowerCase() == this.Departments.PMD.toLowerCase() && (User['designation'].toLowerCase() == this.AssistantManager) ) return true;
        return false;
    }



    // Asistant Manager
    
    // Commercial Asistant Manager
    public static isCommercialAsistantManager(User: any): boolean{
        if(User['department'] && User['designation']) if( (User['department'].toLowerCase() == this.Departments.Commercial.toLowerCase() || User['department'].toLowerCase() == this.Departments.Supply_Chain_Management.toLowerCase()) && User['designation'].toLowerCase() == this.AssistantManager) return true;
        return false;
    }
    
    // PPIC Manager
    public static isPPICManager(User: any): boolean{
        if(User['department'] && User['designation']) if(User['department'].toLowerCase() == this.Departments.Production.toLowerCase() && User['designation'].toLowerCase() == this.AssistantManager) return true;
        return false;
    }
    
    public static isHR(User: any) : boolean{
        if(User['department']  && User['locationcode']) if(User['department'].toLowerCase() == this.Departments.Human_Resource.toLowerCase() && User['locationcode'] == "HO") return true;
        return false;
    }

    public static isMarketing(User: any) : boolean{
        if(User['department'] && User['locationcode']) if(User['department'].toLowerCase() == this.Departments.Marketing.toLowerCase() && User['locationcode'] == "HO") return true;
        return false;
    }

    // LOCATION WISE

    public static isItLogin(User: any) : boolean{
        if(User['department']) if(User['department'].toLowerCase() == this.Departments.Information_Technology.toLowerCase()) return true;
        return false;
    }
    
    public static isHeadOffice(User: any) : boolean{
        if(User['locationcode'] == "HO") return true;
        return false;
    }

    public static isSalesManager(User: any) : boolean{
        if(User['locationlevel'] == "ZM") return true;
        return false;
    }

    public static isRSM(User: any) : boolean{
        if(User['locationlevel'] == "RM") return true;
        return false;
    }

    public static isAreaManager(User: any) : boolean{
        if(User['locationlevel'] == "AM") return true;
        return false;
    }
    
    public static isMPO(User: any) : boolean{
        if(User['locationlevel'] == "TM") return true;
        return false;
    }
    
    public static isDepotInCharge(User: any) : boolean{        
        if(User['designation']) if(User['designation'] == "Depot In-Charge" || User['designation'] == "Depot Manager") return true;
        return false;
    }

   

    // Department Wise

    public static isSalesDepartment(User: any) : boolean{
        if(User['department']) if(User['department'].toLowerCase() == this.Departments.Sales.toLowerCase()) return true;
        return false;
    }
    
    public static isCreativeDepartment(User: any) : boolean{
        if(User['department']) if(User['department'].toLowerCase() == this.Departments.Creative_Graphics.toLowerCase()) return true;
        return false;
    }

    public static isPMDDepartment(User: any) : boolean{
        if(User['department']) if(User['department'].toLowerCase() == this.Departments.PMD.toLowerCase()) return true;
        return false;
    }
    
    public static isAccountsDepartment(User: any) : boolean{
        if(User['department']) if(User['department'].toLowerCase() == this.Departments.Finance_Accounts.toLowerCase()) return true;
        return false;
    }
    
    public static isDistributionDepartment(User: any) : boolean{
        if(User['department']) if(User['department'].toLowerCase() == this.Departments.Distribution.toLowerCase()) return true;
        return false;
    }
    
    public static isCommercialDepartment(User: any) : boolean{
        if(User['department']) {        
            if( (User['department'].toLowerCase() ==  this.Departments.Commercial.toLowerCase()) || (User['department'].toLowerCase() == this.Departments.Supply_Chain_Management.toLowerCase()) ) return true;      
        }
        return false;
    }

    public static isSCMEmployee(User: any) : boolean{
        if(User['department']) {        
            if( (User['department'].toLowerCase() ==  this.Departments.Commercial.toLowerCase()) || (User['department'].toLowerCase() == this.Departments.Supply_Chain_Management.toLowerCase()) ) return true;      
        }
        return false;
    }




    public static navToDashboard(user, router: Router){

		// console.log(user);
        let departments = new Departments();

		if(user.department== departments.Information_Technology) router.navigate(['it/dashboard']);
		else if(user.department == departments.PMD) router.navigate(['pmd/dashboard']);
		else if(user.department == departments.Admin) router.navigate(['admin/dashboard']);
		else if(user.department == departments.Sales) router.navigate(['sales/dashboard']);
		else if(user.department == departments.Commercial) router.navigate(['commercial/dashboard']);
		else if(user.department == departments.Distribution) router.navigate(['distribution/dashboard']);
		else if(user.department == departments.Human_Resource) router.navigate(['hr/dashboard']);
		else if(user.department == departments.Commercial || user.department == departments.Supply_Chain_Management) router.navigate(['commercial/dashboard']);
		else if(user.department == departments.Production) router.navigate(['ppic/dashboard']);		
		else if(user.department == departments.Finance_Accounts) router.navigate(['accounts/dashboard']);		
		else router.navigate(['hrms/addressbook']); 
	}

}
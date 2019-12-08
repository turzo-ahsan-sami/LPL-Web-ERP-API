import { Departments } from '../classes/Departments.class';
export class AuthorizedUser {
    // Managing Director
    static isManagingDirector(User) {
        if (User['designation'])
            if (User['designation'].toLowerCase() == this.ManagingDirector)
                return true;
        return false;
    }
    // General Manager
    // Sales General Manager
    static isSalesGeneralManager(User) {
        if (User['department'] && User['designation'])
            if (User['department'].toLowerCase() == this.Departments.Sales.toLowerCase() && User['designation'].toLowerCase() == this.SalesGeneralManager)
                return true;
        return false;
    }
    // Sales Deputy Manager
    static isSalesDeputyManager(User) {
        if (User['department'] && User['designation'])
            if (User['department'].toLowerCase() == this.Departments.Sales.toLowerCase() && User['designation'].toLowerCase() == this.SalesDeputyGeneralManager)
                return true;
        return false;
    }
    // Marketing General Manager
    static isMarketingGeneralManager(User) {
        if (User['department'] && User['designation'])
            if (User['department'].toLowerCase() == this.Departments.Marketing.toLowerCase() && (User['designation'].toLowerCase() == this.GeneralManager || User['designation'].toLowerCase() == "gm, marketing"))
                return true;
        return false;
    }
    static isSupplyChainEmployee(User) {
        if (User['department'].toLowerCase() == 'commercial' || User['department'].toLowerCase() == 'supply chain management')
            return true;
        return false;
    }
    // Manager
    // Commercial Manager
    static isCommercialManager(User) {
        if (User['department'] && User['designation'])
            if (User['department'].toLowerCase() == this.Departments.Commercial.toLowerCase() && User['designation'].toLowerCase() == this.Manager)
                return true;
        return false;
    }
    // Accounts Manager
    static isAccountsManager(User) {
        if (User['department'] && User['designation'])
            if (User['department'].toLowerCase() == this.Departments.Finance_Accounts.toLowerCase() && User['designation'].toLowerCase() == this.Manager)
                return true;
        // exception for taher vai 
        if (User.employeeid == 'LPL02924')
            return true;
        return false;
    }
    // PMD Manager
    static isPMDManager(User) {
        if (User['department'] && User['designation'])
            if (User['department'].toLowerCase() == this.Departments.PMD.toLowerCase() && (User['designation'].toLowerCase() == 'manager, pmd'))
                return true;
        return false;
    }
    static isPMDAssistantManager(User) {
        if (User['department'] && User['designation'])
            if (User['department'].toLowerCase() == this.Departments.PMD.toLowerCase() && (User['designation'].toLowerCase() == this.AssistantManager))
                return true;
        return false;
    }
    // Asistant Manager
    // Commercial Asistant Manager
    static isCommercialAsistantManager(User) {
        if (User['department'] && User['designation'])
            if ((User['department'].toLowerCase() == this.Departments.Commercial.toLowerCase() || User['department'].toLowerCase() == this.Departments.Supply_Chain_Management.toLowerCase()) && User['designation'].toLowerCase() == this.AssistantManager)
                return true;
        return false;
    }
    // PPIC Manager
    static isPPICManager(User) {
        if (User['department'] && User['designation'])
            if (User['department'].toLowerCase() == this.Departments.Production.toLowerCase() && User['designation'].toLowerCase() == this.AssistantManager)
                return true;
        return false;
    }
    static isHR(User) {
        if (User['department'] && User['locationcode'])
            if (User['department'].toLowerCase() == this.Departments.Human_Resource.toLowerCase() && User['locationcode'] == "HO")
                return true;
        return false;
    }
    static isMarketing(User) {
        if (User['department'] && User['locationcode'])
            if (User['department'].toLowerCase() == this.Departments.Marketing.toLowerCase() && User['locationcode'] == "HO")
                return true;
        return false;
    }
    // LOCATION WISE
    static isItLogin(User) {
        if (User['department'])
            if (User['department'].toLowerCase() == this.Departments.Information_Technology.toLowerCase())
                return true;
        return false;
    }
    static isHeadOffice(User) {
        if (User['locationcode'] == "HO")
            return true;
        return false;
    }
    static isSalesManager(User) {
        if (User['locationlevel'] == "ZM")
            return true;
        return false;
    }
    static isRSM(User) {
        if (User['locationlevel'] == "RM")
            return true;
        return false;
    }
    static isAreaManager(User) {
        if (User['locationlevel'] == "AM")
            return true;
        return false;
    }
    static isMPO(User) {
        if (User['locationlevel'] == "TM")
            return true;
        return false;
    }
    static isDepotInCharge(User) {
        var depot = User['usercode'].split('_');
        if (User['department'])
            if (User['department'].toLowerCase() == this.Departments.Distribution.toLowerCase() && depot[1] == "DMO")
                return true;
        return false;
    }
    // Department Wise
    static isSalesDepartment(User) {
        if (User['department'])
            if (User['department'].toLowerCase() == this.Departments.Sales.toLowerCase())
                return true;
        return false;
    }
    static isCreativeDepartment(User) {
        if (User['department'])
            if (User['department'].toLowerCase() == this.Departments.Creative_Graphics.toLowerCase())
                return true;
        return false;
    }
    static isPMDDepartment(User) {
        if (User['department'])
            if (User['department'].toLowerCase() == this.Departments.PMD.toLowerCase())
                return true;
        return false;
    }
    static isAccountsDepartment(User) {
        if (User['department'])
            if (User['department'].toLowerCase() == this.Departments.Finance_Accounts.toLowerCase())
                return true;
        return false;
    }
    static isDistributionDepartment(User) {
        if (User['department'])
            if (User['department'].toLowerCase() == this.Departments.Distribution.toLowerCase())
                return true;
        return false;
    }
    static navToDashboard(user, router) {
        // console.log(user);
        let departments = new Departments();
        if (user.department == departments.Information_Technology)
            router.navigate(['it/dashboard']);
        else if (user.department == departments.PMD)
            router.navigate(['pmd/dashboard']);
        else if (user.department == departments.Admin)
            router.navigate(['admin/dashboard']);
        else if (user.department == departments.Sales)
            router.navigate(['sales/dashboard']);
        else if (user.department == departments.Commercial)
            router.navigate(['commercial/dashboard']);
        else if (user.department == departments.Distribution)
            router.navigate(['distribution/dashboard']);
        else if (user.department == departments.Human_Resource)
            router.navigate(['hr/dashboard']);
        else if (user.department == departments.Commercial || user.department == departments.Supply_Chain_Management)
            router.navigate(['commercial/dashboard']);
        else if (user.department == departments.Production)
            router.navigate(['ppic/dashboard']);
        else if (user.department == departments.Finance_Accounts)
            router.navigate(['accounts/dashboard']);
        else
            router.navigate(['hrms/addressbook']);
    }
}
// Department
AuthorizedUser.Departments = new Departments();
// Designation
AuthorizedUser.ManagingDirector = 'managing director';
AuthorizedUser.GeneralManager = 'general manager';
AuthorizedUser.Manager = 'manager';
AuthorizedUser.DeputyManager = 'deputy manager';
AuthorizedUser.SalesDeputyGeneralManager = 'deputy general manager';
AuthorizedUser.SalesGeneralManager = 'general manager, sales';
AuthorizedUser.AssistantManager = 'assistant manager';
//# sourceMappingURL=AuthorizedUser.js.map
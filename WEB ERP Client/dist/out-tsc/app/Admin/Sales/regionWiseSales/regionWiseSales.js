var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component } from '@angular/core';
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { SalesReportService } from '../../../services/salesReport.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { RegionSales } from '../../../classes/RegionSales';
let RegionWiseSales = class RegionWiseSales {
    constructor(userService, salesService, authGuard) {
        this.userService = userService;
        this.salesService = salesService;
        this.authGuard = authGuard;
        this.message = "";
        this.errors = "";
        this.reportMonth = "";
    }
    ngOnInit() {
        AlertMessage.init();
        this.loadReport();
    }
    getDatePickerValues(e, status) {
        if (status == 1)
            this.dateFrom = e;
        else if (status == 2)
            this.dateTo = e;
        setTimeout(() => {
            this.loadReport();
        }, 100);
    }
    loadReport() {
        this.sales = null;
        this.reportTotal = null;
        this.reportMonth = Library.getFullMonthName(new Date(this.dateFrom).getMonth());
        this.salesService.getRegionWiseSales(this.dateFrom, this.dateTo)
            .subscribe(data => this.setReport(data), error => AlertMessage.Error = error);
    }
    setReport(data) {
        this.sales = [];
        this.dhaka1Total = this.getZoneWiseTotal(data, 'AA000');
        this.chittagongTotal = this.getZoneWiseTotal(data, 'AB000');
        this.dhaka2Total = this.getZoneWiseTotal(data, 'BA000');
        this.rajshahiTotal = this.getZoneWiseTotal(data, 'BB000');
        this.dhaka3Total = this.getZoneWiseTotal(data, 'CA000');
        this.khulnaTotal = this.getZoneWiseTotal(data, 'CB000');
        // console.log(this.dhaka1Total);
        // console.log(this.chittagongTotal);
        // console.log(this.dhaka2Total);
        // console.log(this.rajshahiTotal);
        // console.log(this.dhaka3Total);
        // console.log(this.khulnaTotal);
        var ZSMID = "";
        var ZSMName = "";
        var ZSMMobile = "";
        var ZoneID = "";
        var ZoneName = "";
        for (var x = 0; x < data.length; x++) {
            if ((data[x]['ZSMName'] != ZSMName)) {
                ZSMID = data[x]['ZSMID'];
                ZSMName = data[x]['ZSMName'];
                ZSMMobile = data[x]['ZSMMobile'];
                ZoneID = data[x]['ZoneID'];
                ZoneName = data[x]['ZoneName'];
                data[x]['zoneIdrepeat'] = ZoneID;
            }
            else {
                data[x]['ZSMID'] = "";
                data[x]['ZSMName'] = "";
                data[x]['ZSMMobile'] = "";
                data[x]['ZoneID'] = "";
                data[x]['ZoneName'] = "";
                data[x]['zoneIdrepeat'] = ZoneID;
            }
        }
        for (var x = 0; x < data.length; x++) {
            data[x]['TotalSalesMTD'] = 0;
            data[x]['TotalSalesMTD'] = data[x].SalesGeneral + data[x].SalesInjectable + data[x].LabaidGeneral + data[x].LabaidInjectable;
            data[x]['Ach'] = 0;
            if (data[x].CommitedSales > 0)
                data[x]['Ach'] = (data[x].TotalSalesMTD / data[x].CommitedSales) * 100;
            data[x]['Productivity'] = 0;
            if (data[x].MPONo > 0)
                data[x]['Productivity'] = (data[x].TotalSalesMTD / data[x].MPONo);
            data[x]['RegionShare'] = 0;
            data[x]['LabaidTotal'] = 0;
            data[x]['LabaidTotal'] = data[x].LabaidGeneral + data[x].LabaidInjectable;
            data[x]['LabaidContribution'] = 0;
            if (data[x].TotalSalesMTD > 0)
                data[x]['LabaidContribution'] = (data[x].LabaidTotal / data[x].TotalSalesMTD) * 100;
            data[x]['ExpectedSales'] = 0;
            data[x]['ExpectedSales'] = data[x].CommitedSales - data[x].TotalSalesMTD;
            data[x]['TotalSalesToday'] = 0;
            data[x]['TotalSalesToday'] = data[x].SalesGeneralToday + data[x].SalesInjectableToday + data[x].LabaidGeneralToDay + data[x].LabaidInjectableToDay;
            data[x]['ToDayPlanAch'] = 0;
            if (data[x].PlanToDay > 0)
                data[x]['ToDayPlanAch'] = (data[x].TotalSalesToday / data[x].PlanToDay) * 100;
            data[x]['LabaidTotalToday'] = 0;
            data[x]['LabaidTotalToday'] = data[x].LabaidGeneralToDay + data[x].LabaidInjectableToDay;
            data[x]['Difference'] = 0;
            data[x]['Difference'] = data[x].TotalSalesMTD - data[x].SalesMay;
            data[x]['ProductivityOfMay'] = 0;
            if (data[x].NoOfMPOMay > 0)
                data[x].ProductivityOfMay = data[x].SalesMay / data[x].NoOfMPOMay;
        }
        var t = 0;
        for (var x = 0; x < data.length; x++) {
            t += data[x].TotalSalesMTD;
        }
        for (var x = 0; x < data.length; x++) {
            data[x]['RegionShare'] = (data[x].TotalSalesMTD / t) * 100;
        }
        this.sales = data;
        this.getReportTotal(this.sales);
        this.dhaka1Total = this.getZoneWiseTotal(data, 'AA000');
        this.chittagongTotal = this.getZoneWiseTotal(data, 'AB000');
        this.dhaka2Total = this.getZoneWiseTotal(data, 'BA000');
        this.rajshahiTotal = this.getZoneWiseTotal(data, 'BB000');
        this.dhaka3Total = this.getZoneWiseTotal(data, 'CA000');
        this.khulnaTotal = this.getZoneWiseTotal(data, 'CB000');
    }
    getReportTotal(data) {
        var item = new RegionSales();
        item.MPONo = 0;
        item.CommitedSales = 0;
        //<!-- MTD -->
        item.PlanMonthly = 0;
        item.TotalSalesMTD = 0;
        item.Ach = 0;
        item.Productivity = 0;
        item.RegionShare = 0;
        item.LabaidTotal = 0;
        item.LabaidContribution = 0;
        item.MTDTransitCollection = 0;
        item.MTDFinalCollection = 0;
        item.ExpectedSales = 0;
        //<!-- To Day -->
        item.PlanToDay = 0;
        item.TotalSalesToday = 0;
        item.ToDayPlanAch = 0;
        item.LabaidTotalToday = 0;
        item.TodayTransitCollection = 0;
        item.TodayFinalCollection = 0;
        //<!-- month mtd comparison -->
        item.SalesMay = 0;
        item.Difference = 0;
        item.NoOfMPOMay = 0;
        item.ProductivityOfMay = 0;
        for (var x = 0; x < data.length; x++) {
            if (!isNaN(data[x].MPONo))
                item.MPONo += parseFloat(data[x].MPONo);
            if (!isNaN(data[x].CommitedSales))
                item.CommitedSales += parseFloat(data[x].CommitedSales);
            if (!isNaN(data[x].PlanMonthly))
                item.PlanMonthly += parseFloat(data[x].PlanMonthly);
            if (!isNaN(data[x].TotalSalesMTD))
                item.TotalSalesMTD += parseFloat(data[x].TotalSalesMTD);
            //if(!isNaN(data[x].Ach)) 					item.Ach += parseFloat(data[x].Ach);
            //if(!isNaN(data[x].Productivity)) 			item.Productivity += parseFloat(data[x].Productivity);
            if (!isNaN(data[x].RegionShare))
                item.RegionShare += parseFloat(data[x].RegionShare);
            if (!isNaN(data[x].LabaidTotal))
                item.LabaidTotal += parseFloat(data[x].LabaidTotal);
            //if(!isNaN(data[x].LabaidContribution)) 		item.LabaidContribution += parseFloat(data[x].LabaidContribution);
            if (!isNaN(data[x].MTDTransitCollection))
                item.MTDTransitCollection += parseFloat(data[x].MTDTransitCollection);
            if (!isNaN(data[x].MTDFinalCollection))
                item.MTDFinalCollection += parseFloat(data[x].MTDFinalCollection);
            if (!isNaN(data[x].ExpectedSales))
                item.ExpectedSales += parseFloat(data[x].ExpectedSales);
            if (!isNaN(data[x].PlanToDay))
                item.PlanToDay += parseFloat(data[x].PlanToDay);
            if (!isNaN(data[x].TotalSalesToday))
                item.TotalSalesToday += parseFloat(data[x].TotalSalesToday);
            //if(!isNaN(data[x].ToDayPlanAch))			item.ToDayPlanAch += parseFloat(data[x].ToDayPlanAch);
            if (!isNaN(data[x].LabaidTotalToday))
                item.LabaidTotalToday += parseFloat(data[x].LabaidTotalToday);
            if (!isNaN(data[x].TodayTransitCollection))
                item.TodayTransitCollection += parseFloat(data[x].TodayTransitCollection);
            if (!isNaN(data[x].TodayFinalCollection))
                item.TodayFinalCollection += parseFloat(data[x].TodayFinalCollection);
            if (!isNaN(data[x].SalesMay))
                item.SalesMay += parseFloat(data[x].SalesMay);
            if (!isNaN(data[x].Difference))
                item.Difference += parseFloat(data[x].Difference);
            if (!isNaN(data[x].NoOfMPOMay))
                item.NoOfMPOMay += parseFloat(data[x].NoOfMPOMay);
            //if(!isNaN(data[x].ProductivityOfMay)) 	item.ProductivityOfMay += parseFloat(data[x].ProductivityOfMay);
        }
        if (item.CommitedSales > 0)
            item.Ach = (item.TotalSalesMTD / item.CommitedSales) * 100;
        if (item.MPONo > 0)
            item.Productivity = (item.TotalSalesMTD / item.MPONo);
        if (item.PlanToDay > 0)
            item.ToDayPlanAch = (item.TotalSalesToday / item.PlanToDay) * 100;
        if (item.NoOfMPOMay > 0)
            item.ProductivityOfMay = (item.SalesMay / item.NoOfMPOMay);
        if (item.TotalSalesMTD > 0)
            item.LabaidContribution = (item.LabaidTotal / item.TotalSalesMTD) * 100;
        this.reportTotal = item;
        this.totalMonthToDateCollection = 0;
        var s = 0, t = 0;
        for (var x = 0; x < data.length; x++) {
            s += data[x].MTDTransitCollection;
            t += data[x].MTDFinalCollection;
        }
        this.totalMonthToDateCollection = s + t + data[0].MTDOtherCollection;
        this.totalTodayCollection = 0;
        var s = 0, t = 0;
        for (var x = 0; x < data.length; x++) {
            s += data[x].TodayFinalCollection;
            t += data[x].TodayTransitCollection;
        }
        this.totalTodayCollection = s + t + data[0].TodayOtherCollection;
        this.nationalSalesWithVat = 0;
        var s = 0;
        for (var x = 0; x < data.length; x++) {
            s += data[x].SaleswithVAT;
        }
        this.nationalSalesWithVat = s;
        this.growthFromPreviousMonth = 0;
        var s = 0, t = 0;
        for (var x = 0; x < data.length; x++) {
            s += data[x].SalesMay;
            t += data[x].TotalSalesMTD;
        }
        if (s > 0) {
            this.growthFromPreviousMonth = ((t - s) / s) * 100;
        }
    }
    getZoneWiseTotal(data, zoneid) {
        var item = new RegionSales();
        item.MPONo = 0;
        item.CommitedSales = 0;
        //<!-- MTD -->
        item.PlanMonthly = 0;
        item.TotalSalesMTD = 0;
        item.Ach = 0;
        item.Productivity = 0;
        item.RegionShare = 0;
        item.LabaidTotal = 0;
        item.LabaidContribution = 0;
        item.MTDTransitCollection = 0;
        item.MTDFinalCollection = 0;
        item.ExpectedSales = 0;
        //<!-- To Day -->
        item.PlanToDay = 0;
        item.TotalSalesToday = 0;
        item.ToDayPlanAch = 0;
        item.LabaidTotalToday = 0;
        item.TodayTransitCollection = 0;
        item.TodayFinalCollection = 0;
        //<!-- month mtd comparison -->
        item.SalesMay = 0;
        item.Difference = 0;
        item.NoOfMPOMay = 0;
        item.ProductivityOfMay = 0;
        for (var x = 0; x < data.length; x++) {
            if (data[x].zoneIdrepeat == zoneid) {
                if (!isNaN(data[x].MPONo))
                    item.MPONo += parseFloat(data[x].MPONo);
                if (!isNaN(data[x].CommitedSales))
                    item.CommitedSales += parseFloat(data[x].CommitedSales);
                if (!isNaN(data[x].PlanMonthly))
                    item.PlanMonthly += parseFloat(data[x].PlanMonthly);
                if (!isNaN(data[x].TotalSalesMTD))
                    item.TotalSalesMTD += parseFloat(data[x].TotalSalesMTD);
                // if(!isNaN(data[x].Ach)) 					item.Ach += parseFloat(data[x].Ach);
                //if(!isNaN(data[x].Productivity)) 			item.Productivity += parseFloat(data[x].Productivity);
                if (!isNaN(data[x].RegionShare))
                    item.RegionShare += parseFloat(data[x].RegionShare);
                if (!isNaN(data[x].LabaidTotal))
                    item.LabaidTotal += parseFloat(data[x].LabaidTotal);
                if (!isNaN(data[x].LabaidContribution))
                    item.LabaidContribution += parseFloat(data[x].LabaidContribution);
                if (!isNaN(data[x].MTDTransitCollection))
                    item.MTDTransitCollection += parseFloat(data[x].MTDTransitCollection);
                if (!isNaN(data[x].MTDFinalCollection))
                    item.MTDFinalCollection += parseFloat(data[x].MTDFinalCollection);
                if (!isNaN(data[x].ExpectedSales))
                    item.ExpectedSales += parseFloat(data[x].ExpectedSales);
                if (!isNaN(data[x].PlanToDay))
                    item.PlanToDay += parseFloat(data[x].PlanToDay);
                if (!isNaN(data[x].TotalSalesToday))
                    item.TotalSalesToday += parseFloat(data[x].TotalSalesToday);
                //if(!isNaN(data[x].ToDayPlanAch))			item.ToDayPlanAch += parseFloat(data[x].ToDayPlanAch);
                if (!isNaN(data[x].LabaidTotalToday))
                    item.LabaidTotalToday += parseFloat(data[x].LabaidTotalToday);
                if (!isNaN(data[x].TodayTransitCollection))
                    item.TodayTransitCollection += parseFloat(data[x].TodayTransitCollection);
                if (!isNaN(data[x].TodayFinalCollection))
                    item.TodayFinalCollection += parseFloat(data[x].TodayFinalCollection);
                if (!isNaN(data[x].SalesMay))
                    item.SalesMay += parseFloat(data[x].SalesMay);
                if (!isNaN(data[x].Difference))
                    item.Difference += parseFloat(data[x].Difference);
                if (!isNaN(data[x].NoOfMPOMay))
                    item.NoOfMPOMay += parseFloat(data[x].NoOfMPOMay);
                //if(!isNaN(data[x].ProductivityOfMay)) 	item.ProductivityOfMay += parseFloat(data[x].ProductivityOfMay);
            }
        }
        if (item.CommitedSales > 0)
            item.Ach = (item.TotalSalesMTD / item.CommitedSales) * 100;
        if (item.MPONo > 0)
            item.Productivity = (item.TotalSalesMTD / item.MPONo);
        if (item.PlanToDay > 0)
            item.ToDayPlanAch = (item.TotalSalesToday / item.PlanToDay) * 100;
        if (item.NoOfMPOMay > 0)
            item.ProductivityOfMay = (item.SalesMay / item.NoOfMPOMay);
        return item;
    }
}; // END of Main Class
RegionWiseSales = __decorate([
    Component({
        templateUrl: 'regionWiseSales.html',
        styles: [`
    	.greyBG {
        	background-color: #ededed !important;
		}
	`]
    }),
    __metadata("design:paramtypes", [UserService, SalesReportService, AuthGuard])
], RegionWiseSales);
export { RegionWiseSales };
//# sourceMappingURL=regionWiseSales.js.map
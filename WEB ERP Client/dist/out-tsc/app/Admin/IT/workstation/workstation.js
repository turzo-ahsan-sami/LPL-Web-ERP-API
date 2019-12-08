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
import { Router } from '@angular/router';
import { AlertMessage } from "../../../library/AlertMessage";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
//Service
import { WorkstationService } from '../../../services/workstation.service';
let Workstation = class Workstation {
    constructor(router, authGuard, workstationService) {
        this.router = router;
        this.authGuard = authGuard;
        this.workstationService = workstationService;
        this.message = "";
        this.errors = "";
        this.offlineTotal = 0;
        this.onlineTotal = 0;
    }
    ngOnInit() {
        this.loadWorkstations();
    }
    loadWorkstations() {
        this.message = "Loading workstation list. Please wait ...";
        this.workstationService.getWorkstationList()
            .subscribe(data => this.setReport(data), error => AlertMessage.Error = error);
    }
    setReport(data) {
        this.message = "";
        if (data == null)
            return;
        this.workstations = data;
        this.offlineTotal = 0;
        this.onlineTotal = 0;
        for (var x = 0; x < data.length; x++) {
            if (data[x].IsAvailable)
                this.onlineTotal++;
            else
                this.offlineTotal++;
        }
    }
    autoLoadData() {
        this.loadWorkstations();
    }
};
Workstation = __decorate([
    Component({
        templateUrl: 'workstation.html'
    }),
    __metadata("design:paramtypes", [Router, AuthGuard, WorkstationService])
], Workstation);
export { Workstation };
//# sourceMappingURL=workstation.js.map
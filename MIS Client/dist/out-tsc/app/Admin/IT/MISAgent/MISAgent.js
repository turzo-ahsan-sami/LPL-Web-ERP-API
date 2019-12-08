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
import { Config } from "../../../config";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { MISService } from '../../../services/mis.service';
let MISAgent = class MISAgent {
    constructor(userService, misService) {
        this.userService = userService;
        this.misService = misService;
        this.isAgentActive = false;
    }
    ngOnInit() {
    }
    toggleMISAgent() {
        if (this.isAgentActive)
            this.isAgentActive = false;
        else
            this.isAgentActive = true;
        if (this.isAgentActive)
            this.checkAndRunMISAgent();
    }
    checkAndRunMISAgent() {
        if (!this.isAgentActive)
            return;
        setTimeout(() => {
            if (this.isAgentActive) {
                this.checkAndRunMISAgent();
                console.log("Checking task to execute");
                let hour = moment().get('hour');
                if (hour > 7 && hour <= 17)
                    this.executeTask();
            }
        }, 600000);
    }
    executeTask() {
        this.misService.checkNewGRN()
            .subscribe(data => Config.log(data), error => AlertMessage.Error = error);
    }
};
MISAgent = __decorate([
    Component({
        templateUrl: 'MISAgent.html'
    }),
    __metadata("design:paramtypes", [UserService, MISService])
], MISAgent);
export { MISAgent };
//# sourceMappingURL=MISAgent.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component, Input } from '@angular/core';
let InlineMessage = class InlineMessage {
    constructor() {
        this.Message = "";
        this.MessageType = "";
    }
    ngOnInit() {
        // /		this.MessageType = 'im'
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], InlineMessage.prototype, "Message", void 0);
__decorate([
    Input(),
    __metadata("design:type", String)
], InlineMessage.prototype, "MessageType", void 0);
InlineMessage = __decorate([
    Component({
        templateUrl: 'InlineMessage.html',
        selector: 'InlineMessage'
    }),
    __metadata("design:paramtypes", [])
], InlineMessage);
export { InlineMessage };
//# sourceMappingURL=InlineMessage.js.map
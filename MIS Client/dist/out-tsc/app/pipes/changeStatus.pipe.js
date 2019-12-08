var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Pipe } from '@angular/core';
let ChangeStatusPipe = class ChangeStatusPipe {
    transform(value, value2) {
        if (value == NaN || value == undefined)
            return "";
        var changeVal = value - value2;
        if (changeVal > 0)
            return "text-success";
        else if (changeVal < 0)
            return "text-danger";
        else
            return "";
    }
};
ChangeStatusPipe = __decorate([
    Pipe({ name: 'ChangeStatus' })
], ChangeStatusPipe);
export { ChangeStatusPipe };
//# sourceMappingURL=changeStatus.pipe.js.map
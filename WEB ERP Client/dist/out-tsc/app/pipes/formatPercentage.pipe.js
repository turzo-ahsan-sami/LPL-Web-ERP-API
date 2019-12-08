var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Pipe } from '@angular/core';
let Format_Percentage = class Format_Percentage {
    transform(value) {
        if (value == NaN || value == undefined || value == null)
            return "";
        if (value < 1000)
            return Math.round(value).toLocaleString('en-IN');
        else {
            return "999+";
        }
    }
};
Format_Percentage = __decorate([
    Pipe({ name: 'FormatPercentage' })
], Format_Percentage);
export { Format_Percentage };
//# sourceMappingURL=formatPercentage.pipe.js.map
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Pipe } from '@angular/core';
let Leox_CurrencyPipe = class Leox_CurrencyPipe {
    transform(value) {
        if (value == NaN || value == undefined)
            return "";
        // if(value<1000) return value.toString();
        // else {
        //     if(value<1000000) return Math.round(value/1000).toString() + " k";
        //     else return Math.round(value/100000).toString() + " m";
        // }
        return Math.round(value).toLocaleString('en-IN');
    }
};
Leox_CurrencyPipe = __decorate([
    Pipe({ name: 'LeoxCurrency' })
], Leox_CurrencyPipe);
export { Leox_CurrencyPipe };
//# sourceMappingURL=currency.pipe.js.map
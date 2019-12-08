var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Pipe } from '@angular/core';
import { Library } from '../library/library';
let DaysFromDatePipe = class DaysFromDatePipe {
    transform(FromDate, CountAge) {
        if (CountAge == true)
            return Library.valueInt(moment().diff(FromDate, 'days'));
        else
            return Library.valueInt(moment(FromDate).diff(moment().today, 'days'));
    }
};
DaysFromDatePipe = __decorate([
    Pipe({ name: 'DaysFromDate' })
], DaysFromDatePipe);
export { DaysFromDatePipe };
//# sourceMappingURL=DaysFromDate.pipe.js.map
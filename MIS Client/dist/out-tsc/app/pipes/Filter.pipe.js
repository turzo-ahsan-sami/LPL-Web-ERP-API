var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Pipe } from '@angular/core';
let FilterPipe = class FilterPipe {
    transform(Data, searchText) {
        if (!Data) {
            return [];
        }
        if (!searchText) {
            return Data;
        }
        const searchTerm = searchText.trim().toLowerCase();
        const keys = Object.keys(Data[0]).map(k => k.toLowerCase());
        let filteredList = Data.filter((item) => {
            var values = Object.values(item);
            var flag = false;
            values.forEach((val) => {
                if (val) {
                    if (val.toString().toLowerCase().indexOf(searchTerm) > -1) {
                        flag = true;
                        return;
                    }
                }
            });
            if (flag)
                return item;
        });
        return filteredList;
    }
};
FilterPipe = __decorate([
    Pipe({
        name: 'searchFilter'
    })
], FilterPipe);
export { FilterPipe };
//# sourceMappingURL=Filter.pipe.js.map
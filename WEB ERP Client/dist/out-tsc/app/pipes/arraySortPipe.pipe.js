var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Pipe } from "@angular/core";
let ArraySortPipe = class ArraySortPipe {
    //   transform(array: any[], field: string): any[] {
    //     array.sort((a: any, b: any) => {
    //       if (a[field] < b[field]) {
    //         return -1;
    //       } else if (a[field] > b[field]) {
    //         return 1;
    //       } else {
    //         return 0;
    //       }
    //     });
    //     return array;
    //   }
    transform(array, orderField, orderType) {
        array.sort((a, b) => {
            let ae = a[orderField];
            let be = b[orderField];
            if (ae == undefined && be == undefined)
                return 0;
            if (ae == undefined && be != undefined)
                return orderType ? 1 : -1;
            if (ae != undefined && be == undefined)
                return orderType ? -1 : 1;
            if (ae == be)
                return 0;
            return orderType ? (ae.toString().toLowerCase() > be.toString().toLowerCase() ? -1 : 1) : (be.toString().toLowerCase() > ae.toString().toLowerCase() ? -1 : 1);
        });
        return array;
    }
};
ArraySortPipe = __decorate([
    Pipe({
        name: "sort"
    })
], ArraySortPipe);
export { ArraySortPipe };
//# sourceMappingURL=arraySortPipe.pipe.js.map
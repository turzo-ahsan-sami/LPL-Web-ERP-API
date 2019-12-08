var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Pipe } from '@angular/core';
let ValueInShort = class ValueInShort {
    transform(Value) {
        if (Value == undefined)
            return "";
        if (Value == 0)
            return "";
        var newVal = "";
        //return (Value/100000.0) + " lacs";  
        if (Value >= 1000 && Value < 100000) {
            newVal = (Value / 1000.0).toString();
            return newVal.substr(0, newVal.indexOf(".") + 3) + " T";
        }
        else if (Value >= 100000 && Value < 10000000) {
            newVal = (Value / 100000.0).toString();
            return newVal.substr(0, newVal.indexOf(".") + 3) + " L";
        }
        else if (Value >= 10000000) {
            newVal = (Value / 10000000.0).toString();
            return newVal.substr(0, newVal.indexOf(".") + 3) + " C";
        }
        else
            return Value.toString();
    }
};
ValueInShort = __decorate([
    Pipe({ name: 'ValueInShort' })
], ValueInShort);
export { ValueInShort };
//# sourceMappingURL=ValueInShort.pipe.js.map
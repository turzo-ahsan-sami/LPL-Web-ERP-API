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
import { Library } from "../../../library/library";
let DataFormat = class DataFormat {
    constructor() {
        this.Type = 'qty-l';
        this.UOM = '';
        this.Currency = '';
        this.Name = '';
        this.Source = '';
        this.AdditionalInformation = null;
    }
    ngOnInit() {
        // console.log(this.Value);
    }
    // Source
    getSource(source) {
        if (Library.isNullOrEmpty(source))
            return '';
        else if (source == 'Local')
            return 'L';
        else if (source == 'Import')
            return 'I';
        else if (source == 'Local/Import')
            return 'L/I';
    }
    // Version
    getVersionNo(VersionNo) {
        if (!Library.isNullOrEmpty(VersionNo))
            return "| Version: " + VersionNo;
    }
    // Grade
    getMaterialGrade(Grade) {
        if (!Library.isNullOrEmpty(Grade))
            return "| Grade: " + Grade;
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], DataFormat.prototype, "Type", void 0);
__decorate([
    Input(),
    __metadata("design:type", Object)
], DataFormat.prototype, "Value", void 0);
__decorate([
    Input(),
    __metadata("design:type", String)
], DataFormat.prototype, "UOM", void 0);
__decorate([
    Input(),
    __metadata("design:type", String)
], DataFormat.prototype, "Currency", void 0);
__decorate([
    Input(),
    __metadata("design:type", Object)
], DataFormat.prototype, "Code", void 0);
__decorate([
    Input(),
    __metadata("design:type", String)
], DataFormat.prototype, "Name", void 0);
__decorate([
    Input(),
    __metadata("design:type", String)
], DataFormat.prototype, "Source", void 0);
__decorate([
    Input(),
    __metadata("design:type", Object)
], DataFormat.prototype, "TopContent", void 0);
__decorate([
    Input(),
    __metadata("design:type", Object)
], DataFormat.prototype, "BottomContent", void 0);
__decorate([
    Input(),
    __metadata("design:type", Object)
], DataFormat.prototype, "AdditionalInformation", void 0);
DataFormat = __decorate([
    Component({
        templateUrl: 'DataFormat.html',
        selector: 'DF'
    }),
    __metadata("design:paramtypes", [])
], DataFormat);
export { DataFormat };
//# sourceMappingURL=DataFormat.js.map
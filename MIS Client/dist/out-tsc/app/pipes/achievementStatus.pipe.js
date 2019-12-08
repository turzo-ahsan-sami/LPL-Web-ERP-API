var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Pipe } from '@angular/core';
let AchievementStatusPipe = class AchievementStatusPipe {
    transform(value) {
        if (value == NaN || value == undefined)
            return "";
        if (value >= 100)
            return "text-success";
        else if (value < 20)
            return "text-warning";
        else
            return "";
    }
};
AchievementStatusPipe = __decorate([
    Pipe({ name: 'AchievementStatus' })
], AchievementStatusPipe);
export { AchievementStatusPipe };
//# sourceMappingURL=achievementStatus.pipe.js.map
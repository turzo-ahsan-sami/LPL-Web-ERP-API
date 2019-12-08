var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Pipe } from '@angular/core';
let LimitTextPipe = class LimitTextPipe {
    transform(ExceptionDetails, NumberOfCharacters) {
        return (ExceptionDetails.length > NumberOfCharacters) ? ExceptionDetails.substr(0, NumberOfCharacters) + " ... click to see more" : ExceptionDetails;
    }
};
LimitTextPipe = __decorate([
    Pipe({ name: 'LimitText' })
], LimitTextPipe);
export { LimitTextPipe };
//# sourceMappingURL=limitText.pipe.js.map
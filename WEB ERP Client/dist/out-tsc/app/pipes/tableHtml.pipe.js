var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Pipe } from '@angular/core';
let TableHtmlPipe = class TableHtmlPipe {
    transform(value) {
        var html = "<table class='table table-borderless'>";
        html += "<tbody>";
        var vl = value.split(',');
        for (var x = 0; x < vl.length; x++) {
            var tds = vl[x].split(':');
            html += "<tr><td>" + tds[0] + "</td><td>" + tds[1] + "</td></tr>";
        }
        html += "</tbody></table>";
        return html;
    }
};
TableHtmlPipe = __decorate([
    Pipe({ name: 'TableHtml' })
], TableHtmlPipe);
export { TableHtmlPipe };
//# sourceMappingURL=tableHtml.pipe.js.map
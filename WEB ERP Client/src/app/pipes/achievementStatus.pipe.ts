import { Pipe, PipeTransform } from '@angular/core';

@Pipe({name:'AchievementStatus'})
export class AchievementStatusPipe implements PipeTransform{
    transform(value:number):string{
        if(value==NaN || value==undefined) return "";
        if(value>=100) return "text-success";
        else if(value<20) return "text-warning";
        else return "";        
    }
}
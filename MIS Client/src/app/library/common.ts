import { Departments } from '../classes/Departments.class';
import { Library } from './library';
import { AlertMessage } from './AlertMessage';

import { from, of, zip } from 'rxjs';
import { groupBy, mergeMap, toArray } from 'rxjs/operators';

declare var $ :any;
declare var moment :any;

let department = new Departments();

export class Common{
	

    public static SQLDateFormat = 'YYYY-MM-DD';


    
    public static isItLogin(EmployeeDepartment: string) : boolean{
        if(EmployeeDepartment == department.Information_Technology) return true;
        else return false;
    }
    
    public static isHeadOffice(OfficeLocation: string) : boolean{
        if(OfficeLocation == "HO") return true;
        else return false;
    }

    public static isSalesManager(locationlevel: string) : boolean{
        if(locationlevel == "ZM") return true;
        else return false;
    }

    public static isRSM(locationlevel: string) : boolean{
        if(locationlevel == "RM") return true;
        else return false;
    }

    public static isAreaManager(locationlevel: string) : boolean{
        if(locationlevel == "AM") return true;
        else return false;
    }
    
    public static isMPO(locationlevel: string) : boolean{
        if(locationlevel == "TM") return true;
        else return false;
    }
    
    public static isDIC(usercode: string) : boolean{
        
        var dmo = usercode.split('_');
        if(dmo[1] == "DMO") return true;
        else return false;
    }

    public static generateNextMonths(num: number){

        var months: {
			MonthNo: number,
			MonthName: string,
		}[] = [];

        for(var x=1; x<=num; x++){
            months.push({
                MonthNo: x,
                MonthName: moment().add(x-1, 'months').format('MMM YY')
            });
        }
        return months;
    }


    public static generate12Months(){
        var months: {
			MonthNo: number,
			MonthName: string,
		}[] = [];

        for(var x=1; x<=12; x++){
            months.push({
                MonthNo: x,
                MonthName: moment().startOf('year').add(x-1, 'months').format('MMM YY')
            });
        }
        return months;
        //return moment.monthsShort();
    }
    
    public static generateLast_N_Months(N: number){
        var months: {
			MonthNo: number,
            MonthName: string,
            IsSelected: boolean
		}[] = [];

        for(var x=0; x<=N; x++){
            months.push({
                MonthNo: x,
                MonthName: moment().subtract(x, 'months').format('MMM YYYY'),
                IsSelected: false
            });
        }
        return months;
        //return moment.monthsShort();
    }





    public static removeDuplicates(arr, property) {
		// return myArr.filter((obj, pos, arr) => {
		// 	return arr.map(mapObj => mapObj[prop]).indexOf(obj[prop]) === pos;
        // });
        
        return arr.filter((item, position, filtered) => filtered.map(r => r[property]).indexOf(item[property]) === position)
	}


	public static removeNull(myArr, prop){
        for(var x=0; x<myArr.length; x++){
			if(myArr[x].prop == null) myArr.splice(x,1);
        }
        return myArr;
	}



    public static generateParameterName(parameterName: string, num: number){
        var parameterName = parameterName+num;
        return parameterName;
    }


    public static calculateTotal(arrayList, parameterName:string){
        var total = 0;
        for(var x=0; x<arrayList.length; x++){
            total += Library.valueDouble(arrayList[x][parameterName]);
        }
        return total;
    }



    public static getDatepickerValue(datepicker: string){
        return Library.getDatePart($(datepicker).val(), 0);
    }


    public static setGroupRowReturnTotal(Data: any[], PropertyName: string, TotalPropertyName: string): number {
        Data = Library.sortArray(Data, PropertyName);
        var TotalValue = 0;
        var ColumnValue = "";
		for(var x=0; x< Data.length; x++)
		{			
			TotalValue += Library.valueDouble(Data[x][TotalPropertyName]);
			Data[x][PropertyName] != ColumnValue ? ColumnValue = Data[x][PropertyName] : Data[x][PropertyName] = "";
        }
        return TotalValue;
    }
    
    
    public static setGroupRow(Data: any[], PropertyName: string) {
        Data = Library.sortArrayAsc(Data, PropertyName);
        var ColumnValue = "";
		for(var x=0; x< Data.length; x++) Data[x][PropertyName] != ColumnValue ? ColumnValue = Data[x][PropertyName] : Data[x][PropertyName] = "";
    }

    public static groupBy(xs, f) {
		return xs.reduce((r, v, i, a, k = f(v)) => ((r[k] || (r[k] = [])).push(v), r), {});
    }
    
    public static GroupByProperty(Data: any[], Propertyname: string){
        var groupedData = [];
        if(Library.getLength(Data) == 0) return groupedData;
        Data = Library.sortArrayAsc(Data, Propertyname);
        from(Data).pipe(
			groupBy(item => item[Propertyname]),
			mergeMap(group => group.pipe(toArray()))
        ).subscribe(val => groupedData.push(val));        
        return groupedData;
    }

    public static getActualFreeStock(CurrentFreeStock: number, QuarantineQuantity: number, BookingQuantity: number){
        if(CurrentFreeStock==null) CurrentFreeStock = 0;
        if( QuarantineQuantity == null) QuarantineQuantity  = 0;
        if( BookingQuantity == null) BookingQuantity  = 0;
        return (CurrentFreeStock + QuarantineQuantity) - BookingQuantity;
    }

    public static getAvailableQuantity(ActualFreeStock: number, BatchRequiredQuantity: number){
        if(ActualFreeStock==null) ActualFreeStock = 0;
        if( BatchRequiredQuantity == null) BatchRequiredQuantity  = 0;
        return ActualFreeStock - BatchRequiredQuantity;
    }

    public static getNewRequisitionQuantity(ActualFreeStock: number, BatchRequiredQuantity: number, RequisitionQuantity: number){
        if(ActualFreeStock==null) ActualFreeStock = 0;
        if(RequisitionQuantity==null) RequisitionQuantity = 0;
        if( BatchRequiredQuantity == null) BatchRequiredQuantity  = 0;
        var AvailableQuantity = this.getAvailableQuantity(ActualFreeStock , BatchRequiredQuantity);

        if(AvailableQuantity>0) return 0;
        
        AvailableQuantity = Math.abs(AvailableQuantity);
        if(RequisitionQuantity > AvailableQuantity) return  0;
        return  AvailableQuantity - RequisitionQuantity;        
    }

    public static setHideShow(Data: any[], PropertyName: string, FlagColumnName: string, FlagValue: boolean) {
		for(var x=0; x< Data.length; x++) Library.valueDouble(Data[x][PropertyName])>0  ? Data[x][FlagColumnName] = true : Data[x][FlagColumnName] = FlagValue;
    }

    public static clearSelection(Data: any[], ColumnName: string){
		for(var x=0;x<Data.length;x++) Data[x][ColumnName] = false;
    }
    
    
    public static AgeCalculation(Data: any[], SavePropertyName: string, DateProperty: string) {
        
        Data.forEach(function(item){
            item[SavePropertyName] = Common.daysDifference(moment(item[DateProperty]));
        });
    }

    public static daysDifference(fromDate: any) {
        return Library.valueInt( moment().diff(fromDate, 'days'));        
	}

    public static FindCommonElement(Data1: any[], Data2: any[], Property: string) {
        var NewProperty = 'IsCommon' + Property;
        for (var x = 0; x < Data1.length; x++) {
            Data1[x][NewProperty] = false;            
            for (var y = 0; y < Data2.length; y++) {
                if (Data1[x][Property] == Data2[y][Property]) Data1[x][NewProperty] = true;
            }
        }
    }

    public static filterData(Data: any[], ColumnName: string, FilterValue: any): any[]{
        if(FilterValue) return Data.filter(r => r[ColumnName] == FilterValue);
        else return Data;
    }


    public static jsonData(Data: any[]): any[]{
        return JSON.parse(JSON.stringify(Data));
    }

    public static ActualFreeStock(item: any): any {
		var actualFreeStock = Library.valueDouble(item.FreeStock) + Library.valueDouble(item.QuarantineQuantity) - Library.valueDouble(item.BookingQuantity);
		return actualFreeStock;
	}

    public static SearchFilter(Data: any[], searchText: string){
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
			var flag = false
			values.forEach((val) => {
				if (val) {
					if (val.toString().toLowerCase().indexOf(searchTerm) > -1) {
						flag = true;
						return;
					}
				}
			});
			if (flag) return item;
        });
        
        return filteredList;
    }
    
    public static PropertySearchFilter(Data: any[], propertyName: string, searchText: string){
        if (!Data) {
            return [];
        }
        
        if (!searchText) {
            return Data;
        }
        
        const searchTerm = searchText.trim().toLowerCase();

		Data = Data.filter(function (item) {
            return item[propertyName].toString().toLowerCase().includes(searchTerm);
        });
        
        return Data;
    }



    public static CalculatePriceQuantityTotalAmount(Data: any[], PriceColumnName : string, QuantityColumnName: string){

        Data['TotalAmount'] = 0;
        for(let item of Data){
            item['TotalAmount'] = Library.valueDouble(item[PriceColumnName]) * Library.valueDouble(item[QuantityColumnName]);
            Data['TotalAmount'] += item['TotalAmount'];
        }
    }

    public static DaysFromDate(FromDate:string, CountAge: boolean){
        if(CountAge==true) return Library.valueInt( moment().diff(FromDate, 'days'));
        else return  Library.valueInt( moment(FromDate).diff(moment().today, 'days'));
    }


    public static DifferenceBetweenDates(fromDate: any, todate: any) {
        return Library.valueInt( moment(todate).diff(fromDate, 'days'));        
    }
    
    public static generateNMonths(N: number){
        var months: {
			MonthNo: number,
			MonthName: string,
		}[] = [];

        for(var x=1; x<=N; x++){
            months.push({
                MonthNo: x,
                MonthName: moment().startOf('year').add(x-1, 'months').format('MMM YY')
            });
        }
        return months;
    }

  


    public static getDateRange(range: string){
        if (range == 'lastYear') {
			return (moment().subtract(1, 'years').startOf('year').format(this.SQLDateFormat));			
        }
        if (range == 'thisYear') {
			return (moment().startOf('year').format(this.SQLDateFormat));			
        }
		else if (range == 'year') {
			return (moment().subtract(1, 'year').date(1).format(this.SQLDateFormat));
		}
		else if (range == 'sixMonths') {
			return (moment().subtract(5, 'months').date(1).format(this.SQLDateFormat));
		}
		else if (range == 'threeMonths') {
			return (moment().subtract(2, 'months').date(1).format(this.SQLDateFormat));
		}
		else if (range == 'oneweek') {
			return (moment().subtract(7,'days').format(this.SQLDateFormat));
		}
		else if (range == 'lastMonth') {
			return (moment().subtract(1,'month').startOf('month').format(this.SQLDateFormat));
		}
		else if (range == 'currentMonth') {
			return (moment().startOf('month').format(this.SQLDateFormat));
		}
		else if (range == 'todate') {
			return ( moment().format(this.SQLDateFormat) );
		}		
    }


    public static CheckMin(data: any[], fieldname:string){
        data = data.filter(item => item[fieldname] != 0);
        return Math.min(...data.map(item => item[fieldname]));
	}    
    
    public static CheckMax(data: any[], fieldname:string){	
        data = data.filter(item => item[fieldname] != 0);
        return Math.max(...data.map(item => item[fieldname]));
	}  

    
    public static FindMaximum(data: any[], fieldName: string){
        if(Library.getLength(data) == 0) return;
        data.forEach(item => { item[fieldName] = Library.isNullOrEmpty(item[fieldName]) ? '0' : item[fieldName] });
        var maximum = data[0][fieldName]; 
        data.forEach(item => { maximum = item[fieldName] > maximum ? item[fieldName] : maximum });
        return maximum;
    }
    
    public static FindMinimum(data: any[], fieldName: string){
        if(Library.getLength(data) == 0) return;
        data.forEach(item => { item[fieldName] = Library.isNullOrEmpty(item[fieldName]) ? '0' : item[fieldName] });
        var minimum = data[0][fieldName]; 
        data.forEach(item => { minimum = item[fieldName] < minimum ? item[fieldName] : minimum });
        return minimum;
    }

}
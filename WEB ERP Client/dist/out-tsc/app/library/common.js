import { Departments } from '../classes/Departments.class';
import { Library } from './library';
import { AlertMessage } from './AlertMessage';
import { from } from 'rxjs';
import { groupBy, mergeMap, toArray } from 'rxjs/operators';
let department = new Departments();
export class Common {
    static isItLogin(EmployeeDepartment) {
        if (EmployeeDepartment == department.Information_Technology)
            return true;
        else
            return false;
    }
    static isHeadOffice(OfficeLocation) {
        if (OfficeLocation == "HO")
            return true;
        else
            return false;
    }
    static isSalesManager(locationlevel) {
        if (locationlevel == "ZM")
            return true;
        else
            return false;
    }
    static isRSM(locationlevel) {
        if (locationlevel == "RM")
            return true;
        else
            return false;
    }
    static isAreaManager(locationlevel) {
        if (locationlevel == "AM")
            return true;
        else
            return false;
    }
    static isMPO(locationlevel) {
        if (locationlevel == "TM")
            return true;
        else
            return false;
    }
    static isDIC(usercode) {
        var dmo = usercode.split('_');
        if (dmo[1] == "DMO")
            return true;
        else
            return false;
    }
    static generateNextMonths(num) {
        var months = [];
        for (var x = 1; x <= num; x++) {
            months.push({
                MonthNo: x,
                MonthName: moment().add(x - 1, 'months').format('MMM YY')
            });
        }
        return months;
    }
    static generate12Months() {
        var months = [];
        for (var x = 1; x <= 12; x++) {
            months.push({
                MonthNo: x,
                MonthName: moment().startOf('year').add(x - 1, 'months').format('MMM YY')
            });
        }
        return months;
        //return moment.monthsShort();
    }
    static generateLast_N_Months(N) {
        var months = [];
        for (var x = 0; x <= N; x++) {
            months.push({
                MonthNo: x,
                MonthName: moment().subtract(x, 'months').format('MMM YYYY'),
                IsSelected: false
            });
        }
        return months;
        //return moment.monthsShort();
    }
    static removeDuplicates(myArr, prop) {
        return myArr.filter((obj, pos, arr) => {
            return arr.map(mapObj => mapObj[prop]).indexOf(obj[prop]) === pos;
        });
    }
    static removeNull(myArr, prop) {
        for (var x = 0; x < myArr.length; x++) {
            if (myArr[x].prop == null)
                myArr.splice(x, 1);
        }
        return myArr;
    }
    static generateParameterName(parameterName, num) {
        var parameterName = parameterName + num;
        return parameterName;
    }
    static calculateTotal(Data, parameterName) {
        var total = 0;
        if (Library.getLength(Data) == 0)
            return 0;
        for (var x = 0; x < Data.length; x++) {
            total += Library.valueDouble(Data[x][parameterName]);
        }
        return total;
    }
    static getDatepickerValue(datepicker) {
        return Library.getDatePart($(datepicker).val(), 0);
    }
    static setGroupRowReturnTotal(Data, PropertyName, TotalPropertyName) {
        Data = Library.sortArray(Data, PropertyName);
        var TotalValue = 0;
        var ColumnValue = "";
        for (var x = 0; x < Data.length; x++) {
            TotalValue += Library.valueDouble(Data[x][TotalPropertyName]);
            Data[x][PropertyName] != ColumnValue ? ColumnValue = Data[x][PropertyName] : Data[x][PropertyName] = "";
        }
        return TotalValue;
    }
    static setGroupRow(Data, PropertyName) {
        Data = Library.sortArrayAsc(Data, PropertyName);
        var ColumnValue = "";
        for (var x = 0; x < Data.length; x++)
            Data[x][PropertyName] != ColumnValue ? ColumnValue = Data[x][PropertyName] : Data[x][PropertyName] = "";
    }
    static groupBy(xs, f) {
        return xs.reduce((r, v, i, a, k = f(v)) => ((r[k] || (r[k] = [])).push(v), r), {});
    }
    static GroupByProperty(Data, Propertyname) {
        var groupedData = [];
        if (Library.getLength(Data) == 0)
            return groupedData;
        Data = Library.sortArrayAsc(Data, Propertyname);
        from(Data).pipe(groupBy(item => item[Propertyname]), mergeMap(group => group.pipe(toArray()))).subscribe(val => groupedData.push(val));
        return groupedData;
    }
    static getActualFreeStock(CurrentFreeStock, QuarantineQuantity, BookingQuantity) {
        if (CurrentFreeStock == null)
            CurrentFreeStock = 0;
        if (QuarantineQuantity == null)
            QuarantineQuantity = 0;
        if (BookingQuantity == null)
            BookingQuantity = 0;
        return (CurrentFreeStock + QuarantineQuantity) - BookingQuantity;
    }
    static getAvailableQuantity(ActualFreeStock, BatchRequiredQuantity) {
        if (ActualFreeStock == null)
            ActualFreeStock = 0;
        if (BatchRequiredQuantity == null)
            BatchRequiredQuantity = 0;
        return ActualFreeStock - BatchRequiredQuantity;
    }
    static getNewRequisitionQuantity(ActualFreeStock, BatchRequiredQuantity, RequisitionQuantity, POQuantity, PORemainingQuantity) {
        console.log(PORemainingQuantity);
        if (ActualFreeStock == null)
            ActualFreeStock = 0;
        if (RequisitionQuantity == null)
            RequisitionQuantity = 0;
        if (BatchRequiredQuantity == null)
            BatchRequiredQuantity = 0;
        var AvailableQuantity = this.getAvailableQuantity(ActualFreeStock, BatchRequiredQuantity);
        if (AvailableQuantity > 0)
            return 0;
        AvailableQuantity = Math.abs(AvailableQuantity);
        if (RequisitionQuantity > AvailableQuantity)
            return 0;
        var NewRequisitionQuantity;
        NewRequisitionQuantity = Library.valueDouble(AvailableQuantity) - Library.valueDouble(RequisitionQuantity) - Library.valueDouble(POQuantity) - Library.valueDouble(PORemainingQuantity);
        return NewRequisitionQuantity;
    }
    static setHideShow(Data, PropertyName, FlagColumnName, FlagValue) {
        for (var x = 0; x < Data.length; x++)
            Library.valueDouble(Data[x][PropertyName]) > 0 ? Data[x][FlagColumnName] = true : Data[x][FlagColumnName] = FlagValue;
    }
    static clearSelection(Data, ColumnName) {
        for (var x = 0; x < Data.length; x++)
            Data[x][ColumnName] = false;
    }
    static AgeCalculation(Data, SavePropertyName, DateProperty) {
        Data.forEach(function (item) {
            item[SavePropertyName] = Common.daysDifference(moment(item[DateProperty]));
        });
    }
    static daysDifference(fromDate) {
        return Library.valueInt(moment().diff(fromDate, 'days'));
    }
    static FindCommonElement(Data1, Data2, Property) {
        var NewProperty = 'IsCommon' + Property;
        for (var x = 0; x < Data1.length; x++) {
            Data1[x][NewProperty] = false;
            for (var y = 0; y < Data2.length; y++) {
                if (Data1[x][Property] == Data2[y][Property])
                    Data1[x][NewProperty] = true;
            }
        }
    }
    static filterData(Data, ColumnName, FilterValue) {
        if (FilterValue)
            return Data.filter(r => r[ColumnName] == FilterValue);
        else
            return Data;
    }
    static jsonData(Data) {
        return JSON.parse(JSON.stringify(Data));
    }
    static ActualFreeStock(item) {
        var actualFreeStock = Library.valueDouble(item.FreeStock) + Library.valueDouble(item.QuarantineQuantity) - Library.valueDouble(item.BookingQuantity);
        return actualFreeStock;
    }
    static SearchFilter(Data, searchText) {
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
    static setTagHistory(GroupName, DisplayName, KeyValue) {
        try {
            if (Library.isNullOrEmpty(DisplayName) || Library.isNullOrEmpty(KeyValue))
                return;
            var newItem = { GroupName: GroupName, DisplayName: DisplayName, KeyValue: KeyValue };
            var items;
            var allItem = localStorage.getItem('TagHistory');
            if (!Library.isNullOrEmpty(allItem))
                items = JSON.parse(allItem);
            else
                items = [];
            if (items.indexOf(newItem) == -1)
                items.push(newItem);
            localStorage.setItem('TagHistory', JSON.stringify(items));
        }
        catch (e) {
            console.log(e.message);
        }
    }
    static CalculatePriceQuantityTotalAmount(Data, PriceColumnName, QuantityColumnName) {
        Data['TotalAmount'] = 0;
        for (let item of Data) {
            item['TotalAmount'] = Library.valueDouble(item[PriceColumnName]) * Library.valueDouble(item[QuantityColumnName]);
            Data['TotalAmount'] += item['TotalAmount'];
        }
    }
    static DaysFromDate(FromDate, CountAge) {
        if (CountAge == true)
            return Library.valueInt(moment().diff(FromDate, 'days'));
        else
            return Library.valueInt(moment(FromDate).diff(moment().today, 'days'));
    }
    static PriceInWords(Value) {
        var vl = Value.toString();
        var n;
        var a = ['', 'one ', 'two ', 'three ', 'four ', 'five ', 'six ', 'seven ', 'eight ', 'nine ', 'ten ', 'eleven ', 'twelve ', 'thirteen ', 'fourteen ', 'fifteen ', 'sixteen ', 'seventeen ', 'eighteen ', 'nineteen '];
        var b = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
        if ((vl).length > 9)
            return 'overflow';
        n = ('000000000' + Value).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
        if (!n)
            return;
        var str = '';
        str += (n[1] != 0) ? (a[Number(n[1])] || b[n[1][0]] + ' ' + a[n[1][1]]) + 'crore ' : '';
        str += (n[2] != 0) ? (a[Number(n[2])] || b[n[2][0]] + ' ' + a[n[2][1]]) + 'lakh ' : '';
        str += (n[3] != 0) ? (a[Number(n[3])] || b[n[3][0]] + ' ' + a[n[3][1]]) + 'thousand ' : '';
        str += (n[4] != 0) ? (a[Number(n[4])] || b[n[4][0]] + ' ' + a[n[4][1]]) + 'hundred ' : '';
        str += (n[5] != 0) ? ((str != '') ? 'and ' : '') + (a[Number(n[5])] || b[n[5][0]] + ' ' + a[n[5][1]]) + 'only ' : '';
        return str;
    }
    static DifferenceBetweenDates(fromDate, todate) {
        return Library.valueInt(moment(todate).diff(fromDate, 'days'));
    }
    static generateNMonths(N) {
        var months = [];
        for (var x = 1; x <= N; x++) {
            months.push({
                MonthNo: x,
                MonthName: moment().startOf('year').add(x - 1, 'months').format('MMM YY')
            });
        }
        return months;
    }
    static getDateRange(range) {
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
            return (moment().subtract(7, 'days').format(this.SQLDateFormat));
        }
        else if (range == 'lastMonth') {
            return (moment().subtract(1, 'month').startOf('month').format(this.SQLDateFormat));
        }
        else if (range == 'currentMonth') {
            return (moment().startOf('month').format(this.SQLDateFormat));
        }
        else if (range == 'todate') {
            return (moment().format(this.SQLDateFormat));
        }
    }
    static getModuleNameFromCode(RefCode) {
        try {
            console.log(RefCode);
            if (Library.isNullOrEmpty(RefCode))
                return "";
            var preFix = RefCode.substr(0, 2).toUpperCase();
            if (preFix == "CS")
                return "CS";
            else if (preFix == "PO")
                return "PO";
            else if (preFix == "RD")
                return "RD";
            else if (preFix == "BD")
                return "BD";
            else if (preFix == "QD")
                return "QD";
            else if (preFix == "BM")
                return "BR";
            else if (preFix == "LP")
                return "QR";
            else if (preFix == "S-")
                return "SP";
            else if (RefCode.substr(0, 3) == "PR-")
                return "PR";
            else if (preFix == "L-")
                return "LC";
            else if (preFix == "PI")
                return "PI";
            else if (preFix == "JV")
                return "JV";
            else if (RefCode == "RetQty")
                return "RetQty";
            else {
                var preFix = RefCode.substr(0, 3).toUpperCase();
                if (preFix == "PP-" || preFix == "PS-" || preFix == "RMA" || preFix == "RME")
                    return "MP";
                else if (preFix == "SPO" || preFix == "QPO" || preFix == "PMD")
                    return "PO";
            }
            return "";
        }
        catch (_a) {
            return "";
        }
    }
    static setReferenceModule(ModuleName = '', RefCode) {
        if (Library.isNullOrEmpty(ModuleName))
            AlertMessage.ModuleName = Common.getModuleNameFromCode(RefCode);
        else
            AlertMessage.ModuleName = ModuleName;
        AlertMessage.RefCode = RefCode;
    }
    static CheckMin(data, fieldname) {
        data = data.filter(item => item[fieldname] != 0);
        return Math.min(...data.map(item => item[fieldname]));
    }
    static CheckMax(data, fieldname) {
        data = data.filter(item => item[fieldname] != 0);
        return Math.max(...data.map(item => item[fieldname]));
    }
    static FindMaximum(data, fieldName) {
        if (Library.getLength(data) == 0)
            return;
        data.forEach(item => { item[fieldName] = Library.isNullOrEmpty(item[fieldName]) ? '0' : item[fieldName]; });
        var maximum = data[0][fieldName];
        data.forEach(item => { maximum = item[fieldName] > maximum ? item[fieldName] : maximum; });
        return maximum;
    }
    static FindMinimum(data, fieldName) {
        if (Library.getLength(data) == 0)
            return;
        data.forEach(item => { item[fieldName] = Library.isNullOrEmpty(item[fieldName]) ? '0' : item[fieldName]; });
        var minimum = data[0][fieldName];
        data.forEach(item => { minimum = item[fieldName] < minimum ? item[fieldName] : minimum; });
        return minimum;
    }
    static getMaterialSpecs(material) {
        var materialSpec = "";
        if (Library.isNullOrEmpty(material.MaterialCode))
            return '';
        materialSpec += material.MaterialCode + " ";
        if (!Library.isNullOrEmpty(material.VersionNo))
            materialSpec += "| Ver. " + material.VersionNo + " ";
        if (!Library.isNullOrEmpty(material.MaterialGrade))
            materialSpec += "| Gr. " + material.MaterialGrade + " ";
        if (!Library.isNullOrEmpty(material.ModeOfShipment))
            materialSpec += "| MoS. " + material.ModeOfShipment + " ";
        if (!Library.isNullOrEmpty(material.Source))
            materialSpec += "| Src. " + material.Source + " ";
        if (!Library.isNullOrEmpty(material.DeliveryMode))
            materialSpec += "| Del Mode. " + material.DeliveryMode + " ";
        return materialSpec;
    }
}
Common.SQLDateFormat = 'YYYY-MM-DD';
//# sourceMappingURL=common.js.map
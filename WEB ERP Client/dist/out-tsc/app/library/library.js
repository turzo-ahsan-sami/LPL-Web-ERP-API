export class Library {
    // Expecting date as format (MM/dd/yyyy, 10/14/2017 ), out will be YYYY-MM-DD
    static convertToMySqlDate(dateValue) {
        if (dateValue == null || dateValue == "")
            return "";
        var dateArray = dateValue.split('/');
        if (dateArray[0].length <= 2)
            return dateArray[2] + "-" + dateArray[0] + "-" + dateArray[1];
        else
            return dateValue;
    }
    //Get days between two dates 
    static getDaysBetweenDates(startDate, endDate) {
        var d1 = new Date(startDate);
        var d2 = new Date(endDate);
        var timeDiff = Math.abs(d2.getTime() - d1.getTime());
        var diffDays = Math.ceil(timeDiff / (1000 * 3600 * 24));
        return diffDays;
    }
    static encodeParams(params) {
        let body = "";
        for (let key in params) {
            if (body.length) {
                body += "&";
            }
            body += key + "=";
            body += encodeURIComponent(params[key]);
        }
        return body;
    }
    static setLogout() {
        // localStorage.clear();
    }
    static encode(obj) {
        if (obj == null)
            return "";
        return btoa(JSON.stringify(obj));
    }
    static decode(str) {
        try {
            if (str == null || str.trim().length == 0)
                return null;
            return JSON.parse(atob(str));
        }
        catch (e) {
            return null;
        }
    }
    static getTodayDate() {
        var date = new Date();
        var dd = date.getDate();
        var mm = date.getMonth() + 1;
        var yyyy = date.getFullYear();
        if (dd <= 0)
            dd = 1;
        var day = dd.toString(), month = mm.toString();
        if (dd < 10) {
            day = '0' + dd;
        }
        if (mm < 10) {
            month = '0' + mm;
        }
        return month + '/' + day + '/' + yyyy;
    }
    static getYear(AddYear) {
        var date = new Date();
        var yyyy = date.getFullYear() + AddYear;
        return yyyy;
    }
    static getDay(AddDay) {
        var date = new Date();
        var day = date.getDate() + AddDay;
        return day;
    }
    static setDate(FromDate, AddDay) {
        var date = new Date(FromDate);
        var dd = date.getDate() + AddDay;
        var mm = date.getMonth() + 1;
        var yyyy = date.getFullYear();
        var day = dd.toString(), month = mm.toString();
        if (dd < 10) {
            day = '0' + dd;
        }
        if (mm < 10) {
            month = '0' + mm;
        }
        return month + '/' + day + '/' + yyyy;
    }
    static getMonth(AddMonth) {
        var date = new Date();
        var dd = date.getDate();
        var mm = date.getMonth() + 1 + AddMonth;
        var yyyy = date.getFullYear();
        if (dd <= 0)
            dd = 1;
        var day = dd.toString(), month = mm.toString();
        day = '01';
        if (mm < 10)
            month = '0' + mm;
        return month + '/' + day + '/' + yyyy;
    }
    static getMonthFirstDate() {
        var date = new Date();
        var dd = date.getDate();
        var mm = date.getMonth() + 1;
        var yyyy = date.getFullYear();
        if (dd <= 0)
            dd = 1;
        var day = dd.toString(), month = mm.toString();
        day = '01';
        if (mm < 10)
            month = '0' + mm;
        return month + '/' + day + '/' + yyyy;
    }
    static getLastMonthThisDate(DateValue) {
        var date = new Date(DateValue);
        var dd = date.getDate();
        var mm = date.getMonth();
        var yyyy = date.getFullYear();
        var day = dd.toString(), month = mm.toString();
        if (mm < 10)
            month = '0' + mm;
        return month + '/' + day + '/' + yyyy;
    }
    static getLastYearThisDate(DateValue) {
        var date = new Date(DateValue);
        var dd = date.getDate();
        var mm = date.getMonth() + 1;
        var yyyy = date.getFullYear() - 1;
        if (dd <= 0)
            dd = 1;
        var day = dd.toString(), month = mm.toString();
        if (mm < 10)
            month = '0' + mm;
        return month + '/' + day + '/' + yyyy;
    }
    static getThisDate(AddYear, AddMonth) {
        var date = new Date();
        var dd = date.getDate();
        var mm = date.getMonth() + 1 + AddMonth;
        var yyyy = date.getFullYear() + AddYear;
        var day = dd.toString(), month = mm.toString();
        if (mm < 10)
            month = '0' + mm;
        return month + '/' + day + '/' + yyyy;
    }
    static makeDate(DateValue, AddYear, AddMonth) {
        var date = new Date(DateValue);
        var dd = date.getDate();
        var mm = date.getMonth() + 1 + AddMonth;
        var yyyy = date.getFullYear() + AddYear;
        if (dd <= 0)
            dd = 1;
        if (mm > 12) {
            mm = mm - 12;
            yyyy++;
        }
        var day = dd.toString(), month = mm.toString();
        if (dd < 10)
            day = "0" + day;
        if (mm < 10)
            month = '0' + mm;
        return month + '/' + day + '/' + yyyy;
    }
    static getLastWeekRange(DateValue) {
        var d1 = this.getDateTitleFormat(DateValue);
        var date2 = new Date(DateValue);
        date2.setDate(date2.getDate() - 7);
        var d2 = this.getDateTitleFormat(date2.toString());
        return d1 + " - " + d2;
    }
    static getLastMonthWeekRange(DateValue) {
        var date = new Date(DateValue);
        date.setMonth(date.getMonth() - 1);
        var d1 = this.getDateTitleFormat(date.toString());
        var date2 = new Date(date.toString());
        date2.setDate(date2.getDate() - 7);
        var d2 = this.getDateTitleFormat(date2.toString());
        return d1 + " - " + d2;
    }
    static getLastYearWeekRange(DateValue) {
        var date = new Date(DateValue);
        date.setFullYear(date.getFullYear() - 1);
        var d1 = this.getDateTitleFormat(date.toString());
        var date2 = new Date(date.toString());
        date2.setDate(date2.getDate() - 7);
        var d2 = this.getDateTitleFormat(date2.toString());
        return d1 + " - " + d2;
    }
    static getDateTitleFormat(DateValue) {
        var date = new Date(DateValue);
        var dd = date.getDate();
        var mm = date.getMonth() + 1;
        var yyyy = date.getFullYear();
        if (dd <= 0)
            dd = 1;
        var day = dd.toString(), month = mm.toString();
        if (mm < 10)
            month = '0' + mm;
        if (dd < 10)
            day = '0' + day;
        return day + ' ' + this.getFullMonthName(parseInt(month)).substr(0, 3) + ' ' + yyyy.toString().substr(2, 2);
    }
    static getCurrentMonthName() {
        var date = new Date();
        return this.getFullMonthName(date.getMonth() + 1).substring(0, 3) + "," + date.getFullYear().toString().substring(2);
    }
    static getMonthName(FromDate, MinusMonth) {
        var date = new Date(FromDate);
        date.setMonth(date.getMonth() - MinusMonth);
        return this.getFullMonthName(date.getMonth() + 1).substring(0, 3) + "," + date.getFullYear().toString().substring(2);
    }
    static getCurrentMonthNumber() {
        var date = new Date();
        return date.getMonth() + 1;
    }
    static getPreviousMonthName() {
        var date = new Date();
        date.setMonth(date.getMonth());
        return this.getFullMonthName(date.getMonth()).substring(0, 3) + "," + date.getFullYear().toString().substring(2);
    }
    static getYearAndMonthName(FromDate) {
        var date = new Date(FromDate);
        var mm = date.getMonth() + 1;
        var yyyy = date.getFullYear().toString();
        return this.getFullMonthName(mm) + ', ' + yyyy.substr(2);
    }
    static getYearAndPreviousMonthName(FromDate) {
        var date = new Date(FromDate);
        var mm = date.getMonth();
        var yyyy = date.getFullYear().toString();
        return this.getFullMonthName(mm) + ', ' + yyyy.substr(2);
    }
    static getTomorrowDate() {
        var date = new Date();
        var dd = date.getDate();
        var mm = date.getMonth() + 1;
        var yyyy = date.getFullYear();
        if (dd <= 0)
            dd = 1;
        dd = dd + 1;
        if ((mm == 1 || mm == 3 || mm == 5 || mm == 7 || mm == 8 || mm == 10 || mm == 12) && dd > 31)
            dd = 31;
        else if ((mm == 4 || mm == 6 || mm == 9 || mm == 11) && dd > 30)
            dd = 30;
        var day = dd.toString(), month = mm.toString();
        if (dd < 10) {
            day = '0' + dd;
        }
        if (mm < 10) {
            month = '0' + mm;
        }
        return month + '/' + day + '/' + yyyy;
    }
    static getYesterdayDate() {
        var date = new Date();
        var dd = date.getDate();
        var mm = date.getMonth() + 1;
        var yyyy = date.getFullYear();
        if (dd <= 0)
            dd = 1;
        dd = dd - 1;
        if (dd <= 0)
            dd = 1;
        var day = dd.toString(), month = mm.toString();
        if (dd < 10)
            day = '0' + dd;
        if (mm < 10)
            month = '0' + mm;
        return month + '/' + day + '/' + yyyy;
    }
    static getLastYearYesterdayDate() {
        var date = new Date();
        var dd = date.getDate();
        var mm = date.getMonth() + 1;
        var yyyy = date.getFullYear() - 1;
        dd = dd - 1;
        if (dd <= 0)
            dd = 1;
        var day = dd.toString(), month = mm.toString();
        if (dd < 10)
            day = '0' + dd;
        if (mm < 10)
            month = '0' + mm;
        return month + '/' + day + '/' + yyyy;
    }
    static getLastMonthYesterdayDate() {
        var date = new Date();
        var dd = date.getDate();
        var mm = date.getMonth();
        var yyyy = date.getFullYear();
        if (dd <= 0)
            dd = 1;
        dd = dd - 1;
        if (dd <= 0)
            dd = 1;
        var day = dd.toString(), month = mm.toString();
        if (dd < 10)
            day = '0' + dd;
        if (mm < 10)
            month = '0' + mm;
        return month + '/' + day + '/' + yyyy;
    }
    static getYesterdayLocalDate() {
        var date = new Date();
        var dd = date.getDate();
        var mm = date.getMonth() + 1;
        var yyyy = date.getFullYear();
        if (dd <= 0)
            dd = 1;
        dd = dd - 1;
        var day = dd.toString(), month = mm.toString();
        if (dd < 10)
            day = '0' + dd;
        if (mm < 10)
            month = '0' + mm;
        return day + '/' + month + '/' + yyyy;
    }
    static getDurationFromTime(time1, time2) {
        if (time2 == null || time2.length == 0 || time2.indexOf(":") == -1)
            return "";
        var t = time1.split(':');
        var t2 = time2.split(':');
        var H = parseInt(t2[0]) - parseInt(t[0]);
        var M = 0;
        if (t2[1].length == 0)
            t2[1] = "0";
        M = parseInt(t2[1]) - parseInt(t[1]);
        if (M < 0) {
            M = 60 + M;
            H--;
        }
        return (H < 10 ? "0" + H : H) + ":" + (M < 10 ? "0" + M : M);
    }
    static get24HoursFormatFromAmPm(time) {
        if (time == null)
            return "";
        var tt = time.substr(4, 2);
        tt = tt.toLowerCase();
        if (tt == "pm") {
            var Hour = parseInt(time.substr(0, 2));
            if (Hour == 0)
                return "00" + ":" + time.substr(2, 2);
            else
                return (Hour + 12) + ":" + time.substr(2, 2);
        }
        else
            return time.substr(0, 2) + ":" + time.substr(2, 2);
    }
    static isNullOrEmpty(str) {
        if (str == null || str == undefined || str == "undefined" || str == "")
            return true;
        else
            return false;
    }
    static isNullOrEmptyInput(input) {
        if (input == null || input == undefined || input == "undefined" || input == "")
            return true;
        else
            return false;
    }
    static isNullOrZero(input) {
        if (input == null || input == undefined || input == "undefined" || input == "" || input == 0 || input == '0')
            return true;
        else
            return false;
    }
    static getFullMonthName(monthNumber) {
        switch (monthNumber) {
            case 1:
                return "January";
            case 2:
                return "February";
            case 3:
                return "March";
            case 4:
                return "April";
            case 5:
                return "May";
            case 6:
                return "June";
            case 7:
                return "July";
            case 8:
                return "August";
            case 9:
                return "September";
            case 10:
                return "October";
            case 11:
                return "November";
            case 12:
                return "December";
            default:
                return "Invalid Month";
        }
    }
    static getAchievementClass(value) {
        if (value >= 100)
            return "text-success";
        else if (value < 20)
            return "text-warning";
        else
            return "";
    }
    static valueDouble(value) {
        if (value == null || value == undefined || value == '')
            return 0;
        value = value.toString().trim();
        value = value.toString().replace(",", "");
        value = value.toString().replace(",", "");
        value = value.toString().replace(",", "");
        if (isNaN(value))
            return 0;
        return parseFloat(value);
    }
    static valueInt(value) {
        if (value == null || value == undefined || value == '')
            return 0;
        value = value.toString().trim();
        value = value.toString().replace(",", "");
        value = value.toString().replace(",", "");
        value = value.toString().replace(",", "");
        if (isNaN(value))
            return 0;
        return parseInt(value);
    }
    static getValue(value) {
        if (value == null || value == undefined || value == '')
            return "";
        value = value.toString().trim();
        return value;
    }
    static currentMonthNumber() {
        return (new Date().getMonth() + 1);
    }
    static getTimeDifference(time1, time2) {
        if (this.isNullOrEmpty(time1) || this.isNullOrEmpty(time2))
            return "";
        var startDate = new Date(time1);
        var endDate = new Date(time2);
        var seconds = (endDate.getTime() - startDate.getTime()) / 1000;
        if (seconds < 60)
            return "";
        return this.makeDoubleDigit(seconds / 3600).substr(0, 2) + ":" + this.makeDoubleDigit((seconds % 3600) / 60).substr(0, 2);
    }
    static makeDoubleDigit(value) {
        if (value < 10)
            return "0" + value.toFixed().toString();
        else
            return value.toString();
    }
    static getTotalValue(valueList, TotalFieldName) {
        var total = 0;
        for (var x = 0; x < valueList.length; x++) {
            if (!this.isNullOrEmpty(valueList[x][TotalFieldName]))
                total += this.valueDouble(valueList[x][TotalFieldName]);
        }
        return total;
    }
    static getSortedArray(valueArray, FieldName) {
        var vl = [];
        for (var x = 0; x < valueArray.length; x++) {
            vl.push(valueArray[x][FieldName]);
        }
        return vl.slice().sort(function (a, b) { return b - a; });
    }
    static getRankArray(valueArray, FieldName) {
        var vl = [];
        for (var x = 0; x < valueArray.length; x++) {
            vl.push(valueArray[x][FieldName]);
        }
        var sorted = vl.slice().sort(function (a, b) { return b - a; });
        var ranks = vl.slice().map(function (v) { return sorted.indexOf(v) + 1; });
        return ranks;
    }
    static getGrowth(CurrentMonthSales, LastMonthSales) {
        if (LastMonthSales > 0)
            return ((CurrentMonthSales - LastMonthSales) / LastMonthSales) * 100;
        else if (LastMonthSales == 0)
            return 100;
        else
            return 0;
    }
    static getAverage(TotalSales, SharePercent) {
        if (SharePercent > 0)
            return (TotalSales / SharePercent) * 100;
        else
            return 0;
    }
    static getAchievement(TotalSales, Target) {
        if (Target > 0)
            return (TotalSales / Target) * 100;
        else
            return 0;
    }
    static setSort(FromCollection, FieldName) {
        this.FieldName = FieldName;
        FromCollection.sort(this.sortItem);
    }
    static sortItem(a, b) {
        const item1 = a[this.FieldName];
        const item2 = b[this.FieldName];
        let comparison = 0;
        if (item1 > item2)
            comparison = 1;
        else if (item1 < item2)
            comparison = -1;
        return comparison;
    }
    static isValid24HoursFormat(TimeString) {
        if (this.isNullOrEmpty(TimeString) || TimeString == ":")
            return true;
        if (TimeString.indexOf(':') == -1 || TimeString.indexOf('.') > -1 || TimeString.length > 5 || TimeString.length < 5)
            return false;
        var ts = TimeString.split(':');
        if (ts[0].length <= 1 || ts[1].length <= 1)
            return false;
        return true;
    }
    static getProperTimeFormat(TimeString) {
        if (this.isNullOrEmpty(TimeString) || TimeString == ":")
            return "";
        TimeString = TimeString.replace('.', ':');
        TimeString = TimeString.replace('.:', ':');
        TimeString = TimeString.replace('::', ':');
        var ts = TimeString.split(':');
        if (ts[0].length <= 1)
            TimeString = "0" + ts[0] + ":" + ts[1];
        var ts = TimeString.split(':');
        if (ts[1].length <= 1)
            TimeString = ts[0] + ":" + ts[1] + "0";
        return TimeString;
    }
    static isNewData(CreatedOn) {
        var startDate = new Date(CreatedOn);
        var endDate = new Date();
        var seconds = (endDate.getTime() - startDate.getTime()) / 1000;
        if (seconds < 86400)
            return true;
        return false;
    }
    static getDatePart(DateValue, PartIndex = 0) {
        if (DateValue == null || DateValue == "")
            return "";
        var dp = DateValue.split(' - ');
        if (dp.length == 0)
            return "";
        return this.convertToMySqlDate(dp[PartIndex]);
    }
    static sortArray(Data, FieldName) {
        if (Library.PreviousFieldName != "" && Library.PreviousFieldName != Library.FieldName) {
            Library.PreviousFieldName = Library.FieldName;
            Library.SortIndex = 0;
        }
        else {
            if (Library.SortIndex == 0)
                Library.SortIndex = 1;
            else
                Library.SortIndex = 0;
        }
        Library.FieldName = FieldName;
        if (Library.SortIndex == 0)
            return Data.sort(Library.sortByASC);
        else
            return Data.sort(Library.sortByDESC);
    }
    static sortArrayAsc(Data, FieldName) {
        if (Library.PreviousFieldName != "" && Library.PreviousFieldName != Library.FieldName) {
            Library.PreviousFieldName = Library.FieldName;
            Library.SortIndex = 0;
        }
        else {
            if (Library.SortIndex == 0)
                Library.SortIndex = 1;
            else
                Library.SortIndex = 0;
        }
        Library.FieldName = FieldName;
        return Data.sort(Library.sortByDESC);
    }
    static sortArrayDesc(Data, FieldName) {
        if (Library.PreviousFieldName != "" && Library.PreviousFieldName != Library.FieldName) {
            Library.PreviousFieldName = Library.FieldName;
            Library.SortIndex = 0;
        }
        else {
            if (Library.SortIndex == 0)
                Library.SortIndex = 1;
            else
                Library.SortIndex = 0;
        }
        Library.FieldName = FieldName;
        return Data.sort(Library.sortByASC);
    }
    static sortByASC(a, b) {
        const item1 = a[Library.FieldName];
        const item2 = b[Library.FieldName];
        let comparison = 0;
        if (item1 < item2)
            comparison = 1;
        else if (item1 > item2)
            comparison = -1;
        return comparison;
    }
    static sortByDESC(a, b) {
        const item1 = a[Library.FieldName];
        const item2 = b[Library.FieldName];
        let comparison = 0;
        if (item1 > item2)
            comparison = 1;
        else if (item1 < item2)
            comparison = -1;
        return comparison;
    }
    static setDataFilter(Data, ColumnName, FilterValue) {
        if (FilterValue == "0")
            return Data;
        return Data.filter(r => r[ColumnName] == FilterValue);
    }
    static setDataFilterMultiple(Data, ColumnName, FilterValue, ColumnName2, FilterValue2) {
        if (FilterValue == "0")
            return Data;
        return Data.filter(r => r[ColumnName] == FilterValue && r[ColumnName2] == FilterValue2);
    }
    static getLength(Data) {
        if (Data != null && Data.length > 0)
            return Data.length;
        else
            return 0;
    }
    static getValueByIndex(Data, Index) {
        if (Data == null || Data == undefined || Data.length == 0)
            return null;
        else
            return Data[Index];
    }
    static isValidDate(dateString) {
        if (!/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(dateString))
            return false;
        var parts = dateString.split("/");
        var day = parseInt(parts[1], 10);
        var month = parseInt(parts[0], 10);
        var year = parseInt(parts[2], 10);
        if (year < 1000 || year > 3000 || month == 0 || month > 12)
            return false;
        var monthLength = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
        if (year % 400 == 0 || (year % 100 != 0 && year % 4 == 0))
            monthLength[1] = 29;
        return day > 0 && day <= monthLength[month - 1];
    }
    ;
    static PriceInWords(num) {
        var a = ['', 'one ', 'two ', 'three ', 'four ', 'five ', 'six ', 'seven ', 'eight ', 'nine ', 'ten ', 'eleven ', 'twelve ', 'thirteen ', 'fourteen ', 'fifteen ', 'sixteen ', 'seventeen ', 'eighteen ', 'nineteen '];
        var b = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
        if ((num = num.toString()).length > 9)
            return 'overflow';
        var n = [];
        n = ('000000000' + num).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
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
    static ShortName(employeename) {
        return employeename.replace('Mr.', '').replace('Mrs.', '').replace('MD', '').replace('MD.', '').replace('Md', '').replace('Md.', '').replace('.', '').replace(' ', '');
    }
    static getPercentOfValue(value, percent) {
        if (Library.isNullOrZero(value))
            return 0;
        if (Library.isNullOrZero(percent) || Library.valueDouble(percent) == 100)
            return value;
        else {
            return ((Library.valueDouble(value) * Library.valueDouble(percent)) / 100);
        }
    }
    static getBase64(Source) {
        return btoa(Source);
    }
}
Library.FieldName = "";
Library.PreviousFieldName = "";
Library.SortIndex = 0;
//# sourceMappingURL=library.js.map
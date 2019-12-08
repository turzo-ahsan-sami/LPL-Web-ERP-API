Array.matrix = function(numrows, numcols, initial) {
    var arr = [];
    for (var i = 0; i < numrows; ++i) {
        var columns = [];
        for (var j = 0; j < numcols; ++j) {
            columns[j] = initial;
        }
        arr[i] = columns;
    }
    return arr;
}





function roundToLocal(number){
    return Math.round(number,0).toLocaleString('en-IN');
}

function getMonthDayTitle(dateValue){
    var m_names = new Array("Jan", "Feb", "Mar", 
        "Apr", "May", "Jun", "Jul", "Aug", "Sep", 
        "Oct", "Nov", "Dec");

    var d = new Date(dateValue);
    var curr_date = d.getDate();
    var curr_month = d.getMonth();
    var curr_year = d.getFullYear();

    return  m_names[curr_month] + ', ' + curr_date;

}


function getYearMonthTitle(year, month){

    if(year==null || month==null) return "";
    
    var m_names = new Array("Jan", "Feb", "Mar", 
        "Apr", "May", "Jun", "Jul", "Aug", "Sep", 
        "Oct", "Nov", "Dec");
    
    return  m_names[month-1] + ', ' + year.toString().substring(2);
}


function transformArrayToTable(collections,IDFieldName, rowFilterFieldName, valueFieldName, additionalColumn){

    try
    {
        var rowText=collections[0][rowFilterFieldName];
        var totalTH=0, totalRow=0,x=0,y=0,z=0;

        for(x=0;x<collections.length;x++)
        {
            if(collections[x][rowFilterFieldName]==rowText)
            {
                totalTH++;
            }
            else break;
        }

        totalTH = totalTH + 2;
        if(additionalColumn>0) totalTH += additionalColumn;
        totalRow = totalRow + 1;

        rowText="";
        for(x=0;x<collections.length;x++)
        {
            if(collections[x][rowFilterFieldName]!=rowText)
            {
                rowText = collections[x][rowFilterFieldName];
                totalRow++;
            }        
        }

        var table =  Array.matrix(totalRow, totalTH,0);
        // console.log(table);

        rowText="";
        for(x=0;x<collections.length;x++)
        {
            
            if(collections[x][rowFilterFieldName]==rowText){   
                z++;
                table[y][z] = collections[x][valueFieldName];
            }
            else {
                if(x>0) y++;

                z=0;
                table[y][z] = collections[x][IDFieldName];

                z++;
                rowText = collections[x][rowFilterFieldName];
                table[y][z] = rowText;

                z++;
                table[y][z] = collections[x][valueFieldName];
            }

        }

        table[totalRow-1][0] = "Total";

        for(y=1;y<totalTH;y++){
            for(x=0;x<totalRow-1;x++)
            {                
                table[totalRow-1][y] += table[x][y];                
            }
        }

        return table;
    }
    catch(e)
    {
        console.log("Transform array to table error: " + e.message);
    }

}

function findRank(collections,sourceColumnNo, destinationColumnNo){
    var arr = new Array(15);
    for(var x=0;x<collections.length-1;x++) arr[x] = collections[x][sourceColumnNo];

    var sorted = arr.slice().sort(function(a,b){return b-a})
    var ranks = arr.slice().map(function(v){ return sorted.indexOf(v)+1 });
    for(var x=0;x<collections.length-1;x++)  collections[x][destinationColumnNo] = ranks[x];
    return collections;
}

function findContribution(collections,sourceColumnNo, destinationColumnNo){
    var arr = new Array(15);
    for(var x=0;x<collections.length-1;x++) arr[x] = collections[x][sourceColumnNo];
    for(var x=0;x<collections.length-1;x++)  collections[x][destinationColumnNo] = roundToLocal ( (arr[x] / collections[collections.length-1][sourceColumnNo]) * 100) ;
    return collections;
}

function  setValueStatusClass(value){
    if(value==null || value==undefined) return "";
    
    if(value>=100) return " text-success ";
    else if(value>0 && value<30) return " text-warning font-weight-bold ";
    else if(value<=0) return " text-danger font-weight-bold ";
    else return ""; 
}

function  warnIfNegative(value){
    if(value==null || value==undefined) return "";
    
    if(value<=0) return " text-danger font-weight-bold ";
    else return ""; 
}

function  getLessImportantClass(value){
    if(value==null || value==undefined) return "";
    
    if(value>=100) return " text-success ";
    else if(value>0 && value<30) return " text-warning font-weight-bold ";
    else if(value<=0) return " text-danger font-weight-bold ";
    else return ""; 
}

function setGrowth(value){
    if(value==null || value==undefined) return "";
    if(value>=100) return " <span class='pull-right fa fa-caret-up val-up'></span> ";
    else if(value<=0) return " <span class='pull-right fa fa-caret-down val-down'></span> ";
    else return ""; 
}


function convertToMySqlDate(date){
    var dateArray = date.split('/'); 
    if(dateArray[0].length<=2) return dateArray[2] + "-" + dateArray[0] + "-" + dateArray[1];
    else return date;
}

function removeNull(number, returnVal=""){
    if(number==null) return returnVal;
    else return number;
}



function calculateTableTotal(tableID){

    try{

        var values=[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0];
        var totalSales=0.0;

        $( '#' + tableID + ' tbody tr:visible').each(function(index,item){
        
            $(item).find('td.calculatable').each(function(index, item){
                if(index==3) totalSales += valueDouble($(item).text());                
                values[index] += valueDouble($(item).text());
            });
        });

        $('#' + tableID + ' tfoot td.calculatable').each(function(index,item){
            if($(this).hasClass('digit-4')) $(item).text(values[index].toFixed("4"));
            else if($(this).hasClass('digit-2')) $(item).text(values[index].toFixed("2"));
            else $(item).text(roundToLocal(values[index]));
        });

    }
    catch(e){
        console.log(e.message);
    }
}

function getMonth(AddMonth ){
    var date = new Date();
    var dd = date.getDate();
    var mm = date.getMonth()+1 + AddMonth;
    var yyyy = date.getFullYear();
    
    var day = dd.toString(), month= mm.toString();        

    day = '01';     
    if(mm<10) month = '0'+ mm;
    
    return month + '/' + day + '/' + yyyy;
}

function getMonthTitle(AddMonth){
    var date = new Date();
    var mm = date.getMonth()+1 + AddMonth;
    var yyyy = date.getFullYear();
 
    return getYearMonthTitle(yyyy, mm);
}
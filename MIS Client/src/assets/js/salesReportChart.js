var dataJson;
var divId;

function showLineChart(DataJSON, divID){
    dataJson = DataJSON;
    divId = divID;
    
    google.charts.load('current', {'packages':['line']});
    google.charts.setOnLoadCallback(drawLineChart);
}

function drawLineChart() {

    // console.log(dataJson);
    
    var productNames =  dataJson["productNames"];
    var sales =  dataJson["salesData"];
    // console.log(productNames);
    
    var data = new google.visualization.DataTable();
    data.addColumn('string', 'Month');

    for(var x=0; x< productNames.length; x++){
        // console.log(productNames[x]);
        data.addColumn("number",productNames[x]);
    }

    // data.addRows([
    //   [1,  37.8, 80.8, 41.8],
    //   [2,  30.9, 69.5, 32.4],
    //   [3,  25.4,   57, 25.7],
    //   [4,  11.7, 18.8, 10.5],
    //   [5,  11.9, 17.6, 10.4],
    //   [6,   8.8, 13.6,  7.7],
    //   [7,   7.6, 12.3,  9.6],
    //   [8,  12.3, 29.2, 10.6],
    //   [9,  16.9, 42.9, 14.8],
    //   [10, 12.8, 30.9, 11.6],
    //   [11,  5.3,  7.9,  4.7],
    //   [12,  6.6,  8.4,  5.2],
    //   [13,  4.8,  6.3,  3.6],
    //   [14,  4.2,  6.2,  3.4]
    // ]);
    // console.log(sales);
    var vals = new Array(6);

    vals[0] = "";
    vals[1] = "";
    vals[2] = "";
    vals[3] = "";
    vals[4] = "";
    vals[5] = "";

    var y=0;
    for(var x=0;x<sales.length;x++){
        if(sales[x]=="") continue;

        // console.log(sales[x]["TotalSales"]);
        vals[0] += sales[x]["TotalSales"] + ",";

        x++;
        vals[1] += sales[x]["TotalSales"] + ",";

        x++;
        vals[2] += sales[x]["TotalSales"] + ",";

        x++;
        vals[3] += sales[x]["TotalSales"] + ",";

        x++;
        vals[4] += sales[x]["TotalSales"] + ",";

        x++;
        vals[5] += sales[x]["TotalSales"] + ",";

        y++;

    }
    
    // console.log(vals);
    // console.log(vals[0]);
    // console.log(vals[1]);
    // console.log(vals[2]);

    data.addRows(6);

    for(var x=0;x<6;x++){
        if(x==0) data.setValue(x,0,"JUL");
        else if(x==1) data.setValue(x,0,"AUG");
        else if(x==2) data.setValue(x,0,"SEP");
        else if(x==3) data.setValue(x,0,"OCT");
        else if(x==4) data.setValue(x,0,"NOV");
        else if(x==5) data.setValue(x,0,"DEC");

        var values = vals[x].split(',');
        for(y=0;y<values.length-1;y++)
        {
            data.setValue(x,y+1,values[y]);
        }
    }

    //data.setValue(x,0,sales["Month"],sales["Month"],sales["Month"],sales["Month"]);
    var options = {
      chart: {
        title: 'Last 6 Months Product Sales Graph',
        subtitle: 'in millions of taka(BDT)'
      },
      width: 900,
      height: 500
    };

    var chart = new google.charts.Line(document.getElementById(divId));

    chart.draw(data, google.charts.Line.convertOptions(options));
  }
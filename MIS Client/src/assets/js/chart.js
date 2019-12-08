var barChartValueId, barCompValueId, pieChartValueId;
var barChartId, pieChartId, barCompChartID;
var barChartTitle, barCompChartTitle, pieChartTitle;
var ChartColumns;
var chartHeight, chartWidth,chartViewPercent;

var dataJson;
var divId;

function showChart(valueDivID, chartDivId, reportType, columns, title){
    ChartColumns = columns;
    
    google.charts.load('current', {'packages':['corechart']});

    if(reportType=="bar") {
      barChartId = chartDivId;
      barChartValueId = valueDivID;
      barChartTitle = title;
      setTimeout("google.charts.setOnLoadCallback(drawBarChart)",1000);
    }
    else if(reportType=="bar-compare"){
      barCompChartID = chartDivId;
      barCompValueId = valueDivID;
      barCompChartTitle = title;
      setTimeout("google.charts.setOnLoadCallback(drawBarCompareChart)",1000);
    }
    else {
      pieChartTitle = title;
      pieChartId = chartDivId;
      pieChartValueId = valueDivID;      
      setTimeout("google.charts.setOnLoadCallback(drawPieChart)",1000);
    }
}


function drawBarChart(){

    var chartValues = $('#' + barChartValueId).val();      
    var cData = chartValues.split(';');

    var data = new google.visualization.DataTable();
    data.addColumn('string', 'Region');
    data.addColumn('number', 'Sales'); 

    data.addRows(cData.length);

    for(var x=0;x<cData.length;x++){
      if(cData[x]=="") continue;
      var row = cData[x].split(',');
      data.setValue(x,0,row[0]);
      data.setValue(x,1,row[1]);      
    }
    
    var options = {
      title: barChartTitle,
      height:800
    };
    var chart = new google.visualization.ColumnChart(document.getElementById(barChartId));
    chart.draw(data, options);
}

function drawBarCompareChart(){
  
      var chartValues = $('#' + barCompValueId).val();      
      var cData = chartValues.split(';');
  

      var data = new google.visualization.DataTable();
      data.addColumn('string', 'Region');
      data.addColumn('number', 'Target'); 
      data.addColumn('number', 'Sales'); 
  
      data.addRows(cData.length);
  
      for(var x=0;x<cData.length;x++){
        if(cData[x]=="") continue;
        var row = cData[x].split(',');
        data.setValue(x,0,row[0]);
        data.setValue(x,1,row[1]);
        data.setValue(x,2,row[2]);
      }
      
        var options = {
          title: barCompChartTitle,
          width:1200,
          is3D: true,
          colors: ["#7e7bd8", "#68a597", "#5e8b9b","#b782c9",'#f6c7b6',"#939b5d", "#6b726b", "#5b2d84", "#FF83FA", "#B23AEE", "#00C5CD", "#A2CD5A", "#8B8B83", "#FFA500", "#FF6A6A", "#C71585", "#4B0082", "#8B8989", "#f12"]
        };
        var chart = new google.visualization.ColumnChart(document.getElementById(barCompChartID));
        chart.draw(data, options);        
  }

function drawPieChart(){
  
      var chartValues = $('#' + pieChartValueId).val();
    
      var cData = chartValues.split(';');  
      var data = new google.visualization.DataTable();
      data.addColumn('string', 'Region');
      data.addColumn('number', 'Sales'); 
  
      data.addRows(cData.length);
  
      for(var x=0;x<cData.length;x++){
        if(cData[x]=="") continue;
        var row = cData[x].split(',');
        data.setValue(x,0,row[0]);
        data.setValue(x,1,row[1]);
      }
      
        var options = {
          title: pieChartTitle,
          height:500,
          is3D: true,
          colors: ['#f6c7b6',"#939b5d","#7e7bd8", "#5e8b9b","#b782c9", "#82CAB9", "#6b726b", "#8281A6","#5b2d84", "#FF83FA", "#B23AEE", "#00C5CD", "#A2CD5A", "#8B8B83", "#FFA500","#68a597", "#FF6A6A", "#C71585", "#4B0082", "#8B8989", "#f12", "#F1857C"]
        };
        var chart = new google.visualization.PieChart(document.getElementById(pieChartId));
        chart.draw(data, options);
  }

function showTopProductsChart(title, width, height, viewPercent){
  chartWidth = width;
  chartHeight = height;
  barChartTitle = title;
  chartViewPercent = viewPercent;

  google.charts.load('current', {'packages':['corechart']});
  setTimeout("google.charts.setOnLoadCallback(drawTopProductsChart)",100);
}
  
function drawTopProductsChart(){
  
  var chartValues = $('#divChartValues').val();      
  var cData = chartValues.split(';');


  var data = new google.visualization.DataTable();
  data.addColumn('string', 'Product');
  data.addColumn('number', getMonthTitle(0)); 
  data.addColumn('number', getMonthTitle(-1)); 

  data.addRows(cData.length);

  for(var x=0;x<cData.length;x++){
    if(cData[x]=="") continue;
    var row = cData[x].split(',');

    data.setValue(x,0,row[0]);
    data.setValue(x,1,row[1]);
    data.setValue(x,2,row[2]);
  }
  
    var options = {
      title: barChartTitle,
      width:chartWidth,
      height: chartHeight,
      chartArea: {'width': chartViewPercent + '%', 'height': '60%'},
      is3D: true,
      colors: ["#7e7bd8", "#68a597", "#5e8b9b","#b782c9",'#f6c7b6',"#939b5d", "#6b726b", "#5b2d84", "#FF83FA", "#B23AEE", "#00C5CD", "#A2CD5A", "#8B8B83", "#FFA500", "#FF6A6A", "#C71585", "#4B0082", "#8B8989", "#f12"]
    };
    var chart = new google.visualization.ColumnChart(document.getElementById("divTopProducts"));
    chart.draw(data, options);        
}




// salesReportChart.js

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
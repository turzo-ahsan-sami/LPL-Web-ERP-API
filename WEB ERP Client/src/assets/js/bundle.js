/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = 0);
/******/ })
/************************************************************************/
/******/ ([
/* 0 */
/***/ (function(module, exports, __webpack_require__) {

__webpack_require__(1);
__webpack_require__(2);
__webpack_require__(3);
__webpack_require__(4);
__webpack_require__(5);
__webpack_require__(6);
module.exports = __webpack_require__(7);


/***/ }),
/* 1 */
/***/ (function(module, exports) {


var autoTimeout;
var isInitiated=false;
var isInBig=false;
var hideMenu = true;
var tMenu;
var dateRef;
var blinkTitle = "";
var blinkTimer;

$(document).ready(function(){
  
    setMenu();
    autoLoad();
    initJS();
    setTimeout("hideLoader()",2000);
    setControlMinimizer();

    $(window).focus(function() {
        clearTimeout(blinkTimer);
        document.title = "Labaid Pharma MIS";
        blinkTitle = "";
    });
    
});

function setMenu()
{
    $(document).on('mouseover','.sidebarPanel',function(){
        hideMenu = false;
        setTimeout("showMenu()",1000);
    });

    $(document).on('click','a.menu-item',function(){
        $('.sidebar').fadeOut();
        if($('.menuOpener:visible').length == 0) $('.sidebarPanel').fadeIn();
    });

    $(document).on('mouseleave','.sidebarPanel',function(){
        if($('.menuOpener:visible').length == 0) hideMenu = true;
    });

    $(document).on('click','.sidebarPanel',function(){
        $(this).fadeOut();
        $('.sidebar').fadeIn();
        hideMenu=true;
    });

    $(document).on('click touch','.sidebarPanel',function(){
        $(this).fadeOut();
        $('.sidebar').fadeIn();
        hideMenu=true;
    });

    $(document).on('click touchstart','.sidebarPanel',function(){
        $(this).fadeOut();
        $('.sidebar').fadeIn();
        hideMenu=true;
    });

    // $(document).on('touchmove','.sidebar',function(){
    //     $('.sidebar').fadeOut();
    //     if($('.menuOpener:visible').length == 0) $('.sidebarPanel').fadeIn();
    // });

    

    $(document).on('click','.sidebarPanel div',function(){
        $(this).parent().fadeOut();
        $('.sidebar').fadeIn();
        hideMenu=true;
    });

    $(document).on('click','.menuOpener',function(){
        if($('.sidebar:visible').length>0)
        {
            $('.sidebar').fadeOut();
            if($('.menuOpener:visible').length == 0) $('.sidebarPanel').fadeIn();
        }
        else{
            $('.sidebarPanel').hide();
            $('.sidebar').fadeIn();
            hideMenu=true;
        }
    });




    $(document).on('mousemove','.nav-sidebar',function(){
        clearTimer();
    });
    
    $(document).on('mouseover','.nav-sidebar',function(){
        clearTimer();
    });

    $(document).on('mousemove','.sidebar',function(){
        clearTimer();
    });
    
    $(document).on('mousemove','.first-sub-menu',function(){
        clearTimer();
    });

    $(document).on('mouseleave','.nav-sidebar',function(){
        if($('.menuOpener:visible').length == 0)
        {
            hideMenu = true;
            tMenu = setTimeout("hideMainMenu()",1500);
        }
    });

    $(document).on('mouseleave','.sidebar',function(){
        if($('.menuOpener:visible').length == 0)
        {
            hideMenu = true;
            tMenu = setTimeout("hideMainMenu()",1500);
        }
    });
    
    $(document).on('click','.menuFix',function(){
        hideMainMenu();
    });


    
}

function showMenu(){
    if(!hideMenu)
    {
        $('.sidebarPanel').fadeOut();
        $('.sidebar').fadeIn();
        hideMenu=true;
    }
}

function clearTimer(){
    hideMenu = false;
    clearTimeout(tMenu);
}

function hideMainMenu(){
    if(hideMenu){
        $('.sidebar').fadeOut();
        if($('.menuOpener:visible').length == 0) $('.sidebarPanel').fadeIn();
    }
}


function setPopOver() {
    try {
        $(function () {
            $('[data-toggle="popover"]').popover()
        });

        $(document).on('mouseleave','.popover',function(){
            $('.popover').popover('hide');
        });
        
    } catch (e) {
        console.log(e.message);
    }
}

function initJS(){

    try
    {
        // console.log("Is initiated : " + isInitiated);

        var docH = $(window).height();


        if(docH<700)
        {
            $('.vh-Max').attr('style',"max-height:58vh!important;overflow:auto;");
            $('.vh-Max-2').attr('style',"max-height:60vh!important;overflow:auto;");
            $('.vh-Max-3').attr('style',"max-height:65vh!important;overflow:auto;");
            $('.vh-Max-4').attr('style',"max-height:68vh!important;overflow:auto;");
        }
        else if(docH>800) {
            $('.vh-Max').attr('style',"max-height:65vh!important;overflow:auto;");
            $('.vh-Max-2').attr('style',"max-height:70vh!important;overflow:auto;");
            $('.vh-Max-3').attr('style',"max-height:75vh!important;overflow:auto;");
            $('.vh-Max-4').attr('style',"max-height:85vh!important;overflow:auto;");
        }
    

        
        setTimeout("setSearchInTable()",2000);
        responsiveFixed();
        setDatePicker();
        setJQueryDatePicker();
        

        if(isInitiated) return;
        
        
        setMultiValueChanger();
        setListRadio();
        //setTimeout("setDragDrop()",2000);

        setFontChanger();
        setFocusRow();
        hideContent();
        tableFadedRow();
        setPopOver();
        
        //setFixedHeaderTable();


        $(document).on('click','.employeeCard',function(){
            $(this).siblings().removeClass('selectedBorder').addClass('fadeOutDiv');
            $(this).removeClass('fadeOutDiv').addClass('selectedBorder');
            setTimeout("scrollToPixel(600)",1000);                
        });

        $(document).on('click','.selectedBorder',function(){
            $(this).siblings().removeClass('selectedBorder').removeClass('fadeOutDiv');
            $(this).removeClass('selectedBorder');               
        });

        $(document).on('click','.td-focus td',function(){
        $(this).parents('tbody').find('td').removeClass('tdFocus');
        $(this).addClass('tdFocus');            
        });

        
        $(document).on("wheel", "input[type=number]", function (e) {
            $(this).blur();
        });
        
        $(".tablesorter").tablesorter();
    
        isInitiated=true;

    }
    catch(e){
        console.log(e.message);
    }
}


function setFontChanger(){
    $(document).on('click', '.font-size-control .small', function(){
        var tbl = $('.table:visible');
        var tblClasses = $('.table:visible').attr('class');

        var idx = 3;
        if(tblClasses.indexOf('table-font-lg')>-1) idx=2;
        else if(tblClasses.indexOf('table-font-md')>-1) idx=1;
        else if(tblClasses.indexOf('table-font-sm')>-1) idx=0;

        $(tbl).removeClass('table-font-lg').removeClass('table-font-md').removeClass('table-font-sm').removeClass('table-font-xs');
        
        if(idx==3) $(tbl).addClass('table-font-lg');
        else if(idx==2) $(tbl).addClass('table-font-md');
        else if(idx==1) $(tbl).addClass('table-font-sm');
        else if(idx==0) $(tbl).addClass('table-font-xs');
    });

    $(document).on('click', '.font-size-control .large', function(){
        var tbl = $('.table:visible');
        var tblClasses = $('.table:visible').attr('class');

        var idx = 0;
        if(tblClasses.indexOf('table-font-md')>-1) idx=3;
        else if(tblClasses.indexOf('table-font-sm')>-1) idx=2;
        else if(tblClasses.indexOf('table-font-xs')>-1) idx=1;

        $(tbl).removeClass('table-font-lg').removeClass('table-font-md').removeClass('table-font-sm').removeClass('table-font-xs');
        
        if(idx==3) $(tbl).addClass('table-font-lg');
        else if(idx==2) $(tbl).addClass('table-font-md');
        else if(idx==1) $(tbl).addClass('table-font-sm');
        else if(idx==0) $(tbl).addClass('table-font-xs');
    });
}

function tableFadedRow(){
    $(document).on('click','.table-faded-row td.link', function(){


        var tbl =  $(this).parent().parent();
        
        tbl.find('.selected').removeClass('selected');

        tbl.find('.fadeOut').removeClass('fadeOut');
        tbl.find('.fadeIn').removeClass('fadeIn');
        $(this).addClass('selected');
    
        $(this).parent().parent().find('tr').addClass('fadeOut');
        $(this).parent().removeClass('fadeOut').addClass('fadeIn');

    });
}

function hideContent(){

    $(document).on('click','.fa-hide', function(){
        $('.hideContent').toggle();
    });

    
}

function setFocusRow(){    
    $(document).on('click', '.table tr', function(){

        // if($(this).find('td').hasClass('expended')) return;

        $(this).parent().find('tr').removeClass('marked');
        $(this).addClass('marked');

        
    });


    $(document).on('click','.table-sub td',function(){
        $(this).parent().parent().find('.clicked').removeClass('clicked');
        $(this).addClass('clicked');
    });

    $(document).on('dblclick','.table-sub td',function(){
        $('.clicked').removeClass('clicked');
    });


    $(document).on('click','.table-nav td',function(){
        $(this).parent().parent().find('.selectedTd').removeClass('selectedTd');
        $(this).parent().parent().find('tr').addClass('fadeOut');
        $(this).parent().addClass('selectedTd').removeClass('fadeOut');
    });

    $(document).on('dblclick','.table-nav td',function(){
        $('.selectedTd').removeClass('selectedTd');
    });

   

}

function setListRadio(){
    $(document).on('click', '.list-radio li', function(){
        $(this).parent().find('li').removeClass('active');
        $(this).addClass('active');
    });
}

function setDragDrop(){
    $(".orderable tbody tr").draggable({
        appendTo:"body",
        helper:"clone"
    });

    $(".orderable tbody").droppable({
        activeClass:"ui-state-default",
        hoverClass:"ui-state-hover",
        accept:":not(.ui-sortable-helper)",
        drop:function (event, ui) {
            $('.placeholder').remove();
            row = ui.draggable;
            $(this).append(row);
        }
    });
}

function setDatePicker()
{
    try
    {
        $(function() {

            var start = moment().startOf('month');
            var end = moment();
        
            function cb(start, end) {
                $('#reportrange span').html(start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY'));
            }
        
            $('input.date').daterangepicker({
                startDate: start,
                endDate: end,
                ranges: {
                   'Today': [moment(), moment()],
                   'Yesterday': [moment().subtract(1, 'days'), moment().subtract(1, 'days')],
                   'Last 7 Days': [moment().subtract(6, 'days'), moment()],
                   'Upto': [moment().startOf('month'), moment()],
                   'Last Month Upto': [moment().subtract(1, 'month').startOf('month'), moment().subtract(1, 'month')],
                   'Last 30 Days': [moment().subtract(29, 'days'), moment()],
                   'This Month': [moment().startOf('month'), moment().endOf('month')],
                   'Last Month': [moment().subtract(1, 'month').startOf('month'), moment().subtract(1, 'month').endOf('month')]
                }
            }, cb);
        
            cb(start, end);
        
        });
    }
    catch(e){
        console.log("Date picker error : " + e.message);
    }
}

function printContent(divID,title) {
    try
    {
        var scH = document.documentElement.clientHeight+100;
        var scW = document.documentElement.clientWidth;

        var data = document.getElementById(divID).innerHTML;
        var popupWindow = window.open('', 'printwin',
              'left=' + (document.documentElement.clientWidth/2)-(scW/2) + ',top=0,width=' + scW + ',height=' + scH + ',toolbar=0,scrollbars=0,status=0');
        popupWindow.document.write('<HTML>\n<HEAD>\n');
        popupWindow.document.write('<TITLE>'+ title +'</TITLE>\n');
        popupWindow.document.write('<URL></URL>\n');
        popupWindow.document.write("<link href='/assets/css/print/print.css' media='screen' rel='stylesheet' type='text/css' />\n");
        popupWindow.document.write("<link href='/assets/css/print/print.css' media='print' rel='stylesheet' type='text/css' />\n");
        popupWindow.document.write('<script>\n');
        popupWindow.document.write('function print_win(){\n');
        popupWindow.document.write('\nwindow.print();\n');
        popupWindow.document.write('\nwindow.close();\n');
        popupWindow.document.write('}\n');
        popupWindow.document.write('<\/script>\n');
        popupWindow.document.write('</HEAD>\n');
        popupWindow.document.write('<BODY  style="page-break-after:always;height:1300px;width:1200px;"  onload="print_win()">\n');
        popupWindow.document.write(data);
        popupWindow.document.write('</BODY>\n');
        popupWindow.document.write('</HTML>\n');
        popupWindow.document.close();
    }
    catch (e)
    {
        alert(e.message);
    }
}

function autoLoad(){
    clearInterval(autoTimeout);
    $('.autoLoad').click();
    autoTimeout = setTimeout("autoLoad()",60000);   
}

function showProgress(){
    $('#divProgressLine').show();
}
function hideProgress(){
    $('#divProgressLine').hide();
}

function hideLoader(){
    $('#loader').hide();
}

function showLoader(){
    $('#loader').show();
}

function setMultiValueChanger(){
    $(document).on('keyup','.value-invoke',function(){
        $('.value-' + $(this).attr('value-Id')).val($(this).val());
    });

    $(document).on('keyup','.value-time',function(){
        if($(this).val().indexOf(':')==-1 && $(this).val().length==2) $(this).val($(this).val() + ":");
    });


}

function expandTable(elm){

    var brandId = $(elm).attr('id');
    callREST(elm,"https://www.lplmis.com/lplmis/api/product/wise/sales/analysis/" + brandId);
    // callREST(elm,"http://localhost:53591/api/product/wise/sales/analysis/" + brandId);    
}

function getChartData(elm,url,brandId){

    $.getJSON(url,
   function(data) {
    showLineChart(data,"divProductSalesChart" + brandId);        
   });
}


function callREST(elm,url){
    var id = $(elm).attr('id');

    var newTableId = "nt" + id;
    $(elm).toggleClass('link');
    $(elm).toggleClass('expended');

    

    if($('#newtr' + id).length>0)
    { 
        $('#newtr' + id).toggleClass('hidden');
        $(elm).parent().find('td').toggleClass('impVal-no');
        return;
    }

    $.getJSON(url,
   function(data) {
        setProduct(elm,data);        
   });
}





function setFixedContent(divID){


    if($('.fixedContent').length>0) $('.fixedContent').remove();

    var content = "";
    if(divID==null || divID==undefined) content = $('.table:visible').parent().html();
    else content = $('#' + divID).html();

    content = content.replace("fa fa-thumb-tack","");

    var newHtml = "<div class='fixedContent panel panel-gray'>"+ 
                "<div class='control'><i class='fa fa-window-close' aria-hidden='true' onclick='$(\".fixedContent\").remove()'></i><br/> <i style='margin-top:1px;' class='fa fa-expand' aria-hidden='true' onclick='expandPanel()'></i></div>" + 
                "<div class='panel-body table-font-md filterable'>" + content + "</div></div>";
    $('body').append(newHtml); 
}

function expandPanel(){
    var exp = $('.fixedContent:visible');
    
    if($(exp).height()<600) exp.height(610);
    else  exp.height(300);
    
    var H = exp.height() - 20;
    exp.find('.panel-body').attr('style','max-height:' + H + "px");
}


function getYearHead(val){
    if(val==undefined) return "";
    return val.substring(0,val.length-2);
}

function getDayHead(val){
    if(val==undefined) return "";
    return val.substring(val.length-2);
}

function responsiveFixed(){
    if($(window).width<700){
        $('.hide-sm').hide();
    } 
}

function clickThis(divID){
    $('#' + divID).click();
}

function setCKEditor(InputId){
    try
    {
        ClassicEditor
            .create( document.querySelector( '#' + InputId ) )
            .catch( error => {
                console.error( error );
            } );
    }
    catch(e){
        console.log(e.message);
    }
}
function setCKDocumentEditor(InputId){
    try
    {
        DecoupledEditor
            .create( document.querySelector( '#' + InputId ) )
            .catch( error => {
                console.error( error );
            } );
    }
    catch(e){
        console.log(e.message);
    }
}


function sendSMS(elem){
    var EmployeeID = $(elem).attr('EmployeeID');
    $('#lblEmployeeID').val(EmployeeID);
    $('#sendSMSCaller').click();
    $('#btnLoadShortDetails').click();
}


function setJQueryDatePicker(){
    $( ".datepicker" ).datepicker();
    $( "#datepicker" ).datepicker();
    $( "#datepicker2" ).datepicker();
    $( "#datepicker3" ).datepicker();
    $( "#datepicker4" ).datepicker();


    $('.datepick').each(function(){
        $(this).datepicker();
    });
}

function setFixedHeaderTable(){
    try
    {
        $('.table-fixed-head').fixedHeaderTable({
            altClass : 'odd',
            footer : true,
            fixedColumns : 1
        });
        console.log("Set fixed head");

    }
    catch(e)
    {
        console.log(e.message);
    }
}


function setTitleBlink(message){
    
    clearTimeout(blinkTimer);
    blinkTitle = message;

    if(message=="" || blinkTitle=="")
    {        
        document.title = "Labaid Pharma MIS";
        return;
    }
    else
    {
        var title = document.title;
        document.title = (title == blinkTitle ?  "Labaid Pharma MIS" : blinkTitle );
        blinkTimer = setTimeout("setTitleBlink('" + blinkTitle + "')",1000);
    }
}

// DESKTOP NOTIFICATION


document.addEventListener('DOMContentLoaded', function () {
    if (!Notification) {
      //alert('Desktop notifications not available in your browser. Try Chromium.'); 
      return;
    }
  
    if (Notification.permission !== "granted")
      Notification.requestPermission();
});
  
function showNotification(title, message, url) {

    if (Notification.permission !== "granted")
        Notification.requestPermission();
    else {

        var notification = new Notification(title, {
            icon: 'https://www.lplmis.com/assets/img/favicon.jpg',
            body: message
        });

        notification.onclick = function () {
           if(url.length > 0) window.open(url);      
        };

    }
}


// function showNotification(title, message, url, timeout) {

//     Push.create(title, {
//         body: message,
//         icon: 'https://www.lplmis.com/assets/img/favicon.jpg',
//         timeout: 60000,        
//         onClick: function () {
//             window.focus();
//             if(url.length>0) window.open(url);    
//             this.close();
//         }
//     });
// }


function setProgressValue(Percent)
{
    var $ppc = $('.progress-pie-chart'),
      percent = parseInt(Percent),
      deg = 360*percent/100;
    if (percent > 50) {
      $ppc.addClass('gt-50');
    }
    $('.ppc-progress-fill').css('transform','rotate('+ deg +'deg)');
    $('.ppc-percents span').html(percent+'%');
};

function setControlMinimizer(){
    $(document).on('click','.fa-crop',function(){
        $('.controlPanel').toggle();
    });
}

function setTopZIndex(divID)
{
    $('#' + divID).find('.rightPanel').css( 'z-index', findHighestZIndex());
}

function findHighestZIndex()
{
  var elems = document.getElementsByClassName('rightPanel');
  var highest = 0;
  for (var i = 0; i < elems.length; i++)
  {     
    var zindex=document.defaultView.getComputedStyle(elems[i],null).getPropertyValue("z-index");
    if ((zindex > highest) && (zindex != 'auto')) highest = zindex;
  }
  return parseInt(highest) + 9;
}

/***/ }),
/* 2 */
/***/ (function(module, exports) {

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

/***/ }),
/* 3 */
/***/ (function(module, exports) {

// FULL SCREEN
var clientDetails;
var IsSearchBind = false;
var searchHandler;
var $searchTableRows;
var searchText = '';
var searchTimeOut;


function setFullScreen(){
    var elm =  document.querySelector(".fullScreenTable");
    var docH = $(window).height();

    $(elm).toggleClass('fullScreen');
    
    if(!IsFullScreenCurrently()) {
        if(docH>800) $('.vh-Max').attr('style',"max-height:90vh!important;overflow:auto;");
        GoInFullscreen(elm);
    }
    else {
        if(docH>800) $('.vh-Max').attr('style',"max-height:73vh!important;overflow:auto;");
        GoOutFullscreen();
    }
 }
 
 function GoInFullscreen(element) {
     if(element.requestFullscreen)
         element.requestFullscreen();
     else if(element.mozRequestFullScreen)
         element.mozRequestFullScreen();
     else if(element.webkitRequestFullscreen)
         element.webkitRequestFullscreen();
     else if(element.msRequestFullscreen)
         element.msRequestFullscreen();
 }
 
 function GoOutFullscreen() {
     if(document.exitFullscreen)
         document.exitFullscreen();
     else if(document.mozCancelFullScreen)
         document.mozCancelFullScreen();
     else if(document.webkitExitFullscreen)
         document.webkitExitFullscreen();
     else if(document.msExitFullscreen)
         document.msExitFullscreen();
 }
 
 function IsFullScreenCurrently() {
     var full_screen_element = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement || null;
     
     // If no element is in full-screen
     if(full_screen_element === null)
         return false;
     else
         return true;
 }

 function valueDouble(value){
     if(value==null || value==undefined || value=='') return 0;
     value = value.toString().trim();
     
     value = value.toString().replace(",","");
     value = value.toString().replace(",","");
     value = value.toString().replace(",","");

     if(isNaN(value)) return 0;
     return parseFloat(value);
 }

 function valueInt(value){
     if(value==null || value==undefined || value=='') return 0;
     value = value.toString().trim();

     value = value.toString().replace(",","");
     value = value.toString().replace(",","");
     value = value.toString().replace(",","");
     
     if(isNaN(value)) return 0;
     return parseInt(value);
 }



function setProjection(){

    $('.table:visible').addClass('projection');
}




function scrollToPixel(Value){
    window.scrollBy(0, Value);
}
  


function scrollToDiv(divId){
    try{
        if($("#" + divId + ":visible").length==0) return; 
        $('html, body').animate({
            scrollTop: $("#" + divId).offset().top - 100
        }, 1000);    
    }
    catch(e)
    {
        console.log(e.message);
    }
}

function scrollToDiv2(divId, minusTop){
    try
    {
        if($("#" + divId + ":visible").length==0) return; 
        $('html, body').animate({
            scrollTop: $("#" + divId).offset().top - minusTop
        }, 1000);
    }
    catch(e){
        console.log(e.message);
    }
}


function scrollDivToDiv(parentDiv,divId){
    if($("#" + divId + ":visible").length==0) return; 
    
    $('html, body, #' + parentDiv).animate({
        scrollTop: $("#" + divId).offset().top
    }, 1000);
}

function setSearchInTable(){
    $searchTableRows = $('.searchable tbody tr');
    // console.log("setting search");

    if($searchTableRows.length==0) setTimeout("setSearchInTable()",2000);

    if(IsSearchBind==true){
        searchText = '';
        $(document).unbind('keyup',searchHandler);
        IsSearchBind = false;
    }
    

    searchHandler = function() {
        searchText = $.trim($(this).val()).replace(/ +/g, ' ').toLowerCase();
        clearTimeout(searchTimeOut);
        if($searchTableRows.length==0){
            $searchTableRows = $('.searchable tbody tr');
        }
        searchTimeOut = setTimeout("SearchFilter()",1000);     
    };

    $(document).on('keyup paste mouseleave','#txtTopSearch', searchHandler);
    IsSearchBind = true;
}

function manualSearch(DivID, SearchText){

    $searchTableRows = $( '#' + DivID + ' .searchable tbody tr');
    SearchText = SearchText.trim().toLowerCase();
    
    
    if(SearchText.indexOf(',')==-1)
    {
        console.log(SearchText);
        $searchTableRows.show().filter(function() {
            var text = $(this).text().replace(/\s+/g, ' ').toLowerCase();
            return !~text.indexOf(SearchText);
        }).hide();
    }
    else{
        var st = SearchText.split(',');
        $searchTableRows.show().filter(function() {
            var text = $(this).text().replace(/\s+/g, ' ').toLowerCase();
            return !~text.indexOf(st[0]) || !~text.indexOf(st[1]);
        }).hide();
    }
}


function SearchFilter(){


    if($searchTableRows.length==0){
        $searchTableRows = $('.searchable tbody tr');
    }

    if(searchText.indexOf(',')==-1)
    {
        $searchTableRows.show().filter(function() {
            var text = $(this).text().replace(/\s+/g, ' ').toLowerCase();
            return !~text.indexOf(searchText);
        }).hide();
    }
    else{
        var st = searchText.split(',');
        $searchTableRows.show().filter(function() {
            var text = $(this).text().replace(/\s+/g, ' ').toLowerCase();
            return !~text.indexOf(st[0]) || !~text.indexOf(st[1]);
        }).hide();
    }

}

// Excel Export
var tableToExcel = (function() {
    var uri = 'data:application/vnd.ms-excel;base64,'
      , template = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40"><head><!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>{worksheet}</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--><meta http-equiv="content-type" content="text/plain; charset=UTF-8"/></head><body><table>{table}</table></body></html>'
      , base64 = function(s) { return window.btoa(unescape(encodeURIComponent(s))) }
      , format = function(s, c) { return s.replace(/{(\w+)}/g, function(m, p) { return c[p]; }) }
    return function(excelContentClassName, name) {
      var tableHTML = $('.' + excelContentClassName + ':visible').html();
      var ctx = {worksheet: name || 'Worksheet', table: tableHTML}
      window.location.href = uri + base64(format(template, ctx))
    }
  })();

  
var tableToExcelByID = (function() {
    try
    {
        var uri = 'data:application/vnd.ms-excel;base64,'
        , template = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40"><head><!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>{worksheet}</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--><meta http-equiv="content-type" content="text/plain; charset=UTF-8"/></head><body><table>{table}</table></body></html>'
        , base64 = function(s) { return window.btoa(unescape(encodeURIComponent(s))) }
        , format = function(s, c) { return s.replace(/{(\w+)}/g, function(m, p) { return c[p]; }) }
        
        return function(excelContentByID, name) 
        {
            var tableHTML = $('#' + excelContentByID).html();
            var ctx = {worksheet: name || 'Worksheet', table: tableHTML} 
            var str = base64(format(template, ctx));
            var blob = b64toBlob(str, "application/vnd.ms-excel");
            var blobUrl = URL.createObjectURL(blob);
            window.location = blobUrl;

        }
    }
    catch(e){
        console.log(e.message);
    }
  })();


  function b64toBlob(b64Data, contentType, sliceSize) {
    contentType = contentType || '';
    sliceSize = sliceSize || 512;

    var byteCharacters = atob(b64Data);
    var byteArrays = [];

    for (var offset = 0; offset < byteCharacters.length; offset += sliceSize) {
        var slice = byteCharacters.slice(offset, offset + sliceSize);

        var byteNumbers = new Array(slice.length);
        for (var i = 0; i < slice.length; i++) {
            byteNumbers[i] = slice.charCodeAt(i);
        }

        var byteArray = new Uint8Array(byteNumbers);

        byteArrays.push(byteArray);
    }

    var blob = new Blob(byteArrays, {type: contentType});
    return blob;
}

  function exportTableToExcel(tableID, filename = 'test'){
    var downloadLink;
    var dataType = 'application/vnd.ms-excel';
    var tableSelect = document.getElementById(tableID);
    var tableHTML = tableSelect.outerHTML.replace(/ /g, '%20');
    
    // Specify file name
    filename = filename?filename+'.xls':'excel_data.xls';
    
    // Create download link element
    downloadLink = document.createElement("a");
    
    document.body.appendChild(downloadLink);
    
    if(navigator.msSaveOrOpenBlob){
        var blob = new Blob(['\ufeff', tableHTML], {
            type: dataType
        });
        navigator.msSaveOrOpenBlob( blob, filename);
    }else{
        // Create a link to the file
        downloadLink.href = 'data:' + dataType + ', ' + tableHTML;
    
        // Setting the file name
        downloadLink.download = filename;
        
        //triggering the function
        downloadLink.click();
    }
}

function getBrowserDetails() {

    
    var module = {
        options: [],
        header: [navigator.platform, navigator.userAgent, navigator.appVersion, navigator.vendor, window.opera],
        dataos: [
            { name: 'Windows Phone', value: 'Windows Phone', version: 'OS' },
            { name: 'Windows', value: 'Win', version: 'NT' },
            { name: 'iPhone', value: 'iPhone', version: 'OS' },
            { name: 'iPad', value: 'iPad', version: 'OS' },
            { name: 'Kindle', value: 'Silk', version: 'Silk' },
            { name: 'Android', value: 'Android', version: 'Android' },
            { name: 'PlayBook', value: 'PlayBook', version: 'OS' },
            { name: 'BlackBerry', value: 'BlackBerry', version: '/' },
            { name: 'Macintosh', value: 'Mac', version: 'OS X' },
            { name: 'Linux', value: 'Linux', version: 'rv' },
            { name: 'Palm', value: 'Palm', version: 'PalmOS' }
        ],
        databrowser: [
            { name: 'Chrome', value: 'Chrome', version: 'Chrome' },
            { name: 'Firefox', value: 'Firefox', version: 'Firefox' },
            { name: 'Safari', value: 'Safari', version: 'Version' },
            { name: 'Internet Explorer', value: 'MSIE', version: 'MSIE' },
            { name: 'Opera', value: 'Opera', version: 'Opera' },
            { name: 'BlackBerry', value: 'CLDC', version: 'CLDC' },
            { name: 'Mozilla', value: 'Mozilla', version: 'Mozilla' }
        ],
        init: function () {
            var agent = this.header.join(' '),
                os = this.matchItem(agent, this.dataos),
                browser = this.matchItem(agent, this.databrowser);
            
            return { os: os, browser: browser };
        },
        matchItem: function (string, data) {
            var i = 0,
                j = 0,
                html = '',
                regex,
                regexv,
                match,
                matches,
                version;
            
            for (i = 0; i < data.length; i += 1) {
                regex = new RegExp(data[i].value, 'i');
                match = regex.test(string);
                if (match) {
                    regexv = new RegExp(data[i].version + '[- /:;]([\\d._]+)', 'i');
                    matches = string.match(regexv);
                    version = '';
                    if (matches) { if (matches[1]) { matches = matches[1]; } }
                    if (matches) {
                        matches = matches.split(/[._]+/);
                        for (j = 0; j < matches.length; j += 1) {
                            if (j === 0) {
                                version += matches[j] + '.';
                            } else {
                                version += matches[j];
                            }
                        }
                    } else {
                        version = '0';
                    }
                    return {
                        name: data[i].name,
                        version: parseFloat(version)
                    };
                }
            }
            return { name: 'unknown', version: 0 };
        }
    };
    
    var e = module.init(),
        debug = '';
    
    debug += e.os.name + ' ' + e.os.version;
    debug += ", " + e.browser.name + ' ' + e.browser.version;
    debug += ", " + screen.width + "px " + screen.height + "px" ;
    
   $('#divGUID').html(getGUID()); 
   $('#divDeviceInfo').html(debug); 

   getClientDetails();
   
}



function getClientDetails()
{
    $.getJSON('https://ipapi.co/json', function(data) {        
        var details = data['ip'] + 
            ', ' + data['org'] + 
            ", " + data['region'] + 
            ', ' + data['city'] + 
            ', ' + data['latitude'] + 
            ', ' + data['longitude'] ;
        $('#divLocationInfo').html(details);
    });
}



function getGUID(){
    var navigator_info = window.navigator;
    var screen_info = window.screen;
    var uid = navigator_info.mimeTypes.length;
    uid += navigator_info.userAgent.replace(/\D+/g, '');
    uid += navigator_info.plugins.length;
    uid += screen_info.height || '';
    uid += screen_info.width || '';
    uid += screen_info.pixelDepth || '';

    return uid;
}

function scrollFromCurrent(divID, Height){

    if(divID=="")
    {
        var elem = document.getElementsByClassName('rightPanel-content')[0];
        if(Height>0) elem.scrollTop = elem.scrollTop + Height;
        else elem.scrollTop = elem.scrollTop - Height;    
    }
    else{
        var elem = document.getElementById(divID);
        if(Height>0) elem.scrollTop = elem.scrollTop + Height;
        else elem.scrollTop = elem.scrollTop - Height;    
    }
}

function scrollAt(divID, Height){
    if(divID=="") document.getElementsByClassName('rightPanel-content')[0].scrollTop = Height;
    else document.getElementById(divID).scrollTop = Height;
}


function setCustomDateFormat(){
    $("input").on("change", function() {
        this.setAttribute(
            "data-date",
            moment(this.value, "YYYY-MM-DD")
            .format( this.getAttribute("data-date-format") )
        )
    }).trigger("change")
}



/***/ }),
/* 4 */
/***/ (function(module, exports) {

function printTableContent(divId){
    printContent(divId, "");
}

function printReport(PrintTitle){
    try{

       if($('.PrintContent:visible').length==0){
           console.log("No printing content class found");
           return;
       }


        var scH = document.documentElement.clientHeight+100;
        var scW = document.documentElement.clientWidth;

        var data = $('.PrintContent:visible').html();
        var popupWindow = window.open('', 'printwin',
              'left=' + (document.documentElement.clientWidth/2)-(scW/2) + ',top=0,width=' + scW + ',height=' + scH + ',toolbar=0,scrollbars=0,status=0');
        popupWindow.document.write('<HTML>\n<HEAD>\n');
        popupWindow.document.write('<TITLE>'+ PrintTitle +'</TITLE>\n');
        popupWindow.document.write('<URL></URL>\n');
        popupWindow.document.write("<link href='/assets/css/print/print.css?v=0.0.3' media='screen' rel='stylesheet' type='text/css' />\n");
        popupWindow.document.write("<link href='/assets/css/print/print.css?v=0.0.3' media='print' rel='stylesheet' type='text/css' />\n");
        popupWindow.document.write('<script>\n');
        popupWindow.document.write('function print_win(){\n');
        popupWindow.document.write('\nwindow.print();\n');
        popupWindow.document.write('\nwindow.close();\n');
        popupWindow.document.write('}\n');
        popupWindow.document.write('<\/script>\n');
        popupWindow.document.write('</HEAD>\n');
        popupWindow.document.write('<BODY  style="page-break-after:always;height:1300px;width:1200px;"  onload="print_win()">\n');
        popupWindow.document.write(data);
        popupWindow.document.write('</BODY>\n');
        popupWindow.document.write('</HTML>\n');
        popupWindow.document.close();

    }
    catch(e){
        console.log(e.message);
    }

}

function printReportById(printContentDivId, PrintTitle){
    try{

        var scH = document.documentElement.clientHeight+100;
        var scW = document.documentElement.clientWidth;

        var data = $('#' + printContentDivId).html();

        var popupWindow = window.open('', 'printwin',
              'left=' + (document.documentElement.clientWidth/2)-(scW/2) + ',top=0,width=' + scW + ',height=' + scH + ',toolbar=0,scrollbars=0,status=0');
        popupWindow.document.write('<HTML>\n<HEAD>\n');
        popupWindow.document.write('<TITLE>'+ PrintTitle +'</TITLE>\n');
        popupWindow.document.write('<URL></URL>\n');
        popupWindow.document.write("<link href='/assets/css/print/print.css?v=0.0.3' media='screen' rel='stylesheet' type='text/css' />\n");
        popupWindow.document.write("<link href='/assets/css/print/print.css?v=0.0.3' media='print' rel='stylesheet' type='text/css' />\n");
        popupWindow.document.write('<script>\n');
        popupWindow.document.write('function print_win(){\n');
        popupWindow.document.write('\nwindow.print();\n');
        popupWindow.document.write('\nwindow.close();\n');
        popupWindow.document.write('}\n');
        popupWindow.document.write('<\/script>\n');
        popupWindow.document.write('</HEAD>\n');
        popupWindow.document.write('<BODY  style="page-break-after:always;height:1300px;width:1200px;"  onload="print_win()">\n');
        popupWindow.document.write(data);
        popupWindow.document.write('</BODY>\n');
        popupWindow.document.write('</HTML>\n');
        popupWindow.document.close();

    }
    catch(e){
        console.log(e.message);
    }

}

/***/ }),
/* 5 */
/***/ (function(module, exports) {


var tableToExcel = (function() {
  var uri = 'data:application/vnd.ms-excel;base64,'
    , template = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40"><head><!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>{worksheet}</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--><meta http-equiv="content-type" content="text/plain; charset=UTF-8"/></head><body><table>{table}</table></body></html>'
    , base64 = function(s) { return window.btoa(unescape(encodeURIComponent(s))) }
    , format = function(s, c) { return s.replace(/{(\w+)}/g, function(m, p) { return c[p]; }) }
  return function(table, name) {
    if (!table.nodeType) table = document.getElementById(table)

    var data = table.innerHTML;
    data = data.replace('<input',"<");
    data = data.replace('<input',"<");
    data = data.replace('<input',"<");
    data = data.replace('<input',"<");
    data = data.replace('<input',"<");
    data = data.replace('<input',"<");
    var ctx = {worksheet: name || 'Worksheet', table: data}
    window.location.href = uri + base64(format(template, ctx))
  }
})()


/***/ }),
/* 6 */
/***/ (function(module, exports) {

var barChartValueId, barCompValueId, pieChartValueId;
var barChartId, pieChartId, barCompChartID;
var barChartTitle, barCompChartTitle, pieChartTitle;
var ChartColumns;
var chartHeight, chartWidth,chartViewPercent;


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

/***/ }),
/* 7 */
/***/ (function(module, exports) {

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

/***/ })
/******/ ]);
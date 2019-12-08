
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
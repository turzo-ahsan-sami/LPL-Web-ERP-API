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


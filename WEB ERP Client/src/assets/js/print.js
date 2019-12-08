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
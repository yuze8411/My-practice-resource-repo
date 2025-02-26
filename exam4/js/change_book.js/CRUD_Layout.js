(function(){
    var add_book=document.getElementById("add_book");
    var delete_book=document.getElementById("delete_book");
    var change_book=document.getElementById("change_book");
    var search_book=document.getElementById("search_book");
    var add_book_box=document.getElementById("add_book_box");
    var delete_book_box=document.getElementById("delete_book_box");
    var change_book_box=document.getElementById("change_book_box");
    var search_book_box=document.getElementById("search_book_box");
    var box_array=[add_book_box,delete_book_box,change_book_box,search_book_box];
    var bar_array=[add_book,delete_book,change_book,search_book];
    var nowBar=0;   
    /*border: 2px solid rgba(103, 209, 103,0.5);  74, 72, 71*/ 
    bar_array[0].style.border="3px solid black";
    function Bar_style_change(targetBar){
        if(targetBar==nowBar)return;
        bar_array[targetBar].style.border="3px solid black";
        box_array[targetBar].style.width="100%";
        box_array[nowBar].style.width="0";
        bar_array[nowBar].style.border="3px solid rgba(103, 209, 103,0.5)";
        nowBar=targetBar;
    }
    for(let i=0;i<4;i++){
        bar_array[i].onclick=function(){ Bar_style_change(i);}
    }
}());
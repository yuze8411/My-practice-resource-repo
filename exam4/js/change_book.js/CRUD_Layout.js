(function(){
    var add_book=document.getElementById("add_book");
    var delete_book=document.getElementById("delete_book");
    var change_book=document.getElementById("change_book");
    var search_book=document.getElementById("search_book");
    var add_book_box=document.getElementById("add_book_box");
    var delete_book_box=document.getElementById("delete_book_box");
    var change_book_box=document.getElementById("change_book_box");
    var search_book_box=document.getElementById("search_book_box");
    var logOut_confirm=document.getElementById("logOut_confirm");
    var logOut=document.getElementById("logOut");
    var confirmLogout=document.getElementById("confirmLogout");
    var cancelLogout=document.getElementById("cancelLogout");
    var CURD_button=document.getElementsByClassName("CURD_button");     //6个元素
    var body=document.body;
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
    var isLogin=sessionStorage.getItem('isLogin');
    if(isLogin!='true'){
        window.location.href = "Login.html";
    }
    
    //增删改查页面退出登录时确定弹窗行为
    logOut.onclick=function(){ 
        logOut_confirm.style.display="flex";
        body.style.overflow="hidden";
        confirmLogout.onclick=function(){handleConfirm(true);}
        cancelLogout.onclick=function(){handleConfirm(false);}
        function handleConfirm(isLogout){
            if(isLogout){
                sessionStorage.setItem('isLogin','false');
                window.location.href = "Login.html";
                body.style.overflow="auto";
                logOut_confirm.style.display="none";
            }else{
                body.style.overflow="auto";
                logOut_confirm.style.display="none";
            }
        }
    }

    //为增删改查里面的按钮添加点击样式
    for (var i = 0; i < CURD_button.length; i++) {
        (function (index) {
            // 鼠标按下事件
            CURD_button[index].addEventListener("mousedown", function () {
                this.style.backgroundColor = "rgb(40, 109, 138)";
            }, false);

            // 鼠标抬起事件
            window.addEventListener("mouseup", function () {
                CURD_button[index].style.backgroundColor = "#b0e1ad";
            }, false);

            // 鼠标悬停事件
            CURD_button[index].addEventListener("mouseover", function () {
                this.style.backgroundColor = "rgb(137, 192, 135)";
            }, false);

            // 鼠标移出事件
            CURD_button[index].addEventListener("mouseout", function () {
                this.style.backgroundColor = "#b0e1ad";
            }, false);
        })(i);
    }
}());
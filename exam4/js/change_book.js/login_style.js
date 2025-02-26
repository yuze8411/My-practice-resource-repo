(function(){
    var login_title=document.getElementById("login_title");
    var register_title=document.getElementById("register_title");
    var login_box=document.getElementById("login_box");
    var register_box=document.getElementById("register_box");

    login_title.style.backgroundColor="rgb(112, 20, 241)";
    var nowC=login_box;
    var nowY=login_title;
    function change_style(c1,c2,y1,y2){
        if(c1==c2)return;
        c1.style.width="100%";
        c2.style.width="0";
        nowC=c1;
        y1.style.backgroundColor="rgb(112, 20, 241)";
        y2.style.backgroundColor="white";
        nowY=y1;
    }
    login_title.onclick=function(){
        change_style(login_box,nowC,login_title,nowY);
    } 
    register_title.onclick=function(){
        change_style(register_box,nowC,register_title,nowY);
    } 
}());
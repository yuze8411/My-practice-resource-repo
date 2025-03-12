(function(){
    var login_title=document.getElementById("login_title");
    var register_title=document.getElementById("register_title");
    var login_box=document.getElementById("login_box");
    var register_box=document.getElementById("register_box");
    var confirm_login=document.getElementById("confirm_login");
    var confirm_register=document.getElementById("confirm_register");
    confirm_register.className="confirm_login1";

    confirm_register.addEventListener("mousedown",function(){
        confirm_register.className="confirm_login2";
    },false);
    confirm_register.addEventListener("mouseup",function(){
        confirm_register.className="confirm_login1";
        window.addEventListener("mouseup",function(){
            confirm_register.className="confirm_login1";
        },false);
    },false);

    confirm_login.className="confirm_login1";
    confirm_login.addEventListener("mousedown",function(){
        confirm_login.className="confirm_login2";
        window.addEventListener("mouseup",function(){
            confirm_login.className="confirm_login1";
        },false);
    },false);
    confirm_login.addEventListener("mouseup",function(){
        confirm_login.className="confirm_login1";
    },false);

    login_title.style.backgroundColor="rgba(151,228,211,0.8)";
    var nowC=login_box;
    var nowY=login_title;
    function change_style(c1,c2,y1,y2){
        if(c1==c2)return;
        c1.style.width="100%";
        c2.style.width="0";
        nowC=c1;
        y1.style.backgroundColor="rgba( 151,228,211,0.8)";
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
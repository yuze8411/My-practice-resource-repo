(function(){
    var r_email=document.getElementById("r_email");
    var r_password=document.getElementById("r_password");
    var r_code=document.getElementById("r_code");
    var request_code=document.getElementById("request_code");
    var confirm_register=document.getElementById("confirm_register");
    var information_register=document.getElementById("information_register");


    const COUNTDOWN=60;     //发送验证码倒计时时间
    var Countdown;
    var timer;              //记录验证码定时器，防止多个定时器同时存在
    function restoryCoundown(){         //用来获取验证码倒计时，防止页面刷新时倒计时清零
        var Sendtime=localStorage.getItem('Sendtime')-0;
        var endtime=localStorage.getItem('endtime')-0;
        if(Sendtime&&endtime){
            var nowtime=Date.now();
            if(nowtime>=endtime){
                localStorage.removeItem('Sendtime');
                localStorage.removeItem('endtime');
            }else{
                clearInterval(timer);               //如果倒计时还没有结束，那么发送验证码的按钮仍然处于倒计时无法再次发送
                request_code.disabled = true;
                Countdown=Math.floor((endtime-nowtime)/1000);
                timer = setInterval(updateCountdown,1000);
            }
        }else{
            Countdown=COUNTDOWN;
        }
    }
    restoryCoundown();      //调用用来判断是否倒计时还存在，如果存在则显示倒计时
    function updateCountdown(){         //用来更新倒计时显示
        if(Countdown===0){
            request_code.disabled=false;
            request_code.innerText="获取";
            clearInterval(timer);
        }else{
            request_code.innerText=Countdown;
            Countdown--;
        }
    }
    const reg_email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const xhr_getcode=new XMLHttpRequest();
    function CueWordColor(color){
        information_register.style.color=color;
    }
    
    function infSta(str){
        information_register.innerHTML=str;
        setTimeout(() => {
            CueWordColor("rgba(250,44,25,1)");
            information_register.innerHTML="";
        }, 1000);
    }
    request_code.onclick=function(){
        var email=r_email.value;    
        if(email==""){
            CueWordColor("rgb(255, 162, 0)");
            infSta("邮箱不能为空~");
            return;
        }else if(!reg_email.test(email)){
            CueWordColor("rgb(255, 162, 0)");
            infSta("邮箱格式错误~");
            return;
        }
        var code_JSON=JSON.stringify({
            "email":email,
            "type":0
        });
        xhr_getcode.open("post","http://47.112.110.215:8989/auth/verifyCode",true);
        xhr_getcode.setRequestHeader('Content-Type', 'application/json');
        xhr_getcode.send(code_JSON);
        xhr_getcode.onreadystatechange=function(){
            try {
                if(xhr_getcode.readyState==4){
                    if(xhr_getcode.status>=200&&xhr_getcode.status<300){
                        infSta("已发送验证码~");
                        //验证码倒计时发送后显示的部分放在这里用来防止当邮箱已经被注册后进入倒计时
                        var SendTime=Date.now();                 //倒计时开始时的时间戳
                        var endTime=SendTime + COUNTDOWN*1000;   //倒计时结束时的时间戳
                        localStorage.setItem('Sendtime',SendTime+'');     //保存数据到本地里面，便于重新加载页面时验证码倒计时的重新计算
                        localStorage.setItem('endtime',endTime+'');
                        Countdown=COUNTDOWN;
                        request_code.innerText=Countdown;
                        request_code.disabled=true;
                        timer = setInterval(updateCountdown,1000);
                    }else{
                        var response=JSON.parse(xhr_getcode.responseText);
                        infSta(response.message);
                    }
                }
            } catch (error) {
                var response=JSON.parse(xhr_getcode.responseText);
                infSta(response.message);
            }
        }
    }
    
    const xhr_register=new XMLHttpRequest();
    confirm_register.onclick=function(){
        var password=r_password.value;
        var code=r_code.value-0;
        var email=r_email.value;
        if(email==""){
            CueWordColor("rgb(255, 162, 0)");
            infSta("请输入邮箱~");
            return;
        }else if(!reg_email.test(email)){
            CueWordColor("rgb(255, 162, 0)");
            infSta("邮箱格式错误~");
            return;
        }
        if(password==""){
            CueWordColor("rgb(255, 162, 0)");
            infSta("请输入密码~");
            return;
        }else if(code==""){
            CueWordColor("rgb(255, 162, 0)");
            infSta("请输入验证码~");
            return;
        }else if(password.length<6){
            infSta("密码要大于6位~");
            return;
        }
        var register_inf_JSON=JSON.stringify({
           "email":email,
           "password":password,
           "code":code 
        });
        xhr_register.open("post","http://47.112.110.215:8989/auth/register",true);
        xhr_register.setRequestHeader('Content-Type', 'application/json');
        xhr_register.send(register_inf_JSON);
        xhr_register.onreadystatechange=function(){
            try {
                if(xhr_register.readyState==4){
                    if(xhr_register.status>=200&&xhr_register.status<300){
                        infSta("注册成功~");
                    }else{
                        var response=JSON.parse(xhr_register.responseText);
                        infSta("验证码错误~");
                    }
                }
            } catch (error) {
                var response=JSON.parse(xhr_register.responseText);
                infSta(response.message);
            }
        }
    }
}());
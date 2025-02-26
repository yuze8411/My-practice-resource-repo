(function(){
    var r_email=document.getElementById("r_email");
    var r_password=document.getElementById("r_password");
    var r_code=document.getElementById("r_code");
    var request_code=document.getElementById("request_code");
    var confirm_register=document.getElementById("confirm_register");
    var information_register=document.getElementById("information_register");

    const reg_email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const xhr_getcode=new XMLHttpRequest();
    function infSta(str){
        information_register.innerHTML=str;
        setTimeout(() => {
            information_register.innerHTML="";
        }, 2000);
    }
    request_code.onclick=function(){
        var email=r_email.value;
        var code;
        if(email==""){
            infSta("邮箱不能为空~");
            return;
        }else if(!reg_email.test(email)){
            infSta("邮箱格式错误~");
            return;
        }
        code_JSON=JSON.stringify({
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
            infSta("请输入邮箱~");
            return;
        }else if(!reg_email.test(email)){
            infSta("邮箱格式错误~");
            return;
        }
        if(password==""){
            infSta("请输入密码~");
            return;
        }else if(code==""){
            infSta("请输入验证码~");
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
                    if(xhr_register.status>=200&&xhr_register<300){
                        infSta("注册成功~");
                    }else{
                        var response=JSON.parse(xhr_register.responseText);
                        infSta(response.message);
                    }
                }
            } catch (error) {
                var response=JSON.parse(xhr_register.responseText);
                infSta(response.message);
            }
        }
    }
}());
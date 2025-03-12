(function () {
    var l_email = document.getElementById("l_email");
    var l_password = document.getElementById("l_password");
    var confirm_login = document.getElementById("confirm_login");
    var information_login = document.getElementById("information_login");
    var isLogin=sessionStorage.getItem('isLogin');
    if(isLogin=='true'){
        window.location.href = "CRUD.html";
    }
    function CueWordColor(color){
        information_login.style.color=color;
    }
    function delete_inf() {
        setTimeout(function () {
            CueWordColor("rgba(250,44,25,1)");
            information_login.innerHTML = "";
        }, 1000);
    }

    confirm_login.onclick = function () {
        // 输入验证
        const xhr_login = new XMLHttpRequest();
        var email = l_email.value;
        var password = l_password.value;
        if (!email || !password) {
            information_login.innerHTML = "用户名或密码不能为空~";
            CueWordColor("rgb(255, 162, 0)");
            delete_inf();
            return;
        }

        xhr_login.open("post", "http://47.112.110.215:8989/auth/login", true);
        var login_JSON = JSON.stringify({
            "email": email,
            "password": password
        });
        xhr_login.setRequestHeader('Content-Type', 'application/json');
        xhr_login.send(login_JSON);
        console.log("发送的登录数据为：" + login_JSON);

        xhr_login.onreadystatechange = function () {
            try {
                if (xhr_login.readyState === 4) {
                    if (xhr_login.status >= 200 && xhr_login.status < 300) {
                        CueWordColor("rgb(3, 177, 69)");
                        information_login.innerHTML = "登录成功~";
                        delete_inf();
                        var response=JSON.parse(xhr_login.responseText);
                        var token=response.data.token;
                        localStorage.setItem('token',token);
                        sessionStorage.setItem('isLogin','true');
                        // 修正 window.location.href 的使用
                        setTimeout(() => {
                             window.location.href = "CRUD.html";
                        }, 1000);
                       
                    } else if (xhr_login.status === 403) {
                        information_login.innerHTML = "邮箱或者密码错误~";
                        delete_inf();
                    } else if (xhr_login.status === 400) {
                        information_login.innerHTML = "用户名或密码不能为空~";
                        delete_inf();
                    }
                }
            } catch (error) {
                // 修正错误处理
                if(response.message=="用户不存在, 请先注册"){
                    information_login.innerHTML = "用户不存在,请先注册~";
                    delete_inf();
                    return;
                }
                information_login.innerHTML = "请求错误: " + error.message;
            }
        };
    };
}());
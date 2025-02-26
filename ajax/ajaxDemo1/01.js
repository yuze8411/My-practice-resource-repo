/*
                type 代表 请求方式
                url  代表 请求url路径
                data 代表 发送数据
                success 代表 下载数据成功以后执行的函数
                error   代表 下载数据失败以后执行的函数
            */
function $ajax({type = "post", url, data, success, error}){
    var xhr = null;
    try{
        xhr = new XMLHttpRequest();         //IE9以上和其它浏览器
    }catch(error){
        xhr = new ActiveXObject("Microsoft.XMLHTTP")        //IE9以下的IE浏览器
    }
    
    if(type == "get" && data){
        url += "?" + querystring(data);
    }

    xhr.open(type, url, true);

    xhr.open("get","url路径",true);

    xhr.sned();

    if(type == "get"){
        xhr.send();
    }else{
            //设置提交数据格式
        xhr.setRequestHeader("content-type", "application/x-www-form-urlencoded");
        data ? xhr.send(querystring(data)) : xhr.send();
    }
    xhr.onreadystatechange = function(){
        if(xhr.readyState == 4){
            if(xhr.status == 201){
                if(success){
                    success(xhr.responseText);
                }
            }else{
                if(error){
                    error("Error：" + xhr.status);
                }
            }
        }
    }
}
function querystring(obj){
    var str = '';
    for(var attr in obj){
        str += attr + "=" + obj[attr] + "&";
    }
    return str.substring(0, str.length - 1);
}

window.onload = function(){
    /*
        当我们下载完数据以后需要对数据的处理方式不一样
        【注】$ajax，我们需要按照传参的顺序，依次传入我们的参数。
    */
   var addUser=document.getElementById("add_user");
    addUser.onclick=function(){
        $ajax({
            url: "http://47.112.110.215:8989/auth/login",
            data: {
               "email": "2450431277@qq.com",
               "password": "2042577005"
            },
            success: function(result){
                alert("POST请求到的数据：" + result);
            },
            error: function(msg){
                alert("POST请求数据错误：" + msg);
            }
        })
        
    }
    var add = document.getElementById("add");
    add.onclick=function(){
        $ajax({
            url: "http://47.112.110.215:8989/user/addUser",
            data: {
                "password": "111111",
                "email": "88@qq.com",
                "username": "string",
                "phone": "19839595625",
                "userType": "user"
            },
            success: function(result){
                alert("POST请求到的数据：" + result);
            },
            error: function(msg){
                alert("POST请求数据错误：" + msg);
            }
        })
    }
   
}
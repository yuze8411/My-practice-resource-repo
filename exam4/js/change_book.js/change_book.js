(function(){
    var change_book_input=document.getElementById("change_book_input");
    var change_button=document.getElementById("change_button");
    var refresh2=document.getElementById("refresh2");
    var book_list_change_container=document.getElementById("book_list_change_container");
    var change_book_information=document.getElementById("change_book_information");
    const token = localStorage.getItem('token');        //获取token
     /*  显示初始图书 */
     function beginList(){
        const xhr_begList=new XMLHttpRequest();
        xhr_begList.open("get","http://47.112.110.215:8989/assets/assetList",true);
        xhr_begList.setRequestHeader('Authorization', `Bearer ${token}`);
        xhr_begList.send();
        xhr_begList.onreadystatechange=function(){
            try {
                if(xhr_begList.readyState==4){
                    if(xhr_begList.status>=200&&xhr_begList.status<300){
                        var response=JSON.parse(xhr_begList.responseText);
                        var start_booknum=response.data.records.length;
                        for(var i=0;i<start_booknum;i++){
                            var div=document.createElement("div");
                            div.innerHTML=response.data.records[i].id;
                            book_list_change_container.appendChild(div);
                            var div=document.createElement("div");
                            div.innerHTML=response.data.records[i].name;
                            book_list_change_container.appendChild(div);
                            var div=document.createElement("div");
                            div.innerHTML=response.data.records[i].description;
                            book_list_change_container.appendChild(div);
                        }
                    }
                }
            } catch (error) {
                alert("请求错误！！");
            }
        }
    }
    beginList();
    refresh2.addEventListener("click",function(){
        book_list_change_container.innerHTML=" <h4>id</h4> <h4>书名</h4><h4>描述</h4>";
        beginList();
    },false);
    const xhr_chaList=new XMLHttpRequest();
    change_book_input.oninput=function(){       //输入时实时的根据关键字获取列表
        var name=change_book_input.value;
        var url_change="http://47.112.110.215:8989/assets/assetList?keywords="+name;
        xhr_chaList.open("get",url_change,true);
        xhr_chaList.setRequestHeader('Authorization', `Bearer ${token}`);
        xhr_chaList.send();
        xhr_chaList.onreadystatechange=function(){
            try {
                if(xhr_chaList.readyState==4){
                    if(xhr_chaList.status>=200&&xhr_chaList.status<300){
                        var response=JSON.parse(xhr_chaList.responseText);
                        var start_booknum=response.data.records.length;
                        book_list_change_container.innerHTML=" <h4>id</h4> <h4>书名</h4><h4>描述</h4>";
                        for(var i=0;i<start_booknum;i++){
                            if(response.data.records[i].name===name){
                                var div=document.createElement("div");
                                div.innerHTML=response.data.records[i].id;
                                book_list_change_container.appendChild(div);
                                var div=document.createElement("div");
                                div.innerHTML=response.data.records[i].name;
                                book_list_change_container.appendChild(div);
                                var div=document.createElement("div");
                                div.innerHTML=response.data.records[i].description;
                                book_list_change_container.appendChild(div);
                            }
                        }
                        if(name==""){
                            book_list_change_container.innerHTML=" <h4>id</h4> <h4>书名</h4><h4>描述</h4>";
                            beginList();
                        }
                    }
                }
            } catch (error) {
                alert("请求错误！！");
            }
        }
    }
}());
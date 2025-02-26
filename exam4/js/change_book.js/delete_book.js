(function(){
    var delete_book_input=document.getElementById("delete_book_input");
    var delete_book_input_id=document.getElementById("delete_book_input_id");
    var delete_button=document.getElementById("delete_button");
    var book_list_delete_container=document.getElementById("book_list_delete_container");
    var refresh1=document.getElementById("refresh1");
    var information_delete=document.getElementById("information_delete");
    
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
                            book_list_delete_container.appendChild(div);
                            var div=document.createElement("div");
                            div.innerHTML=response.data.records[i].name;
                            book_list_delete_container.appendChild(div);
                            var div=document.createElement("div");
                            div.innerHTML=response.data.records[i].description;
                            book_list_delete_container.appendChild(div);
                        }
                    }
                }
            } catch (error) {
                alert("请求错误！！");
            }
        }
    }
    beginList();
    refresh1.addEventListener("click",function(){
        book_list_delete_container.innerHTML=" <h4>id</h4> <h4>书名</h4><h4>描述</h4>";
        beginList();
    },false);

    /*当输入书名时图书列表内容改变*/ 
    const xhr_chaList=new XMLHttpRequest();

    delete_book_input.oninput=function(){
        var name=escapeStr(delete_book_input.value);
        var url_delete="http://47.112.110.215:8989/assets/assetList?keywords="+name;
        xhr_chaList.open("get",url_delete,true);
        xhr_chaList.setRequestHeader('Authorization', `Bearer ${token}`);
        xhr_chaList.send();
        xhr_chaList.onreadystatechange=function(){
            try {
                if(xhr_chaList.readyState==4){
                    if(xhr_chaList.status>=200&&xhr_chaList.status<300){
                        var response=JSON.parse(xhr_chaList.responseText);
                        var start_booknum=response.data.records.length;
                        book_list_delete_container.innerHTML=" <h4>id</h4> <h4>书名</h4><h4>描述</h4>";
                        for(var i=0;i<start_booknum;i++){
                            
                            var div=document.createElement("div");
                            div.innerHTML=response.data.records[i].id;
                            book_list_delete_container.appendChild(div);
                            var div=document.createElement("div");
                            div.innerHTML=response.data.records[i].name;
                            book_list_delete_container.appendChild(div);
                            var div=document.createElement("div");
                            div.innerHTML=response.data.records[i].description;
                            book_list_delete_container.appendChild(div);
                            
                        }
                        if(name==""){
                            book_list_delete_container.innerHTML=" <h4>id</h4> <h4>书名</h4><h4>描述</h4>";
                            beginList();
                        }
                    }
                }
            } catch (error) {
                alert("请求错误！！");
            }
        }
    }
   
    const xhr_delete=new XMLHttpRequest();
    delete_button.onclick=function(){
        var id=delete_book_input_id.value;
        if (!id) {
            information_delete.innerHTML="请输入要删除书籍的id~";
            setTimeout(() => {
                information_delete.innerHTML="";
            }, 2000);
            return;
        }
        var delete_href="http://47.112.110.215:8989/assets/delete?resourceIds="+id;
        xhr_delete.open("delete",delete_href,true);
        xhr_delete.setRequestHeader('Authorization', `Bearer ${token}`);
        xhr_delete.send();
        xhr_delete.onreadystatechange=function(){
            try {
                if(xhr_delete.readyState==4){
                    if(xhr_delete.status>=200&&xhr_delete.status<300){
                        var response=JSON.parse(xhr_delete.responseText);
                        /*if(response.data.message=="删除失败"){
                            information_delete.innerHTML="Id不存在";
                            setTimeout(() => {
                                information_delete.innerHTML="";
                            }, 2000);
                            return;
                        }*/
                        information_delete.innerHTML="删除成功";
                        setTimeout(() => {
                            information_delete.innerHTML="";
                        }, 2000);
                    }else{
                        var response=JSON.parse(xhr_delete.responseText);
                        information_delete.innerHTML=response.data.message;
                        setTimeout(() => {
                            information_delete.innerHTML="";
                        }, 2000);
                    }
                }
            } catch (error) {
                information_delete.innerHTML="请求错误~~";
                setTimeout(() => {
                    information_delete.innerHTML="";
                }, 2000);
            }
        }
    }
    
}());


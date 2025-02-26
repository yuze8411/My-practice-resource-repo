(function(){
    var search_book_input=document.getElementById("search_book_input");
    var search_btn=document.getElementById("search");
    var book_list_search_container=document.getElementById("book_list_search_container");

    const token = localStorage.getItem('token');        //获取token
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
                            book_list_search_container.appendChild(div);
                            var div=document.createElement("div");
                            div.innerHTML=response.data.records[i].name;
                            book_list_search_container.appendChild(div);
                            var div=document.createElement("div");
                            div.innerHTML=response.data.records[i].description;
                            book_list_search_container.appendChild(div);
                        }
                    }
                }
            } catch (error) {
                alert("请求错误！！");
            }
        }
    }
    beginList();
    const xhr_search=new XMLHttpRequest();
    search_btn.onclick=function(){
        var name=search_book_input.value;
        var url_search="http://47.112.110.215:8989/assets/assetList?keywords="+name;
        xhr_search.open("get",url_search,true);
        xhr_search.setRequestHeader('Authorization', `Bearer ${token}`);
        xhr_search.send();
        xhr_search.onreadystatechange=function(){
            try {
                if(xhr_search.readyState==4){
                    if(xhr_search.status>=200&&xhr_search.status<300){
                        var response=JSON.parse(xhr_search.responseText);
                        var start_booknum=response.data.records.length;
                        book_list_search_container.innerHTML=" <h4>id</h4> <h4>书名</h4><h4>描述</h4>";
                        for(var i=0;i<start_booknum;i++){
                            if(response.data.records[i].name==name){
                                var div=document.createElement("div");
                                div.innerHTML=response.data.records[i].id;
                                book_list_search_container.appendChild(div);
                                var div=document.createElement("div");
                                div.innerHTML=response.data.records[i].name;
                                book_list_search_container.appendChild(div);
                                var div=document.createElement("div");
                                div.innerHTML=response.data.records[i].description;
                                book_list_search_container.appendChild(div);
                            }else if(name==""){
                                book_list_search_container.innerHTML=" <h4>id</h4> <h4>书名</h4><h4>描述</h4>";
                                beginList();
                            }
                        }
                    }
                }
            } catch (error) {
                alert("请求出错~");
            }
        }
    }

}());
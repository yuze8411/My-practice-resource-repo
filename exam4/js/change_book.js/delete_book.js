(function(){
    var delete_book_input=document.getElementById("delete_book_input");
    var delete_book_input_id=document.getElementById("delete_book_input_id");
    var delete_button=document.getElementById("delete_button");
    var book_list_delete_container=document.getElementById("book_list_delete_container");
    var refresh1=document.getElementById("refresh1");
    var information_delete=document.getElementById("information_delete");
    var paging=document.getElementById("paging");
    var pagNum_box=paging.getElementsByTagName("li");
    var left_move=document.getElementById("left_move");
    var right_move=document.getElementById("right_move");
    const token = localStorage.getItem('token');        //获取token
    /*设置分页按钮的变化和分页功能*/
        /*默认第一页/设置样式*/
    var nowpag=1;
    pagNum_box[0].firstElementChild.style.borderBottom="rgb(130, 128, 125) 2px solid"
    function setPageStyle_num(pagNum1){          //设置底部按钮的样式/数量
        if(pagNum1==1){
            left_move.style.display="none";
            right_move.style.display="none";
            for(var i=1;i<4;i++){
                pagNum_box[i].style.display="none";
            }
        }else if(pagNum1==2){
            for(var i=2;i<4;i++){
                pagNum_box[i].style.display="none";
            }
        }else if(pagNum1==3){
            pagNum_box[3].style.display="none";
        }
    }
    var nowPlace=1;
    var pagNum;
    //左右按钮的点击事件
    function clickButtonMove(nowpag1,pagNum1,l_r){
        if ((l_r === 'left' && nowpag1 === 1) || (l_r === 'right' && nowpag1 === pagNum1)) return;
        book_list_delete_container.innerHTML=" <h4>id</h4> <h4>书名</h4><h4>描述</h4>";
        const xhr_begList=new XMLHttpRequest();
        if(l_r=="left")var url_assetList="http://47.112.110.215:8989/assets/assetList?page="+(nowpag1-1);
        if(l_r=="right")var url_assetList="http://47.112.110.215:8989/assets/assetList?page="+(nowpag1+1);
        xhr_begList.open("get",url_assetList,true);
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
                        window.scrollTo({
                            top: 0,
                            left: 0,
                            behavior:'smooth'
                        });
                        if(l_r=="left"){nowpag-=1;nowPlace--;}
                        if(l_r=="right"){nowpag+=1;nowPlace++;}
                        if(!((nowpag1>=pagNum1-2)||(nowpag1<=2))){
                            for(var i=0;i<4;i++){   //设置点击按钮后分页按钮的页数显示
                                var innerhtml=pagNum_box[i].firstElementChild.innerHTML-0;
                                l_r=="left"?innerhtml-=1:innerhtml+=1;
                                pagNum_box[i].firstElementChild.innerHTML=innerhtml;
                            }
                        }
                        pageButtonStyleRefresh();
                        
                    }
                }
            } catch (error) {
                alert("请求错误！！");
            }
        }
    }
    //分页按钮绑定的函数，只完成数据的刷新，不对样式进行处理
    
    function pageClickFunction(targetpage,targetPlace){
        if(nowPlace==targetPlace)return;
        const xhr_begList=new XMLHttpRequest();
        var url_assetList="http://47.112.110.215:8989/assets/assetList?page="+targetpage;
        xhr_begList.open("get",url_assetList,true);
        xhr_begList.setRequestHeader('Authorization', `Bearer ${token}`);
        xhr_begList.send();
        xhr_begList.onreadystatechange=function(){
            try {
                if(xhr_begList.readyState==4){
                    if(xhr_begList.status>=200&&xhr_begList.status<300){
                        book_list_delete_container.innerHTML=" <h4>id</h4> <h4>书名</h4><h4>描述</h4>";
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
                        window.scrollTo({
                            top: 0,
                            left: 0,
                            behavior:'smooth'
                        });
                        nowpag=targetpage;
                        nowPlace=targetPlace;
                        pageButtonStyleRefresh();
                    }
                }
            } catch (error) {
                alert("请求错误！！");
            }
        }
    }
    function pageButtonStyleRefresh(){
        function allDark(){
            for(var i=0;i<4;i++){
                pagNum_box[i].firstElementChild.style.borderBottom="none";
            }
        }
        function Light(num){
            allDark();
            pagNum_box[num-1].firstElementChild.style.borderBottom="rgb(130, 128, 125) 2px solid";
        }
        function refreshPage() {
            for (let i = 0; i < 4; i++) {
                let pageNumber = nowpag - nowPlace + 1 + i;
                if (pageNumber > pagNum) pageNumber = pagNum; // 确保不超过总页数
                pagNum_box[i].firstElementChild.innerHTML = pageNumber;
            }
        }
        if(nowpag==2&&nowPlace==2){
            Light(2);
            refreshPage();
        }else if(nowpag==1&&nowPlace==1){
            Light(1);
            refreshPage();
        }else if(nowpag>2&&nowpag<pagNum-3&&nowPlace!=2){
            Light(2);
            nowPlace=2;
            refreshPage();
        }else if(nowpag==pagNum-2){
            Light(2);
            nowPlace=2;
            refreshPage();
        }else if(nowpag==pagNum-1){
            nowPlace=3;
            Light(3);
            refreshPage();
        }else if(nowpag==pagNum){
            nowPlace=4;
            Light(4);
            refreshPage();
        }else if(nowpag>1&&nowPlace==1){
            nowPlace=2;
            Light(2);
            refreshPage();
        }
    }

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
                        pagNum=Math.ceil((response.data.total)/10);
                        setPageStyle_num(pagNum);
                        left_move.onclick=function(){clickButtonMove(nowpag,pagNum,"left");}
                        right_move.onclick=function(){clickButtonMove(nowpag,pagNum,"right");}
                        for (var i = 0; i < 4; i++) {
                            (function (index) {
                                pagNum_box[index].onclick = function () {
                                    var targetInnerhtml = pagNum_box[index].firstElementChild.innerHTML - 0;
                                    pageClickFunction(targetInnerhtml, index + 1);
                                };
                            })(i);
                        }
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


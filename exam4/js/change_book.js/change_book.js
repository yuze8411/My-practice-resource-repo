(function(){
    var change_book_input=document.getElementById("change_book_input");
    var refresh2=document.getElementById("refresh2");
    var book_list_change_container=document.getElementById("book_list_change_container");
    var change_book_information=document.getElementById("change_book_information");
    var paging=document.getElementById("paging1"); 
    var pagNum_box = paging.getElementsByTagName("li");
    var left_move=document.getElementById("left_move1");
    var right_move=document.getElementById("right_move1");
    var change_page_information=document.getElementById("change_page_information");
    var change_jumpNum_input=document.getElementById("change_jumpNum_input");
    var change_page_jump=document.getElementById("change_page_jump");
    var change_jumpNum_post=document.getElementById('change_jumpNum_post');

    const token = localStorage.getItem('token');  //获取token
          
    function description_none(i,obj,response){
        if(response.data.records[i].description==""){
            obj.innerHTML="无";
        }else{
            obj.innerHTML=response.data.records[i].description;
        }
    }
    /*设置分页按钮的变化和分页功能*/
        /*默认第一页/设置样式*/
        var nowpag=1;
        var nowPlace=1;
        var pagNum;
        var name;
        pagNum_box[0].firstElementChild.style.borderBottom="rgb(130, 128, 125) 2px solid";
        function setPageStyle_num(pagNum1){          //设置底部按钮的样式/数量
            if(pagNum1==0){
                left_move.style.display = "none";
                right_move.style.display = "none";
                for (var i = 0; i < 4; i++) {
                    pagNum_box[i].style.display = "none";
                }
            }
            if (pagNum1 == 1) {
                left_move.style.display = "none";
                right_move.style.display = "none";
                for (var i = 1; i < 4; i++) {
                    pagNum_box[i].style.display = "none";
                }
            } else if (pagNum1 == 2) {
                for (var i = 2; i < 4; i++) {
                    pagNum_box[i].style.display = "none";
                }
                for (var i = 0; i < 2; i++) {
                    pagNum_box[i].style.display = "block";
                }
                left_move.style.display = "block";
                right_move.style.display = "block";
            } else if (pagNum1 == 3) {
                left_move.style.display = "block";
                right_move.style.display = "block";
                for (var i = 0; i < 3; i++) {
                    pagNum_box[i].style.display = "block";
                }
                pagNum_box[3].style.display = "none";
            } else {
                for (var i = 0; i < 4; i++) {
                    pagNum_box[i].style.display = "block";
                }
                left_move.style.display = "block";
                right_move.style.display = "block";
            }
        }
       
        //左右按钮的点击事件
        function clickButtonMove(nowpag1,pagNum1,l_r,isUrlAddName,name){
            if ((l_r === 'left' && nowpag1 === 1) || (l_r === 'right' && nowpag1 === pagNum1)) return;
            book_list_change_container.innerHTML=" <h4>id</h4> <h4>书名</h4><h4>描述</h4>";
            const xhr_begList=new XMLHttpRequest();
            if(isUrlAddName){
                if (l_r == "left") var url_assetList = "http://47.112.110.215:8989/assets/assetList?keywords="+name+"&page=" + (nowpag1 - 1);
                if (l_r == "right") var url_assetList = "http://47.112.110.215:8989/assets/assetList?keywords="+name+"&page=" + (nowpag1 + 1);
            }else{
                if (l_r == "left") var url_assetList = "http://47.112.110.215:8989/assets/assetList?page=" + (nowpag1 - 1);
                if (l_r == "right") var url_assetList = "http://47.112.110.215:8989/assets/assetList?page="+ (nowpag1 + 1);
            }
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
                                div.innerHTML=myId[response.data.records[i].id];
                                book_list_change_container.appendChild(div);
                                var div=document.createElement("div");
                                div.innerHTML=response.data.records[i].name;
                                book_list_change_container.appendChild(div);
                                var div=document.createElement("div");
                                description_none(i,div,response);
                                book_list_change_container.appendChild(div);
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
                            pageButtonStyleRefresh(pagNum);
                            pageInformation(nowpag,pagNum);
                        }
                    }
                } catch (error) {
                    alert("请求错误！！");
                }
            }
        }
        //分页按钮绑定的函数，只完成数据的刷新，不对样式进行处理
        
        function pageClickFunction(targetpage,targetPlace,isUrlAddName,name){
            if(nowPlace==targetPlace)return;
            const xhr_begList=new XMLHttpRequest();
            if(isUrlAddName){
                var url_assetList = "http://47.112.110.215:8989/assets/assetList?keywords="+name+"&page=" + targetpage;
            }else{
                var url_assetList = "http://47.112.110.215:8989/assets/assetList?page=" + targetpage;
            }
            xhr_begList.open("get",url_assetList,true);
            xhr_begList.setRequestHeader('Authorization', `Bearer ${token}`);
            xhr_begList.send();
            xhr_begList.onreadystatechange=function(){
                try {
                    if(xhr_begList.readyState==4){
                        if(xhr_begList.status>=200&&xhr_begList.status<300){
                            book_list_change_container.innerHTML=" <h4>id</h4> <h4>书名</h4><h4>描述</h4>";
                            var response=JSON.parse(xhr_begList.responseText);
                            var start_booknum=response.data.records.length;
                            for(var i=0;i<start_booknum;i++){
                                var div=document.createElement("div");
                                div.innerHTML=myId[response.data.records[i].id];
                                book_list_change_container.appendChild(div);
                                var div=document.createElement("div");
                                div.innerHTML=response.data.records[i].name;
                                book_list_change_container.appendChild(div);
                                var div=document.createElement("div");
                                description_none(i,div,response);
                                book_list_change_container.appendChild(div);
                            }
                            window.scrollTo({
                                top: 0,
                                left: 0,
                                behavior:'smooth'
                            });
                            nowpag=targetpage;
                            nowPlace=targetPlace;
                            pageButtonStyleRefresh(pagNum);
                            pageInformation(nowpag,pagNum);
                        }
                    }
                } catch (error) {
                    alert("请求错误！！");
                }
            }
        }
        function pageButtonStyleRefresh(pagNum){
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
            }else if (nowpag > 2 && nowpag <= pagNum - 3 && nowPlace != 2) {       //点击位置为非2，且点击位置的page大小处于边界除去边界两边特殊位置之间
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
                if(pagNum<4){
                    Light(nowPlace);
                    refreshPage();
                }else{
                    nowPlace = 4;
                    Light(4);
                    refreshPage();
                }
            }else if(nowpag>1&&nowPlace==1){
                nowPlace=2;
                Light(2);
                refreshPage();
            }
        }
    
    function invoking(isResetNow,isUrlAddName,name,pagNum){      //封装调用的一系列函数，包含分页按钮的功能，false表示调用时不刷新nowpage和nowpalce
        if(isResetNow){                                         
            nowPlace=1;
            nowpag=1;
        }
        if(pagNum==0){
            setPageStyle_num(1);
            return;
        }
        setPageStyle_num(pagNum);
        left_move.onclick = function () { clickButtonMove(nowpag, pagNum, "left",isUrlAddName,name); }
        right_move.onclick = function () { clickButtonMove(nowpag, pagNum, "right",isUrlAddName,name); }
        for (var i = 0; i < 4; i++) {
            (function (index) {
                pagNum_box[index].onclick = function () {
                    var targetInnerhtml = pagNum_box[index].firstElementChild.innerHTML - 0;
                    pageClickFunction(targetInnerhtml, index + 1,isUrlAddName,name);
                };
            })(i);
        } 
        pageButtonStyleRefresh(pagNum);
    }
        //当前页码和总页数
    function pageInformation(nowpage,pagNum){
        if(pagNum==0){
            var pagIn=`当前为第0页，共${pagNum}页`;
            change_page_information.innerText=pagIn;
            return;
        }
        var pagIn=`当前为第${nowpage}页，共${pagNum}页`;
        change_page_information.innerText=pagIn;
    }

    //根据输入页数进行跳转
    
    function pagJump(pagNum1,name){
        if(change_jumpNum_input.value=="")return;
        var tp=parseInt(change_jumpNum_input.value);
        if(pagNum1==0||pagNum1==1){
            change_page_jump.style.display="none";
            return;
        }
        if(tp==nowpag)return;
         // 确保输入的页码在有效范围内
        if (tp < 1) {
            tp = 1;
        } else if (tp > pagNum1) {
            tp = pagNum1;
        }

        // 根据跳转的页码更新 nowPlace
        if (tp <= 2) {
            nowPlace = tp;
        } else if (tp >= pagNum1 - 1) {
            nowPlace = 4 - (pagNum1 - tp);
        } else {
            nowPlace=1;             //如果跳转页数处于两边界除去特殊位置的中间时，直接将nowplace赋值为1，使分页按钮按点击第一个位置算来刷新按钮样式
        }

        nowpag = tp;                //跳转后的nowpage即当前页数等于目标tp页数
        const xhr_pagJump=new XMLHttpRequest();
        if(name){
            var url=`http://47.112.110.215:8989/assets/assetList?keywords=${name}&page=${tp}`;
        }else if(name==""){
            var url=`http://47.112.110.215:8989/assets/assetList?page=${tp}`;
        }
        xhr_pagJump.open("get",url,true);
        xhr_pagJump.setRequestHeader('Authorization', `Bearer ${token}`);
        xhr_pagJump.send();
        xhr_pagJump.onreadystatechange = function () {
            try {
                if (xhr_pagJump.readyState == 4) {
                    if (xhr_pagJump.status >= 200 && xhr_pagJump.status < 300) {
                        var response = JSON.parse(xhr_pagJump.responseText);
                        var start_booknum = response.data.records.length;
                        pagNum = Math.ceil((response.data.total) / 10);         //获取页数
                        invoking(false,name?true:false,name,pagNum);
                        book_list_change_container.innerHTML = " <h4>id</h4> <h4>书名</h4><h4>描述</h4>";
                        for (var i = 0; i < start_booknum; i++) {
                            var div = document.createElement("div");
                            div.innerHTML = myId[response.data.records[i].id];
                            book_list_change_container.appendChild(div);
                            var div = document.createElement("div");
                            div.innerHTML = response.data.records[i].name;
                            book_list_change_container.appendChild(div);
                            var div = document.createElement("div");
                            description_none(i,div,response);
                            book_list_change_container.appendChild(div);
                        }
                        if(pagNum==0){
                            
                        }
                        pageInformation(nowpag,pagNum);
                    }
                }
            } catch (error) {
                alert("请求错误！！");
            }
        }
    }
    change_jumpNum_post.addEventListener("click", function() {      //为跳转按钮绑定单机响应函数
        name=change_book_input.value;
        pagJump(pagNum, name); 
    }, false);

     /*  显示初始图书 */
     function beginList(isResetNow,isUrlAddName,name){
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
                        invoking(isResetNow,isUrlAddName,name,pagNum);
                        for(var i=0;i<start_booknum;i++){
                            var div=document.createElement("div");
                            div.innerHTML=myId[response.data.records[i].id];
                            book_list_change_container.appendChild(div);
                            var div=document.createElement("div");
                            div.innerHTML=response.data.records[i].name;
                            book_list_change_container.appendChild(div);
                            var div=document.createElement("div");
                            description_none(i,div,response);
                            book_list_change_container.appendChild(div);
                        }
                        pageInformation(nowpag,pagNum);
                    }
                }
            } catch (error) {
                alert("请求错误！！");
            }
        }
    }

    //调用刷新初始列表和刷新按钮绑定事件
    setTimeout(() => {
        beginList(false,false,1);
    }, 300);
    
    refresh2.addEventListener("click", function () {
        book_list_change_container.innerHTML = " <h4>id</h4> <h4>书名</h4><h4>描述</h4>";
        change_book_input.value="";
        beginList(true,false,1);
    }, false);


    function oninput_changeList(){
        const xhr_chaList=new XMLHttpRequest(); //输入时实时的根据关键字获取列表
        name=change_book_input.value;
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
                        pagNum=Math.ceil((response.data.total)/10);
                        book_list_change_container.innerHTML=" <h4>id</h4> <h4>书名</h4><h4>描述</h4>";
                        invoking(true,true,name,pagNum);
                        for(var i=0;i<start_booknum;i++){
                            if(response.data.records[i].name===name){
                                var div=document.createElement("div");
                                div.innerHTML=myId[response.data.records[i].id];
                                book_list_change_container.appendChild(div);
                                var div=document.createElement("div");
                                div.innerHTML=response.data.records[i].name;
                                book_list_change_container.appendChild(div);
                                var div=document.createElement("div");
                                description_none(i,div,response);
                                book_list_change_container.appendChild(div);
                            }
                        }
                        if(name==""){
                            book_list_change_container.innerHTML=" <h4>id</h4> <h4>书名</h4><h4>描述</h4>";
                            beginList(true,false,1);
                        }
                        if(pagNum>1){
                            change_page_jump.style.display="flex";
                        }else{
                            change_page_jump.style.display="none";
                        }
                        pageInformation(nowpag,pagNum);
                    }
                }
            } catch (error) {
                alert("请求错误！！");
            }
        }
    }
    function debounce(func, delay){             //防抖函数，限制输入书名时请求的多次发出
        var timer = null;
        return function(){
          var that = this;
          var args = arguments;
          clearTimeout(timer);
          timer = setTimeout(function(){
            func.call(that, args);
          }, delay);
        }
    }
    change_book_input.addEventListener('input', debounce(oninput_changeList, 500))        //绑定Oninput事件同时使用防抖
}());
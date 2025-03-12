
(function(){
    var change_book_information=document.getElementById("change_book_information");
    var cancel_change=document.getElementById("cancel_change");
    var change_book_id_input=document.getElementById("change_book_id_input");
    var change_book_name=document.getElementById("change_book_name");
    var change_book_description=document.getElementById("change_book_description");
    var change_book_yes=document.getElementById("change_book_yes");
    var change_book_no=document.getElementById("change_book_no");
    var change_button=document.getElementById("change_button");
    var change_stateInformation=document.getElementById("change_stateInformation");
    var body=document.body;
    
    function change_state(dis){
        change_stateInformation.innerHTML=dis;
        setTimeout(() => {
            change_stateInformation.innerHTML="";
        }, 2000);
    }
    //设置更改信息的弹出框
    const token = localStorage.getItem('token');        //获取token
    change_button.onclick=function(){
        change_book_information.style.display="block";
        body.style.overflow="hidden";
    }
    cancel_change.onclick=function(){
        change_book_information.style.display="none";
        body.style.overflow="auto";
    }
    change_book_no.onclick=function(){
        change_book_information.style.display="none";
        body.style.overflow="auto";
    }

    //根据对象属性值来找对象的属性名,用来根据id的化值找真实值
    function getPropertyNameByValue(object, value) {            
        for (const property in object) {
            if (object.hasOwnProperty(property) && object[property] === value) {
                return property;
            }
        }
        return null;
    }

    //发送更改信息的请求
    const xhr_change=new XMLHttpRequest();
    change_book_yes.onclick=function(){
        var id=getPropertyNameByValue(myId,parseInt(change_book_id_input.value));
        var newName=change_book_name.value;
        var newdescription=change_book_description.value;
        if(newName==""){
            change_state("书名不能为空~");
            return;
        }else if(id==""){
            change_state("请输入要更改书籍的id");
            return;
        }
        var change_JSON=JSON.stringify({
            "id":id-0,
            "name":newName,
            "description":newdescription,
            "type":"blog"
        });
        console.log(change_JSON);
        xhr_change.open("put","http://47.112.110.215:8989/assets/update",true);
        xhr_change.setRequestHeader('Content-Type', 'application/json');
        xhr_change.setRequestHeader('Authorization', `Bearer ${token}`);
        xhr_change.send(change_JSON);
        xhr_change.onreadystatechange=function(){
            try {
                if(xhr_change.readyState==4){
                    if(xhr_change.status>=200&&xhr_change.status<300){
                        change_state("更改成功~");
                        setTimeout(function(){
                            change_book_id_input.value="";
                            change_book_name.value="";
                            change_book_description.value="";
                            change_book_information.style.display="none";
                        },500);
                    }else if(xhr_change.status==400||xhr_change.status==404){
                        change_state("输入的id不存在");
                    }
                }
            } catch (error) {
                change_state("请求失败，请稍后再试")
            }
        }
    }
}());
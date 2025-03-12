
window.myId;                                    //全局变量，几个js文件都可以使用的，记录的是   真实id:假id    键值对
function escapeStr(str) {
    
    // 初始化一个空字符串用于存储替换后的结果
    var result = '';
    // 遍历字符串中的每个字符
    for (let i = 0; i < str.length; i++) {
        switch (str[i]) {
            case '&':
                result += '&amp;';
                break;
            case '<':
                result += '&lt;';
                break;
            case '>':
                result += '&gt;';
                break;
            case '"':
                result += '&quot;';
                break;
            case "'":
                result += '&#039;';
                break;
            default:
                // 如果不是特殊字符，直接添加到结果字符串中
                result += str[i];
        }
    }
    return result;
}

(function () {
    var add_book_input = document.getElementById("add_book_input");
    var add_book_description = document.getElementById("add_book_description");
    var information_add = document.getElementById("information_add");
    var button_add = document.getElementById("button_add");
    var confirm_add_bg = document.getElementById("confirm_add_bg");
    var confirm_add_name_box = document.getElementById("confirm_add_name_box");
    var confirm_add_description_box = document.getElementById("confirm_add_description_box");
    var confirm_add_yes = document.getElementById("confirm_add_yes");
    var confirm_add_no = document.getElementById("confirm_add_no");

    function information(o) {                   //添加书籍的信息情况
        information_add.innerHTML = o;
        setTimeout(function () {
            information_add.innerHTML = "";
        }, 2000);
    }

    const xhr_add = new XMLHttpRequest();
    const token = localStorage.getItem('token');

    button_add.onclick = function () {
        var name = escapeStr(add_book_input.value);
        var description = escapeStr(add_book_description.value);

        if (name === "") {
            information("书名不能为空~");
            return;
        }

        confirm_add_bg.style.display = "block"; // 显示确认框
        confirm_add_name_box.innerText = name;
        confirm_add_description_box.innerText = description;

        // 确认添加的处理函数
        function confirmAdd() {
            var add_JSON = JSON.stringify({
                "name": name,
                "description": description,
                "type": "note"
            });
            console.log(add_JSON);
            xhr_add.open("post", "http://47.112.110.215:8989/assets/create", true);
            xhr_add.setRequestHeader('Content-Type', 'application/json');
            xhr_add.setRequestHeader('Authorization', `Bearer ${token}`);
            xhr_add.send(add_JSON);
            xhr_add.onreadystatechange = function () {
                try {
                    if (xhr_add.readyState === 4) {
                        var response = JSON.parse(xhr_add.responseText);
                        if (xhr_add.status >= 200 && xhr_add.status < 300) {
                            information("书籍添加成功");
                        } else if (xhr_add.status === 400) {
                            information("书名不能为空");
                        }
                        bookNum++;
                        $.ajax({
                            url: "http://47.112.110.215:8989/assets/assetList?limit="+bookNum,
                            type: "get",
                            contentType: "application/json",
                            dataType:"json",
                            headers: {
                                'Authorization': `Bearer ${token}`
                            },
                            success:function(response2){
                                var id;
                                myId={};
                                for(var i=0;i<bookNum;i++){
                                    id=response2.data.records[i].id;
                                    myId[id]=i+1;
                                }
                            },
                            error:function(){
                                console.log("error");
                            }
                        });
                    }
                } catch (error) {
                    information("请求错误:" + error.message);
                }
            };
        }

        // 点击确定按钮的处理函数
        confirm_add_yes.onclick = function () {
            confirm_add_bg.style.display = "none";
            confirmAdd();
        };
        // 点击取消按钮的处理函数
        confirm_add_no.onclick = function () {
            confirm_add_bg.style.display = "none";
        };
    };

    //创建一个对象用来保存id,然后将id转化为1、2、3顺序的，来隐私化id
    //每次登录id值都不同，即即使删除了id为一的书，再次登录时id=2的将代替id=1的，使id值一直保持顺序性
    
    $.ajax({
        url:"http://47.112.110.215:8989/assets/assetList",
        type:"get",
        dataType:"json",
        headers: {
            'Authorization': `Bearer ${token}`
        },
        success:function(response){
            bookNum=parseInt(response.data.total);
            $.ajax({
                url: "http://47.112.110.215:8989/assets/assetList?limit="+bookNum,
                type: "get",
                contentType: "application/json",
                dataType:"json",
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                success:function(response2){
                    var id;
                    myId={};
                    for(var i=0;i<bookNum;i++){
                        id=response2.data.records[i].id;
                        myId[id]=i+1;
                    }
                },
                error:function(){
                    console.log("error");
                }
            });
        },
        error:function(){
            console.log("error");
        }
    });
}());
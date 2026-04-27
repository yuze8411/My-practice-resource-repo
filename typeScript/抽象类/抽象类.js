var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// 抽象类，无法被实例化，里面包含必须被子类实现的抽象方法和普通方法
var worker_salart = /** @class */ (function () {
    // 构造方法
    function worker_salart(name, age) {
        this.name = name;
        this.age = age;
    }
    // 普通方法
    worker_salart.prototype.say = function () {
        console.log("\u6211\u53EB".concat(this.name, ",\u4ECA\u5E74").concat(this.age, "\u5C81,\u6211\u662F\u4F1F\u5927\u5DE5\u4EBA\u9636\u7EA7\u7684\u4E00\u5458"));
    };
    return worker_salart;
}());
// 实现抽象类
var person_n1 = /** @class */ (function (_super) {
    __extends(person_n1, _super);
    // 构造方法
    function person_n1(name, // 当需要添加新的属性时需要把该类的所有属性都写上，但当不需要添加新的属性时，可以省略
    age, work_time) {
        var _this = _super.call(this, name, age) || this;
        _this.name = name;
        _this.age = age;
        _this.work_time = work_time;
        _this.work_time = work_time;
        return _this;
    }
    // 实例化
    person_n1.prototype.calc_salary = function (work_time) {
        return work_time * 100;
    };
    return person_n1;
}(worker_salart));
var person_n2 = /** @class */ (function (_super) {
    __extends(person_n2, _super);
    // 构造方法
    function person_n2(name, // 当需要添加新的属性时需要把该类的所有属性都写上，但当不需要添加新的属性时，可以省略
    age, work_time) {
        var _this = _super.call(this, name, age) || this;
        _this.name = name;
        _this.age = age;
        _this.work_time = work_time;
        _this.work_time = work_time;
        return _this;
    }
    // 实例化
    person_n2.prototype.calc_salary = function (work_time) {
        return work_time * 100 + 5000;
    };
    return person_n2;
}(worker_salart));
var p_n1 = new person_n1('张三', 18, 22); // 这里person_n1和person_n2都实现了抽象类worker_salart，但实现的计算工资的方法不一样
var p_n2 = new person_n2('李四', 30, 22); // 抽象方法calc_salary在不同的子类中有不同的实现方式，实现不同类具有相同的方法但行为不同
p_n1.say();
p_n2.say();
console.log("".concat(p_n1.name, "\u7684\u5DE5\u8D44\u662F").concat(p_n1.calc_salary(p_n1.work_time), "\u5143"));
console.log("".concat(p_n2.name, "\u7684\u5DE5\u8D44\u662F").concat(p_n2.calc_salary(p_n2.work_time), "\u5143"));

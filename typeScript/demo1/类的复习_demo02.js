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
// 原生类：
var Person_class = /** @class */ (function () {
    function Person_class(name, age) {
        this.name = name;
        this.age = age;
    }
    Person_class.prototype.say = function () {
        console.log("\u6211\u53EB".concat(this.name, ",\u4ECA\u5E74").concat(this.age, "\u5C81"));
    };
    return Person_class;
}());
var per_a = new Person_class('张三', 18);
per_a.say();
// 类的继承：
var worker_class = /** @class */ (function (_super) {
    __extends(worker_class, _super);
    function worker_class(name, age, salary) {
        var _this = _super.call(this, name, age) || this;
        _this.salary = salary;
        return _this;
    }
    worker_class.prototype.work = function () {
        console.log("\u6211\u53EB".concat(this.name, ",\u4ECA\u5E74").concat(this.age, "\u5C81,\u6211\u7684\u5DE5\u8D44\u662F").concat(this.salary, "\u5143"));
    };
    worker_class.prototype.say = function () {
        console.log("\u6211\u662F\u4E00\u4E2A\u5DE5\u4EBA\uFF0C\u6211\u53EB".concat(this.name, ",\u4ECA\u5E74").concat(this.age, "\u5C81")); // 方法的重写
    };
    return worker_class;
}(Person_class));
var per_b = new worker_class('张三', 18, 5000);
per_b.say(); // 调用父类的方法
per_b.work();
// 修饰符
// public：公有，默认的，类内、子类、类外都可以访问

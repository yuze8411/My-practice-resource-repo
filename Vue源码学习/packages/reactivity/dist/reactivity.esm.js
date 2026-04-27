// packages/reactivity/src/effect.ts
function effect() {
}

// packages/shared/src/index.ts
function isObject(value) {
  return typeof value === "object" && value !== null;
}

// packages/reactivity/src/baseHanlder.ts
var mutableHandlers = {
  get(target, proto, recevier) {
    if (proto == "__v_isReactive" /* IS_REACTIVE */) {
      return true;
    }
    console.log("get", proto);
    return Reflect.get(target, proto, recevier);
  },
  set(target, proto, value, recevier) {
    return Reflect.set(target, proto, value, recevier);
  }
};

// packages/reactivity/src/reactive.ts
var reactiveMap = /* @__PURE__ */ new Map();
function createReactiveObject(target) {
  if (!isObject(target)) {
    console.warn("reactive\u7684\u53C2\u6570\u4E0D\u662F\u4E00\u4E2A\u5BF9\u8C61\uFF01");
  }
  if (target["__v_isReactive" /* IS_REACTIVE */]) {
    return target;
  }
  let exitsProxy = reactiveMap.get(target);
  if (exitsProxy) {
    console.warn("\u6539\u5BF9\u8C61\u7684reactive\u5BF9\u8C61\u5DF2\u521B\u5EFA\uFF0C\u5F53\u524D\u6CA1\u6709\u521B\u5EFA\u65B0\u7684reactive\uFF0C\u800C\u662F\u4F7F\u7528\u7F13\u5B58\u7684\u3002");
    return exitsProxy;
  }
  let proxy = new Proxy(target, mutableHandlers);
  reactiveMap.set(target, proxy);
  return proxy;
}
function reactive(target) {
  return createReactiveObject(target);
}
export {
  effect,
  reactive
};
//# sourceMappingURL=reactivity.esm.js.map

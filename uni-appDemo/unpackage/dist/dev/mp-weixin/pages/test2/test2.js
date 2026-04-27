"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "Test2",
  setup() {
    let n = common_vendor.ref(0);
    return {
      n
    };
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($setup.n),
    b: common_vendor.o(($event) => $setup.n++)
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/test2/test2.js.map

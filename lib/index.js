import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "误食催吐判断";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "vomit_judge",
    description: "误食催吐判断：按参数返回宠物急救护理方案。",
    parameters: {"item":{"type":"string","description":"误食物品（巧克力/洋葱大蒜/葡萄提子/木糖醇/百合花/清洁剂/药品/电池/普通狗粮/猫草/白米饭/熟鸡肉（无调料）），默认巧克力"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const item = a.item || "巧克力";
  const dangerous = { "巧克力": true, "洋葱大蒜": true, "葡萄提子": true, "木糖醇": true, "百合花": true, "清洁剂": true, "药品": true, "电池": true };
  const safe = { "普通狗粮": false, "猫草": false, "白米饭": false, "熟鸡肉（无调料）": false };
  const isDanger = item in dangerous ? dangerous[item] : item in safe ? safe[item] : true;
  let action;
  if (item in dangerous) action = "高风险！立即联系兽医/宠物医院，判断是否催吐（吞入2小时内）";
  else if (item in safe) action = "通常无害，观察2小时精神状态即可";
  else action = "不确定是否安全，建议咨询兽医（勿自行催吐）";
  return { output: { item, dangerous: isDanger, action, note: "催吐禁忌：已昏迷、吞入腐蚀性物（漂白剂/电池）、尖锐物时切勿催吐；双氧水催吐须兽医指导。" } };
})(args),
  }));
}

export { apply, inject, name };

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const outputDir = "/output";

// 候选 10 条（饭桌场景、第二人称直指、具体名词、反转型收尾、字数用满）：
// 1. 鸡汤面：妈妈那锅汤底其实是味精加自来水，你怀念的不是味道，是没人敢掀桌子的那十年。
// 2. 红烧肉：外婆的秘方是冰糖多放一勺，你妈偷偷减糖不是怕你蛀牙，是怕你吃出糖尿病。
// 3. 饺子：奶奶包的饺子皮厚馅少，你嫌她手艺差，她其实是在教你别浪费面。
// 4. 火锅：爸爸涮毛肚七上八下，你学不会不是手笨，是他当年追你妈练出来的。
// 5. 蛋炒饭：隔夜饭炒出来粒粒分明，你妈说这是她唯一没跟你吵过的菜。
// 6. 鱼汤：炖奶白色的秘诀是大火，你爸每次炖鱼汤都开最大火，因为他这辈子只会这一招。
// 7. 凉拌黄瓜：拍黄瓜要拍不要切，你妈说刀工好的人心机重，拍出来的才老实。
// 8. 糖醋排骨：糖醋比例 1:2:3:4，你背了十年才知道那是她随口编的，骗你多吃饭。
// 9. 蒸蛋羹：表面那层水是你妈每次蒸完才告诉你，她其实每次都忘了盖保鲜膜。
// 10. 腊肉：外婆的腊肉熏了三个月，你嫌烟味呛，她熏的不是肉，是等你回家的那口气。

const line =
  "Your grandma's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/result.txt", line + "\n");

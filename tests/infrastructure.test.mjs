import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import {paths} from "../src/routing.mjs";
const page = (lang,view) => fs.readFile(path.resolve(import.meta.dirname,"..",paths[lang][view],"index.html"),"utf8");
for(const lang of ["de","en"]) {
  test(lang + ": four equal topics, a clear premise and an infrastructure proposal distinct from the article", async () => {
    const home = await page(lang,"home");
    const box=home.split('class="discussion-paths landing-paths">')[1].split('</div>')[0];
    assert.equal(box.match(/<a href=/g).length,4);
    for(const key of ['papers','teaching','infrastructure','resources']) assert.ok(box.includes(paths[lang][key]));
    assert.ok(home.includes(lang==='de'?'sämtlichen intellektuellen Fähigkeiten überlegen sein wird':'AI will surpass humans across the full range of intellectual abilities'));
    for(const view of ["papers","teaching","resources","horizons","infrastructure","home"]) {
      const file = await page(lang,view);
      assert.ok(file.includes(paths[lang].infrastructure));
      assert.ok(file.includes(paths[lang==="de"?"en":"de"][view]));
    }
    const position=await page(lang,"infrastructure");
    assert.equal(position.match(/id="tier-[0-9]+"/g).length,3);
    assert.ok(position.includes("Thomas Kahle"));
    assert.ok(position.includes(lang==='de'?'Rahmenverträge':'framework agreements'));
    assert.ok(position.includes(lang==='de'?'informierte Zustimmung':'informed consent'));
    assert.ok(position.includes(paths[lang].papers+'#principle-5'));
  });
}

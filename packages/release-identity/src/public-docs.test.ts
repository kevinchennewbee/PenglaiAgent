import assert from "node:assert/strict";
import test from "node:test";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PRODUCT_VERSION, PINNED_DSH } from "./pins.js";

/** The earlier product/architecture/security contracts are retained as 0.6.5 history. */
const HISTORICAL_065_DSH = "0.1.6-alpha.2";
import {
  assertCommittedTemplateIdentity,
  assertObservedReleaseFacts,
  assertReleaseIdentity,
} from "./identity.js";
import { newestRecordedRelease } from "./release-facts.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "../../..");

test("historical 0.5.8 release notes preserve their original release facts", () => {
  const notes = readFileSync(join(root, "docs/RELEASE_NOTES_0.5.8.md"), "utf8");
  assert.match(notes, /Settings → Penglai →\s*Updates/i);
  assert.match(notes, /0\.5\.1/);
  assert.match(notes, /community-verified/);
  assert.match(notes, /not notarized/);
  assert.match(notes, /silent auto-update/i);
  assert.match(notes, /Plugin Center/);
  assert.match(notes, /Penglai_0\.5\.8_macos_x64\.dmg/);
  assert.match(notes, /Penglai_0\.5\.8_windows_x64_setup\.exe/);
  assert.match(notes, /dsh-v0\.1\.2-alpha\.1/i);
  assert.match(notes, /no upstream internal-test notice/i);
  assert.match(notes, /WhatsApp is not a 0\.5\.8 product surface/i);
  assert.match(notes, /LIVE_NOT_RUN/);
  assert.doesNotMatch(notes, /already notarized|App Store|zero-config Feishu|全自动升级/);

});

test("historical 0.5.8 manifest preserves its exact three-target release", () => {
  const md = readFileSync(join(root, "docs/PUBLICATION_MANIFEST_0.5.8.md"), "utf8");
  const committed = assertReleaseIdentity(JSON.parse(readFileSync(join(root, "release-info.json"), "utf8")));
  assertCommittedTemplateIdentity(committed);
  assert.match(md, /Penglai_0\.5\.8_macos_aarch64\.dmg/);
  assert.match(md, /Penglai_0\.5\.8_macos_x64\.dmg/);
  assert.match(md, /Penglai_0\.5\.8_windows_x64_setup\.exe/);
  assert.match(md, /public-export-manifest\.json/);
  assert.match(md, /kevinchennewbee\/PenglaiAgent/);
  assert.match(md, /PUBLIC_READBACK_PASS/);
  assert.match(md, /phase=UNFROZEN/);
  assert.match(md, /sourceSha=NONE/);
  assert.match(md, /community-verified/);
  assert.doesNotMatch(md, /pending public readback/i);
  assert.match(md, /upstream internal notice false/i);
  assert.match(md, /251 reproducible local tarballs/i);
  const observedCells = [
    ...md.matchAll(/\| [^|\n]*`Penglai_0\.5\.8_[^`]+`[^|\n]*\| ([0-9,]+) \| `([0-9a-f]{64})` \|/g),
  ];
  assert.equal(observedCells.length, 3);
  for (const cell of observedCells) {
    assertObservedReleaseFacts({
      readbackStatus: "PASS",
      bytes: cell[1]?.replace(/,/g, "").trim(),
      sha: cell[2]?.replace(/`/g, "").trim(),
    });
  }

});

test("fuse policy disables RunAsNode and inspect and forbids dryRun green", () => {
  const policy = JSON.parse(readFileSync(join(root, "packaging/electron-fuses.json"), "utf8"));
  assert.equal(policy.runAsNode, false);
  assert.equal(policy.enableNodeCliInspectArguments, false);
  assert.equal(policy.enableNodeOptionsEnvironmentVariable, false);
  assert.equal(policy.dryRun, false);
  const verify = readFileSync(join(root, "scripts/verify-fuses.mjs"), "utf8");
  assert.match(verify, /inspectBinary/);
  assert.match(verify, /packaged-electron-framework-bytes/);
});

test("website keeps the full bilingual visual site during publication preparation", () => {
  const zh = readFileSync(join(root, "website/zh/index.html"), "utf8");
  const en = readFileSync(join(root, "website/index.html"), "utf8");
  const enCompat = readFileSync(join(root, "website/en/index.html"), "utf8");
  const css = readFileSync(join(root, "website/styles/main.css"), "utf8");
  const requiredAssets = [
    "website/favicon.svg",
    "website/shots/banner-v1.png",
    "website/shots/0.5.5/plugin-center.png",
    "website/shots/0.5.5/office.png",
    "website/shots/0.5.5/memory.png",
    "website/shots/0.5.5/mobile-messaging.png",
    "website/shots/0.5.5/welcome.png",
  ];

  for (const rel of requiredAssets) {
    const path = join(root, rel);
    assert.equal(existsSync(path), true, `${rel} missing`);
    assert.ok(statSync(path).size > 100, `${rel} is unexpectedly small`);
  }
  assert.match(en, /<html lang="en">/);
  assert.match(zh, /<html lang="zh-CN">/);
  assert.match(enCompat, /<html lang="en">/);
  // The site names the release a visitor can actually download: this version
  // once its own publication manifest exists, the newest recorded release
  // before that.
  //
  // This used to name `PRODUCT_VERSION` unconditionally, which was true only
  // while the version being built was also the published one. The moment the
  // version moved ahead of the last publication it became a demand to advertise
  // installers that do not exist, and the download claim moved with it.
  const advertisedVersion = existsSync(join(root, `docs/PUBLICATION_MANIFEST_${PRODUCT_VERSION}.md`))
    ? PRODUCT_VERSION
    : newestRecordedRelease();
  const currentInstallers = [
    `Penglai_${advertisedVersion}_macos_aarch64.dmg`,
    `Penglai_${advertisedVersion}_windows_x64_setup.exe`,
    `Penglai_${advertisedVersion}_uos_loong64.deb`,
  ];
  for (const html of [zh, en, enCompat]) {
    assert.match(html, /shots\/0\.5\.5\/welcome\.png/);
    assert.match(html, /shots\/0\.5\.5\/plugin-center\.png/);
    assert.match(html, /shots\/0\.5\.5\/memory\.png/);
    for (const installer of currentInstallers) {
      assert.ok(
        html.includes(
          `releases/download/v${advertisedVersion}/${installer}`,
        ),
        `${installer} is missing from a current website page`,
      );
    }
    assert.doesNotMatch(html, /82\.156\.107\.151|releases\/v0\.6\.1/);
  }
  assert.match(css, /\.download-grid/);
  assert.match(css, /\.site-nav/);
  assert.ok(css.length > 5000, "website stylesheet is unexpectedly reduced");
});

test("candidate delta names the selected release while public product documents retain published facts", () => {
  const product = readFileSync(join(root, "docs/PRODUCT.md"), "utf8");
  const architecture = readFileSync(join(root, "docs/ARCHITECTURE.md"), "utf8");
  const security = readFileSync(join(root, "docs/SECURITY.md"), "utf8");
  const im = readFileSync(join(root, "docs/IM_PLUGIN.md"), "utf8");
  const candidate = readFileSync(join(root, `docs/${PRODUCT_VERSION}/ACCEPTANCE_DELTA.md`), "utf8");
  assert.ok(candidate.includes(PRODUCT_VERSION));
  assert.ok(candidate.includes(PINNED_DSH));
  for (const text of [product, architecture, security, im]) {
    assert.ok(text.includes("0.6.5"));
    assert.ok(text.includes(HISTORICAL_065_DSH));
    assert.doesNotMatch(text, /disabled WhatsApp compatibility card|说明卡没有连接/);
  }
  assert.match(security, /提供八个平台的真实连接 adapter/);
  assert.match(im, /八个平台都有真实连接入口/);
  assert.match(im, /未经修改的官方 npm 字节/);
  const constitution = readFileSync(join(root, "PRODUCT_CONSTITUTION.md"), "utf8");
  // The constitution must NOT pin the current version.
  //
  // It used to be required to, and that is what turned it into a release
  // ledger: a version string has to change every release, while
  // `website-publication.ts` only permits post-tag edits to a small path
  // whitelist that does not include the constitution. So the moment a tag was
  // cut, the constitution began contradicting the product and could not be
  // corrected. By 0.6.5 it carried 51 lines of per-release authorisations
  // alongside rules that never change, and eight documents shipped claiming a
  // published version was unpublished.
  //
  // A constitution is the part of the contract that is true regardless of
  // version. Anything that moves per release belongs in docs/decisions.md and
  // release-contract.json. Asserting the absence is what keeps it that way.
  assert.doesNotMatch(
    constitution,
    /当前开发契约为|current development contract is/i,
    "the constitution must state invariants, not the current release; put the version in docs/decisions.md",
  );
  assert.doesNotMatch(
    constitution,
    new RegExp(PRODUCT_VERSION.replaceAll(".", "\\.")),
    `the constitution must not pin the current version ${PRODUCT_VERSION}`,
  );
  // It must still be the governing document, and must still name the core.
  assert.match(constitution, /DeepSeek Harness/);
  assert.match(constitution, /反偏航自检/);
});

const publicationManifestPath = join(root, `docs/PUBLICATION_MANIFEST_${PRODUCT_VERSION}.md`);
// Publication is a later phase. The deployment verifier requires these files
// after immutable readback; old documentation must never create a current PASS.
test("published README, website and security match the current observed manifest", {
  skip: !existsSync(publicationManifestPath) && "current immutable publication has not occurred",
}, () => {
  const manifest = readFileSync(publicationManifestPath, "utf8");
  const notes = readFileSync(join(root, `docs/RELEASE_NOTES_${PRODUCT_VERSION}.md`), "utf8");
  const readme = readFileSync(join(root, "README.md"), "utf8");
  const pages = ["website/index.html", "website/zh/index.html", "website/en/index.html"].map((path) => readFileSync(join(root, path), "utf8"));
  const contract = JSON.parse(readFileSync(join(root, "release-contract.json"), "utf8"));
  assert.ok(manifest.includes("PUBLIC_READBACK_PASS"));
  assert.ok(notes.includes(PINNED_DSH));
  assert.ok(notes.includes("not notarized"));
  for (const target of contract.targets) {
    const row = manifest.split(/\r?\n/).find((line) => line.startsWith("|") && line.includes(target.installer));
    assert.ok(row, `current manifest is missing ${target.installer}`);
    const cells = row.split("|").map((cell) => cell.trim());
    const sha = cells.find((cell) => /^`[a-f0-9]{64}`$/.test(cell))?.slice(1, -1);
    const bytes = cells.find((cell) => /^[1-9][0-9,]*$/.test(cell));
    assert.ok(sha && bytes, `current manifest lacks exact bytes for ${target.installer}`);
    for (const content of [readme, ...pages]) {
      assert.ok(content.includes(PRODUCT_VERSION) && content.includes(PINNED_DSH));
      assert.ok(content.includes(`https://github.com/kevinchennewbee/PenglaiAgent/releases/download/v${PRODUCT_VERSION}/${target.installer}`));
      assert.ok(content.includes(sha));
    }
    assert.ok(readme.includes(bytes));
    for (const page of pages) assert.ok(page.includes(`${(Number(bytes.replaceAll(",", "")) / 1048576).toFixed(1)} MiB`));
  }
  const security = readFileSync(join(root, "SECURITY.md"), "utf8");
  assert.ok(security.includes(`${PRODUCT_VERSION} | Current immutable public release`));
  assert.ok(security.includes(PINNED_DSH));
  assert.match(security, /Eight platforms have connection entries/);
  // Maintenance ended on 2026-12-23 (D-083). Every public entry point must say
  // so, and none may still invite reports that nobody reads.
  assert.match(security, /no longer maintained/);
  assert.doesNotMatch(security, /security\/advisories\/new/);
  for (const content of [readme, ...pages]) assert.match(content, /no longer maintained|停止维护/);
  assert.doesNotMatch([readme, ...pages, security].join("\n"), /two-hour installed soak remain|两小时安装版稳定运行仍/);
});

test("decision identifiers are unique and the final distribution decision supersedes D-060", () => {
  const decisions = readFileSync(join(root, "docs/decisions.md"), "utf8");
  const ids = [...decisions.matchAll(/^### (D-\d+)\b/gm)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, "docs/decisions.md contains a duplicate decision ID");
  assert.match(decisions, /D-060[\s\S]*?SUPERSEDED by D-061/);
  assert.match(decisions, /D-061[\s\S]*?八个平台连接入口/);
});

test("backticked repository documentation references resolve to tracked files", () => {
  function markdownFiles(dir: string): string[] {
    return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) return markdownFiles(path);
      return entry.isFile() && entry.name.endsWith(".md") ? [path] : [];
    });
  }

  const files = [...markdownFiles(join(root, "docs")), join(root, "README.md"), join(root, "SECURITY.md")];
  for (const file of files) {
    const markdown = readFileSync(file, "utf8");
    for (const match of markdown.matchAll(/`(docs\/[A-Za-z0-9_./-]+\.md)`/g)) {
      assert.equal(existsSync(join(root, match[1]!)), true, `${match[1]} referenced by ${file} does not exist`);
    }
  }
});

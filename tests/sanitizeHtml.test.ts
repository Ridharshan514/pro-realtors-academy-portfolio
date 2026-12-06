import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { stripDangerousHtmlFallback } from "../src/utils/sanitizeHtml.ts";

describe("sanitizeHtml", () => {
  it("preserves safe editorial markup and HTTPS links", () => {
    const input =
      '<h2>Course Overview</h2><p>Learn <strong>real estate</strong> at <a href="https://www.prorealtorsacademy.com/" target="_blank" rel="noopener noreferrer">Pro Realtors Academy</a>.</p>';
    const output = stripDangerousHtmlFallback(input);

    assert.equal(output, input);
  });

  it("strips script, iframe, and object tags", () => {
    const input =
      '<p>Hello</p><script>alert("xss")</script><iframe src="https://evil.example"></iframe><object data="x"></object>';
    const output = stripDangerousHtmlFallback(input);

    assert.equal(output, "<p>Hello</p>");
  });

  it("removes inline event handlers and javascript: URIs", () => {
    const input =
      '<a href="javascript:alert(1)" onclick="steal()">Click</a><img src="x" onerror="alert(2)" />';
    const output = stripDangerousHtmlFallback(input);

    assert.ok(!output.includes("javascript:"));
    assert.ok(!output.includes("onclick"));
    assert.ok(!output.includes("onerror"));
  });
});

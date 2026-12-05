import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  calculateCountdown,
  extractDigits,
  formatSriLankaWhatsApp,
  validateWebinarForm,
} from "../src/utils/webinarValidation.ts";

describe("webinarValidation", () => {
  it("reports required errors when fields are empty", () => {
    const errors = validateWebinarForm({
      firstName: "   ",
      lastName: "",
      email: "",
      whatsapp: "",
    });

    assert.equal(errors.firstName, "First name is required");
    assert.equal(errors.lastName, "Last name is required");
    assert.equal(errors.email, "Email is required");
    assert.equal(errors.whatsapp, "WhatsApp number is required");
  });

  it("rejects malformed emails and short WhatsApp numbers", () => {
    const errors = validateWebinarForm({
      firstName: "Amal",
      lastName: "Perera",
      email: "invalid-email",
      whatsapp: "071-234",
    });

    assert.equal(errors.firstName, undefined);
    assert.equal(errors.lastName, undefined);
    assert.equal(errors.email, "Enter a valid email address");
    assert.equal(errors.whatsapp, "Enter at least 9 digits");
  });

  it("passes with valid Sri Lankan registration input", () => {
    const errors = validateWebinarForm({
      firstName: "Amal",
      lastName: "Perera",
      email: "amal@example.com",
      whatsapp: "71 234 5678",
    });

    assert.deepEqual(errors, {});
    assert.equal(extractDigits("71 234-5678"), "712345678");
    assert.equal(formatSriLankaWhatsApp("71 234 5678"), "+94712345678");
  });

  it("calculates countdown parts accurately and floors past dates at zero", () => {
    const target = Date.UTC(2026, 7, 14, 13, 30, 0);
    const oneDayTwoHoursEarlier = target - (26 * 60 * 60 + 5 * 60 + 12) * 1000;

    assert.deepEqual(calculateCountdown(target, oneDayTwoHoursEarlier), {
      days: 1,
      hours: 2,
      minutes: 5,
      seconds: 12,
    });

    assert.deepEqual(calculateCountdown(target, target + 60_000), {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    });
  });
});

import { describe, expect, it } from "vitest";
import { pickPreviewUserForTemplate } from "./preview-user-for-template";

const emircan = { id: "1", displayName: "Emircan Saç" };
const esra = { id: "2", displayName: "Esra Özgür" };
const users = [emircan, esra];

describe("pickPreviewUserForTemplate", () => {
  it("binds a person-named template instead of the first directory row", () => {
    expect(pickPreviewUserForTemplate("Esra Özgür - Standart", users)?.id).toBe("2");
    expect(pickPreviewUserForTemplate("Emircan Saç - Standart İmza", users)?.id).toBe("1");
  });

  it("falls back to the first user when the template name is generic", () => {
    expect(pickPreviewUserForTemplate("New Template", users)?.id).toBe("1");
  });

  it("prefers the longer display name so Ali does not steal Aliye", () => {
    const ali = { id: "a", displayName: "Ali" };
    const aliye = { id: "b", displayName: "Aliye Yılmaz" };
    expect(pickPreviewUserForTemplate("Aliye Yılmaz - Standart", [ali, aliye])?.id).toBe("b");
  });
});

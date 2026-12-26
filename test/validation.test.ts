import { img } from "../src/util/validation";

describe("img", () => {
  it("should accept letterboxd image URLs", () => {
    expect(
      img.isValidSync({
        image: "https://a.ltrbxd.com/resized/sm/upload/test.jpg",
      }),
    ).toBe(true);
  });

  it("should accept letterboxd backdrop URLs with a version query", () => {
    expect(
      img.isValidSync({
        image:
          "https://a.ltrbxd.com/resized/sm/upload/mn/uu/op/02/oppenheimer-2023-1920-1920-1080-1080-crop-000000.jpg?v=aa1b3a6d85",
      }),
    ).toBe(true);
  });

  it("should reject images from other hosts", () => {
    expect(img.isValidSync({ image: "https://example.com/test.jpg" })).toBe(
      false,
    );
  });

  it("should reject URLs without an image extension", () => {
    expect(
      img.isValidSync({ image: "https://a.ltrbxd.com/resized/sm/upload/test" }),
    ).toBe(false);
  });

  it("should reject missing or empty images", () => {
    expect(img.isValidSync({})).toBe(false);
    expect(img.isValidSync({ image: "" })).toBe(false);
  });
});

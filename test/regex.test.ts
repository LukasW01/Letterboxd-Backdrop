import { CSS_URL_REGEX, IMG_REGEX } from "../src/util/regex";

describe("IMG_REGEX", () => {
  it.each(["jpeg", "jpg", "gif", "png", "webp"])(
    "should accept letterboxd .%s images",
    (extension) => {
      expect(
        IMG_REGEX.test(
          `https://a.ltrbxd.com/resized/sm/upload/test.${extension}`,
        ),
      ).toBe(true);
    },
  );

  it("should accept http URLs", () => {
    expect(
      IMG_REGEX.test("http://a.ltrbxd.com/resized/sm/upload/test.jpg"),
    ).toBe(true);
  });

  it("should accept URLs with a query string", () => {
    expect(
      IMG_REGEX.test(
        "https://a.ltrbxd.com/resized/sm/upload/test.jpg?v=aa1b3a6d85",
      ),
    ).toBe(true);
  });

  it("should reject images from other hosts", () => {
    expect(IMG_REGEX.test("https://example.com/test.jpg")).toBe(false);
  });

  it("should reject URLs without an image extension", () => {
    expect(IMG_REGEX.test("https://a.ltrbxd.com/resized/sm/upload/test")).toBe(
      false,
    );
    expect(
      IMG_REGEX.test("https://a.ltrbxd.com/resized/sm/upload/test.svg"),
    ).toBe(false);
  });

  it("should reject URLs with a fragment", () => {
    expect(
      IMG_REGEX.test("https://a.ltrbxd.com/resized/sm/upload/test.jpg#top"),
    ).toBe(false);
  });

  it("should reject non-http protocols", () => {
    expect(
      IMG_REGEX.test("ftp://a.ltrbxd.com/resized/sm/upload/test.jpg"),
    ).toBe(false);
  });
});

describe("CSS_URL_REGEX", () => {
  it.each([
    ["double quoted", 'url("https://a.ltrbxd.com/test.jpg")'],
    ["single quoted", "url('https://a.ltrbxd.com/test.jpg')"],
    ["unquoted", "url(https://a.ltrbxd.com/test.jpg)"],
  ])("should extract %s URLs", (_, value) => {
    expect(value.match(CSS_URL_REGEX)?.[1]).toBe(
      "https://a.ltrbxd.com/test.jpg",
    );
  });

  it("should extract the first URL from multiple backgrounds", () => {
    const value =
      'url("https://a.ltrbxd.com/first.jpg"), url("https://a.ltrbxd.com/second.jpg")';
    expect(value.match(CSS_URL_REGEX)?.[1]).toBe(
      "https://a.ltrbxd.com/first.jpg",
    );
  });

  it("should not match values without a URL", () => {
    expect("none".match(CSS_URL_REGEX)).toBeNull();
    expect("".match(CSS_URL_REGEX)).toBeNull();
  });
});

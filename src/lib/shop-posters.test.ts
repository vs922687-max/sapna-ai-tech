import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { posterDimensions, validateShopPoster, type ShopPosterDetails } from "./shop-posters";

const details: ShopPosterDetails = {
  shopName: "Punjab Dhaba", whatsapp: "", offer: "Flat 50% OFF", startDate: "", endDate: "",
  eventDate: "", eventTime: "", address: "", invitation: "Aap sab saadar aamantrit hain",
  menuTitle: "Menu", items: [{ name: "Lassi", price: "50" }], occasion: "Birthday", personName: "Varinder",
  message: "Happy Birthday", productName: "New Juice", productPrice: "80", productDescription: "Fresh",
};
describe("Shop poster rules", () => {
  it("exports square Instagram posts at 1080×1080", () => assert.deepEqual(posterDimensions("square"), { width: 1080, height: 1080 }));
  it("exports WhatsApp stories at 1080×1920", () => assert.deepEqual(posterDimensions("story"), { width: 1080, height: 1920 }));
  it("requires the shop or sender name", () => assert.notEqual(validateShopPoster("opening", { ...details, shopName: " " }), null));
  it("requires an offer badge", () => assert.notEqual(validateShopPoster("sale", { ...details, offer: "" }), null));
  it("rejects backwards sale dates", () => assert.notEqual(validateShopPoster("sale", { ...details, startDate: "2026-12-12", endDate: "2026-12-10" }), null));
  it("requires both menu item names and prices", () => {
    assert.equal(validateShopPoster("menu", details), null);
    assert.notEqual(validateShopPoster("menu", { ...details, items: [{ name: "Lassi", price: "" }] }), null);
    assert.notEqual(validateShopPoster("menu", { ...details, items: [{ name: "", price: "50" }] }), null);
  });
  it("requires a birthday or anniversary recipient", () => assert.notEqual(validateShopPoster("wishes", { ...details, personName: "" }), null));
  it("requires product name and price", () => {
    assert.equal(validateShopPoster("arrival", details), null);
    assert.notEqual(validateShopPoster("arrival", { ...details, productName: "" }), null);
    assert.notEqual(validateShopPoster("arrival", { ...details, productPrice: "" }), null);
  });
});
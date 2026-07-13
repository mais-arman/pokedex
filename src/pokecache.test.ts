import { Cache } from "./pokecache.js";
import { test, expect } from "vitest";


test("cache stores and removes old data", async () => {
  const cache = new Cache(100);

  cache.add("test", "hello");


  const value = cache.get("test");

  expect(value).toBe("hello");


  await new Promise((resolve) =>
    setTimeout(resolve, 250)
  );


  const removed = cache.get("test");

  expect(removed).toBe(undefined);


  cache.stopReapLoop();
});

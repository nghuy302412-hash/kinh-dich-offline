import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

class Element {
  constructor(id = "") {
    this.id = id;
    this.children = [];
    this.dataset = {};
    this.classList = { add() {}, toggle() {} };
    this.firstElementChild = new ElementChild();
    this.value = "";
    this.hidden = false;
    this.textContent = "";
    this.innerHTML = "";
  }

  appendChild(child) {
    this.children.push(child);
    return child;
  }

  append(...children) {
    children.forEach(child => this.appendChild(child));
  }

  addEventListener() {}

  set innerHTML(value) {
    this._innerHTML = value;
    this.children = [];
  }

  get innerHTML() {
    return this._innerHTML;
  }
}

class ElementChild {
  textContent = "";
}

async function loadApp(historyItems) {
  const elements = new Map();
  const getElementById = id => {
    if (!elements.has(id)) elements.set(id, new Element(id));
    return elements.get(id);
  };
  const views = ["castView", "resultView", "libraryView", "historyView"].map(id => {
    const element = getElementById(id);
    element.classList = { toggle() {} };
    return element;
  });
  const navButtons = ["castView", "libraryView", "historyView"].map(view => {
    const button = new Element();
    button.dataset.view = view;
    return button;
  });
  const document = {
    getElementById,
    createElement: () => new Element(),
    querySelectorAll: selector => selector === ".view" ? views : navButtons
  };
  const storage = new Map([["iching-history", JSON.stringify(historyItems)]]);
  const context = vm.createContext({
    document,
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value)
    },
    navigator: {},
    console,
    setTimeout: callback => callback(),
    scrollTo() {},
    crypto: {
      getRandomValues(values) {
        values.set([0, 0, 0]);
        return values;
      }
    }
  });
  const source = await readFile(new URL("../app.js", import.meta.url), "utf8");
  vm.runInContext(source, context);
  return { getElementById, views };
}

test("history displays saved questions as text and restores changing lines", async () => {
  const question = '<img src=x onerror="alert(1)">';
  const { getElementById } = await loadApp([{
    number: 1,
    question,
    time: 1,
    lines: [6, 7, 8, 9, 7, 8]
  }]);

  getElementById("historyButton").onclick();
  const historyItem = getElementById("historyList").children[0];
  assert.equal(historyItem.children[1].textContent.startsWith(question), true);
  assert.equal(historyItem.innerHTML, "");

  historyItem.onclick();
  assert.equal(getElementById("resultQuestion").textContent, question);
  assert.equal(getElementById("changingCard").hidden, false);
  assert.equal(getElementById("changingLines").children.length, 2);
  assert.equal(getElementById("changedCard").hidden, false);
});

test("history ignores invalid saved casting data", async () => {
  const { getElementById } = await loadApp([{
    number: 100,
    question: "invalid",
    time: 1,
    lines: [1, 2]
  }]);

  getElementById("historyButton").onclick();
  assert.match(getElementById("historyList").innerHTML, /Chưa có quẻ nào được lưu/);
});

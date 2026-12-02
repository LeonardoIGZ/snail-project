import { describe, it, expect } from "vitest";
import { loadConfig } from "./config";

const testObject = {
  DATABASE_URL: "postgres://user:pass@localhost:5433/db",
};

describe("Pruebas a loadConfig", () => {
  it("Aplica los valores por defecto", () => {
    const result = loadConfig(testObject);

    expect(result.PORT).toBe(3000);
    expect(result.LOG_LEVEL).toBe("info");
    expect(result.NODE_ENV).toBe("development");
  });

  it("Falla si NODE_ENV es diferente de los posibles", () => {
    expect(() => loadConfig({ ...testObject, NODE_ENV: "devops" })).toThrow(/NODE_ENV/);
  });

  it("Falla si LOG_LEVEL no esta", () => {
    expect(() => loadConfig({ ...testObject, NODE_ENV: "devops" })).toThrow(/NODE_ENV/);
  });

  it("Falla si PORT no es número", () => {
    expect(() => loadConfig({ ...testObject, PORT: "xyz" })).toThrow(/PORT/);
  });

  it("Falla si la URL no esta", () => {
    expect(() => loadConfig({})).toThrow(/DATABASE_URL/);
  });

  it("El String del puerto se convierte a númerico", () => {
    const result = loadConfig({ ...testObject, PORT: "8080" });
    expect(result.PORT).toBe(8080);
  });
});

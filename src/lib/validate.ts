import { BrandData } from "./schema";
import { Step } from "./steps";

function getIn(obj: any, path: string): any {
  return path.split(".").reduce((acc, k) => (acc == null ? acc : acc[k]), obj);
}

/** ¿El paso tiene suficiente para avanzar? Los act-intro siempre pasan. */
export function stepValid(step: Step, data: BrandData): boolean {
  switch (step.kind) {
    case "act-intro":
    case "equation":
      return true;
    case "text":
      return Boolean((getIn(data, step.path) ?? "").trim());
    case "cards": {
      const arr: string[] = getIn(data, step.path) ?? [];
      return arr.length >= step.min;
    }
    case "scale":
      return Boolean(getIn(data, step.path));
    case "fourp": {
      const p = data.customer.fourP;
      // Al menos dos de las 4P para avanzar.
      return [p.producto, p.precio, p.plaza, p.promocion].filter((x) => x.trim()).length >= 2;
    }
    case "polarity":
      return data.positioning.is.length >= 1;
    default:
      return true;
  }
}

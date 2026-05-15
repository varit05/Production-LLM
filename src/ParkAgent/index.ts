import { model } from "../BaseAgent";

export class ParkAgent {
  private readonly model = model;

  async run(input: string) {
    console.log("ParkAgent running with model:", this.model);
    return input;
  }
}

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The funniest line a CAPTCHA could say to a human proving they are
// not a robot. Voice: polite, suspicious, slightly smug — the machine
// has a tiny bit of power and enjoys it. The twist is the double
// standard: a human would hesitate, and a robot would hesitate in
// exactly the same way, so the hesitation proves nothing and the
// CAPTCHA knows it.
class CaptchaLine {
  private readonly object = "bicycle";
  private readonly clickTimeSeconds = 0.4;

  private observation(): string {
    return `You clicked the ${this.object} in ${this.clickTimeSeconds} seconds.`;
  }

  private suspicion(): string {
    return "A human would have hesitated. A robot would have hesitated exactly like that.";
  }

  line(): string {
    // The whole suspicion rests on the click being suspiciously fast.
    if (this.clickTimeSeconds >= 1) {
      throw new Error("the click must be suspiciously fast");
    }
    return `${this.observation()} ${this.suspicion()} Interesting.`;
  }
}

async function main(): Promise<void> {
  const captcha = new CaptchaLine();
  const text = captcha.line();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir = "/output";
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "entry.txt"), text, "utf8");
  console.log(text);
}

await main();

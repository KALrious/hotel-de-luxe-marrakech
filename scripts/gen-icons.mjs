import { createRequire } from "module";
import fs from "fs";
const require = createRequire(process.cwd() + "/package.json");
const { getIconData, iconToSVG } = require("@iconify/utils");
const icons = require("@iconify-json/solar/icons.json");
const want = {
  arrowRight: "arrow-right-linear", arrowUpRight: "arrow-right-up-linear", star: "star-bold",
  mapPoint: "map-point-linear", calendar: "calendar-linear", users: "users-group-rounded-linear",
  menu: "hamburger-menu-linear", close: "close-circle-linear", check: "check-circle-linear",
  clock: "clock-circle-linear", wallet: "wallet-money-linear", building: "buildings-2-linear",
  chef: "chef-hat-linear", letter: "letter-linear", phone: "phone-linear", leaf: "leaf-linear",
  moon: "moon-linear", user: "user-linear", dish: "plate-linear", plain: "plain-linear",
};
let out = `// Generated from @iconify-json/solar (Solar icon set, CC BY 4.0, by 480 Design).\n// Regenerate with: node scripts/gen-icons.mjs (edit the icon list there).\nimport type { SVGProps } from "react";\n\nconst icons = {\n`;
for (const [k, name] of Object.entries(want)) {
  const d = getIconData(icons, name);
  if (!d) { console.error("missing", name); process.exit(1); }
  const svg = iconToSVG(d, { height: "auto" });
  out += `  ${k}: { viewBox: "${svg.attributes.viewBox}", body: ${JSON.stringify(svg.body)} },\n`;
}
out += `} as const;\n\nexport type IconName = keyof typeof icons;\n\nexport function Icon({ name, size = 20, ...rest }: { name: IconName; size?: number } & Omit<SVGProps<SVGSVGElement>, "name">) {\n  const icon = icons[name];\n  return (\n    <svg\n      xmlns="http://www.w3.org/2000/svg"\n      viewBox={icon.viewBox}\n      width={size}\n      height={size}\n      aria-hidden="true"\n      focusable="false"\n      dangerouslySetInnerHTML={{ __html: icon.body }}\n      {...rest}\n    />\n  );\n}\n`;
fs.writeFileSync("src/components/Icon.tsx", out);
console.log("ok", Object.keys(want).length);

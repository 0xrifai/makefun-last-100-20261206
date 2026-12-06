import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "I'd buy the $78 train ticket home tonight and spend the last $22 on Mum's favourite takeaway, because I keep saying I'll visit soon and soon keeps turning into a year.");

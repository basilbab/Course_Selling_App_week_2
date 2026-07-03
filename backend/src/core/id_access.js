import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const filePath = path.join(__dirname, "../db/ids.json");
export function getIds() {

    const fileData = fs.readFileSync(filePath, "utf-8");

    if (fileData.length === 0) {
        return [];
    }

    return JSON.parse(fileData);
}


// SAVE USERS
export function setIds(ids) {

    fs.writeFileSync(
        filePath,
        JSON.stringify(ids, null, 2)
    );

}
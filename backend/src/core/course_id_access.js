import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const filePath = path.join(__dirname, "../db/course_id.json");
export function getCourseId() {

    const fileData = fs.readFileSync(filePath, "utf-8");

    if (fileData.length === 0) {
        return [];
    }

    return JSON.parse(fileData);
}



export function setCourseId(id) {

    fs.writeFileSync(
        filePath,
        JSON.stringify(id, null, 2)
    );

}
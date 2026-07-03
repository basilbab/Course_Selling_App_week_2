import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const filePath = path.join(__dirname, "../db/courses.json");



export function getCourses() {

    const fileData = fs.readFileSync(filePath, "utf-8");

    if (fileData.length === 0) {
        return [];
    }

    return JSON.parse(fileData);
}



export function saveCourses(courses) {

    fs.writeFileSync(
        filePath,
        JSON.stringify(courses, null, 2)
    );

}
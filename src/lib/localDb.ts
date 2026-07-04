import fs from "fs";
import path from "path";
import { MOCK_PROJECTS } from "./mockData";

const filePath = path.join(process.cwd(), "src/lib/data/projects.json");

function ensureFile() {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(MOCK_PROJECTS, null, 2));
  }
}

export function getLocalProjects(): any[] {
  ensureFile();
  try {
    const content = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(content);
  } catch (error) {
    return MOCK_PROJECTS;
  }
}

export function saveLocalProjects(projects: any[]) {
  ensureFile();
  fs.writeFileSync(filePath, JSON.stringify(projects, null, 2));
}

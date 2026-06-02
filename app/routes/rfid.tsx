import type { Route } from "./+types/rfid";
import ProjectPage from "../components/ProjectPage";
import { getProject } from "../data";

const project = getProject("rfid")!;

export function meta({}: Route.MetaArgs) {
  return [{ title: project.title + " — Embedded Systems Lab" }];
}

export default function RfidRoute() {
  return <ProjectPage project={project} />;
}

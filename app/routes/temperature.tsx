import type { Route } from "./+types/temperature";
import ProjectPage from "../components/ProjectPage";
import { getProject } from "../data";

const project = getProject("temperature")!;

export function meta({}: Route.MetaArgs) {
  return [{ title: project.title + " — Embedded Systems Lab" }];
}

export default function TemperatureRoute() {
  return <ProjectPage project={project} />;
}

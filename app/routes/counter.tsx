import type { Route } from "./+types/counter";
import ProjectPage from "../components/ProjectPage";
import { getProject } from "../data";

const project = getProject("counter")!;

export function meta({}: Route.MetaArgs) {
  return [{ title: project.title + " — Embedded Systems Lab" }];
}

export default function CounterRoute() {
  return <ProjectPage project={project} />;
}

import type { Route } from "./+types/traffic";
import ProjectPage from "../components/ProjectPage";
import TrafficLight from "../components/TrafficLight";
import { getProject } from "../data";

const project = getProject("traffic")!;

export function meta({}: Route.MetaArgs) {
  return [{ title: project.title + " — Embedded Systems Lab" }];
}

export default function TrafficRoute() {
  return (
    <ProjectPage project={project} topVisual={<TrafficLight />} hideVideo />
  );
}

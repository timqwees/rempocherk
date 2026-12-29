import * as THREE from "three";
import { createBuilder } from "./roomBuilder";
import { createMaterials } from "./roomMaterials";
import { buildFinish, buildRough } from "./roomShell";
import { buildServices, buildTools } from "./roomServices";
import { buildFurniture } from "./roomFurniture";
import { prepare } from "./roomAnimation";
import { addCityView, addDetails } from "./roomDetails";

// Cutaway living room split into renovation stages that animate independently.
export function buildRoom() {
  const room = new THREE.Group();
  const materials = createMaterials();
  const group = () => {
    const g = new THREE.Group();
    room.add(g);
    return g;
  };
  const groups = {
    rough: group(),
    services: group(),
    tools: group(),
    finish: group(),
    furniture: group(),
    lights: group(),
  };

  buildRough(createBuilder(groups.rough), materials);
  buildServices(createBuilder(groups.services), materials);
  buildTools(createBuilder(groups.tools), materials);
  buildFinish(createBuilder(groups.finish), materials);
  buildFurniture(createBuilder(groups.furniture), materials, groups.lights);
  addDetails(createBuilder(groups.furniture), materials);
  addCityView(room);

  prepare(groups.services, "rise", 0.7);
  prepare(groups.tools, "drop", 0.5);
  prepare(groups.finish, "rise", 0.75);
  prepare(groups.furniture, "drop", 0.7);

  return { room, groups, materials };
}
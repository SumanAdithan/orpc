import { oc, populateContractRouterPaths } from "@orpc/contract";
import { success, z } from "zod";

export const PlanetSchema = z.object({
  id: z.number().int().min(1),
  name: z.string(),
  description: z.string().optional(),
});

export type Planet = z.infer<typeof PlanetSchema>;

const listPlanets = oc
  .route({
    method: "GET",
    path: "/planets",
  })
  .input(
    z.object({
      limit: z.coerce.number().int().min(1).max(100).optional(),
      cursor: z.coerce.number().int().min(0).default(0),
    }),
  )
  .output(z.array(PlanetSchema));

const findPlanet = oc
  .route({ method: "GET", path: "/planets/${id}" })
  .input(
    z.object({
      id: z.coerce.number().int().min(1),
    }),
  )
  .output(PlanetSchema);

const createPlanet = oc
  .route({ method: "POST", path: "/plannets" })
  .input(
    z.object({
      name: z.string().min(1),
      description: z.string().optional(),
    }),
  )
  .output(PlanetSchema);

const deletePlanet = oc
  .route({ method: "DELETE", path: "/planets/${id}" })
  .input(
    z.object({
      id: z.coerce.number().int().min(1),
    }),
  )
  .output(z.object({ success: z.boolean() }));

export const contract = populateContractRouterPaths({
  planet: {
    list: listPlanets,
    find: findPlanet,
    create: createPlanet,
    delete: deletePlanet,
  },
});

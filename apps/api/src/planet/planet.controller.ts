import { Controller } from '@nestjs/common';
import { Implement, implement, ORPCError } from '@orpc/nest';
import { contract, Planet } from '@repo/contract';

const planets: Planet[] = [
  {
    id: 1,
    name: 'Mercury',
    description: 'The smallest planet and closest to the Sun',
  },
  {
    id: 2,
    name: 'Venus',
    description: 'The hottest planet in our solar system',
  },
  { id: 3, name: 'Earth', description: 'Our home planet' },
  { id: 4, name: 'Mars', description: 'The Red Planet' },
  {
    id: 5,
    name: 'Jupiter',
    description: 'The largest planet in our solar system',
  },
  { id: 6, name: 'Saturn', description: 'Known for its beautiful ring system' },
  { id: 7, name: 'Uranus', description: 'An ice giant with a tilted axis' },
  { id: 8, name: 'Neptune', description: 'The windiest planet' },
];

let nextId = planets.length + 1;

@Controller()
export class PlannetController {
  @Implement(contract.planet.list)
  list() {
    return implement(contract.planet.list).handler(({ input }) => {
      const { cursor, limit } = input;
      const start = cursor ?? 0;
      const end = limit ? start + limit : undefined;

      return planets.slice(start, end);
    });
  }

  @Implement(contract.planet.find)
  find() {
    return implement(contract.planet.find).handler(({ input }) => {
      const planet = planets.find((p) => p.id === input.id);
      if (!planet) {
        throw new ORPCError('NOT_FOUND', {
          message: `Planet ${input.id} not found.`,
        });
      }

      return planet;
    });
  }

  @Implement(contract.planet.create)
  create() {
    return implement(contract.planet.create).handler(({ input }) => {
      const planet: Planet = {
        id: nextId++,
        name: input.name,
        description: input.description,
      };

      planets.push(planet);
      return planet;
    });
  }

  @Implement(contract.planet.delete)
  delete() {
    return implement(contract.planet.delete).handler(({ input }) => {
      const index = planets.findIndex((p) => p.id === input.id);

      if (index === -1) {
        throw new ORPCError('NOT_FOUND', {
          message: `Planet ${input.id} not found`,
        });
      }

      planets.splice(index, 1);

      return {
        success: true,
      };
    });
  }
}

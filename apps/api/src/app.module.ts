import { Module } from '@nestjs/common';
import { PlannetController } from './planet/planet.controller.js';
import { onError, ORPCError, ORPCModule } from '@orpc/nest';
import { experimental_RethrowHandlerPlugin as RethrowHandlerPlugin } from '@orpc/server/plugins';
import { REQUEST } from '@nestjs/core';

declare module '@orpc/nest' {
  interface ORPCGlobalContext {
    request: Request;
  }
}

@Module({
  imports: [
    ORPCModule.forRootAsync({
      useFactory: (request: Request) => ({
        context: { request },
        interceptors: [
          onError((error) => {
            console.log(error);
          }),
        ],
        plugins: [
          new RethrowHandlerPlugin({
            filter: (error) => error instanceof ORPCError,
          }),
        ],
      }),
      inject: [REQUEST],
    }),
  ],
  controllers: [PlannetController],
  providers: [],
})
export class AppModule {}

export declare class ConfigModule {
    static forRoot(): {
        module: typeof ConfigModule;
        providers: {
            provide: string;
            useValue: {
                url: string;
                queue: string;
                exchange: string;
                routingKey: string;
            };
        }[];
        exports: string[];
    };
}

import type { Config, RouteParam, RouteParamsWithQueryOverload } from 'ziggy-js';
import type { Auth } from '@/types/auth';

declare global {
    // This part fixes the 'route' error everywhere
    function route(
        name?: string,
        params?: RouteParamsWithQueryOverload | RouteParam,
        absolute?: boolean,
        config?: Config,
    ): string;
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            sidebarOpen: boolean;
            [key: string]: unknown;
        };
    }
}

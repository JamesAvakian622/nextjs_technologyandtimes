// styled-components type augmentation for TypeScript
import 'styled-components';

// Import theme type from lib/theme.ts
import type { Theme } from './lib/theme';

declare module 'styled-components' {
    export interface DefaultTheme extends Theme { }
}

import type { BaseChannelConfig, ImBotConfig, PlatformDescriptor, PlatformId } from './types.js';
export declare const PLATFORM_DESCRIPTORS: PlatformDescriptor[];
export declare const PLATFORM_MAP: Record<PlatformId, PlatformDescriptor>;
export declare function createBaseChannelConfig(overrides?: Partial<BaseChannelConfig>): BaseChannelConfig;
export declare function createDefaultConfig(): ImBotConfig;
/** Deep-merge user config onto defaults so newly added fields always have valid values. */
export declare function mergeConfig(partial?: Partial<ImBotConfig> | null): ImBotConfig;

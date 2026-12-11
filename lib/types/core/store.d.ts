import type { ChatBinding, ImBotConfig, PlatformId } from '../shared/types.js';
export interface ImBotPersistedState {
    version: 1;
    config: ImBotConfig;
    bindings: Record<string, ChatBinding>;
    cursors: Record<string, string>;
}
/** Resolve default $DSH_HOME/storages/imbot directory matching @deepseek-ai/dsh-home-paths. */
export declare function resolveImBotDataDir(customDir?: string): string;
export declare class ImBotStore {
    readonly dataDir: string;
    readonly stateFile: string;
    private state;
    private writeQueue;
    constructor(dataDir?: string);
    load(): Promise<ImBotPersistedState>;
    getConfig(): ImBotConfig;
    getChannelConfig<K extends PlatformId>(platform: K): ImBotConfig['channels'][K];
    updateConfig(next: Partial<ImBotConfig>): Promise<ImBotConfig>;
    updateChannelConfig<K extends PlatformId>(platform: K, patch: Partial<ImBotConfig['channels'][K]>): Promise<ImBotConfig['channels'][K]>;
    static bindingKey(platform: PlatformId, chatId: string): string;
    getBinding(platform: PlatformId, chatId: string): ChatBinding | undefined;
    findBindingBySessionId(sessionId: string): ChatBinding | undefined;
    listBindings(): ChatBinding[];
    upsertBinding(binding: Omit<ChatBinding, 'key' | 'updatedAt'>): Promise<ChatBinding>;
    deleteBinding(platform: PlatformId, chatId: string): Promise<boolean>;
    getCursor(key: string): string | undefined;
    setCursor(key: string, value: string): Promise<void>;
    private save;
}

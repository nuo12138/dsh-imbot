import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { mergeConfig } from '../shared/defaults.js';
import type { ChatBinding, ImBotConfig, PlatformId } from '../shared/types.js';

export interface ImBotPersistedState {
  version: 1;
  config: ImBotConfig;
  bindings: Record<string, ChatBinding>;
  cursors: Record<string, string>;
}

/** Resolve default $DSH_HOME/storages/imbot directory matching @deepseek-ai/dsh-home-paths. */
export function resolveImBotDataDir(customDir?: string): string {
  if (customDir && customDir.trim()) {
    return resolve(customDir.trim());
  }
  const dshHome = process.env.DSH_HOME?.trim()
    ? resolve(process.env.DSH_HOME.trim())
    : join(homedir(), '.dsh');
  return join(dshHome, 'storages', 'imbot');
}

export class ImBotStore {
  readonly dataDir: string;
  readonly stateFile: string;
  private state: ImBotPersistedState;
  private writeQueue: Promise<void> = Promise.resolve();

  constructor(dataDir?: string) {
    this.dataDir = resolveImBotDataDir(dataDir);
    this.stateFile = join(this.dataDir, 'state.json');
    this.state = {
      version: 1,
      config: mergeConfig(null),
      bindings: {},
      cursors: {},
    };
  }

  async load(): Promise<ImBotPersistedState> {
    await mkdir(this.dataDir, { recursive: true });
    try {
      const raw = await readFile(this.stateFile, 'utf8');
      const parsed = JSON.parse(raw) as Partial<ImBotPersistedState>;
      this.state = {
        version: 1,
        config: mergeConfig(parsed.config),
        bindings: parsed.bindings && typeof parsed.bindings === 'object' ? parsed.bindings : {},
        cursors: parsed.cursors && typeof parsed.cursors === 'object' ? parsed.cursors : {},
      };
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (code !== 'ENOENT') {
        throw err;
      }
      await this.save();
    }
    return this.state;
  }

  getConfig(): ImBotConfig {
    return structuredClone(this.state.config);
  }

  getChannelConfig<K extends PlatformId>(platform: K): ImBotConfig['channels'][K] {
    return structuredClone(this.state.config.channels[platform]);
  }

  async updateConfig(next: Partial<ImBotConfig>): Promise<ImBotConfig> {
    this.state.config = mergeConfig({
      global: { ...this.state.config.global, ...(next.global ?? {}) },
      channels: {
        ...this.state.config.channels,
        ...(next.channels ?? {}),
      },
    });
    await this.save();
    return this.getConfig();
  }

  async updateChannelConfig<K extends PlatformId>(
    platform: K,
    patch: Partial<ImBotConfig['channels'][K]>,
  ): Promise<ImBotConfig['channels'][K]> {
    const merged = mergeConfig({
      global: this.state.config.global,
      channels: {
        ...this.state.config.channels,
        [platform]: {
          ...this.state.config.channels[platform],
          ...patch,
        },
      },
    });
    this.state.config = merged;
    await this.save();
    return this.getChannelConfig(platform);
  }

  static bindingKey(platform: PlatformId, chatId: string): string {
    return `${platform}:${chatId}`;
  }

  getBinding(platform: PlatformId, chatId: string): ChatBinding | undefined {
    const item = this.state.bindings[ImBotStore.bindingKey(platform, chatId)];
    return item ? { ...item } : undefined;
  }

  findBindingBySessionId(sessionId: string): ChatBinding | undefined {
    for (const binding of Object.values(this.state.bindings)) {
      if (binding.sessionId === sessionId) return { ...binding };
    }
    return undefined;
  }

  listBindings(): ChatBinding[] {
    return Object.values(this.state.bindings)
      .map((b) => ({ ...b }))
      .sort((a, b) => b.updatedAt - a.updatedAt);
  }

  async upsertBinding(binding: Omit<ChatBinding, 'key' | 'updatedAt'>): Promise<ChatBinding> {
    const key = ImBotStore.bindingKey(binding.platform, binding.chatId);
    const full: ChatBinding = {
      ...binding,
      key,
      updatedAt: Date.now(),
    };
    this.state.bindings[key] = full;
    await this.save();
    return { ...full };
  }

  async deleteBinding(platform: PlatformId, chatId: string): Promise<boolean> {
    const key = ImBotStore.bindingKey(platform, chatId);
    if (!(key in this.state.bindings)) return false;
    delete this.state.bindings[key];
    await this.save();
    return true;
  }

  getCursor(key: string): string | undefined {
    return this.state.cursors[key];
  }

  async setCursor(key: string, value: string): Promise<void> {
    if (this.state.cursors[key] === value) return;
    this.state.cursors[key] = value;
    await this.save();
  }

  private async save(): Promise<void> {
    const payload = JSON.stringify(this.state, null, 2) + '\n';
    this.writeQueue = this.writeQueue.then(async () => {
      await mkdir(dirname(this.stateFile), { recursive: true });
      const tmp = `${this.stateFile}.${process.pid}.${Date.now()}.tmp`;
      await writeFile(tmp, payload, { encoding: 'utf8', mode: 0o600 });
      await rename(tmp, this.stateFile);
    });
    return this.writeQueue;
  }
}

import type { Ai } from './index.js';

declare module '@ckeditor/ckeditor5-core' {
	interface PluginsMap {
		[ Ai.pluginName ]: Ai;
	}
}

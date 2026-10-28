import { defineConfig } from 'wxt';
import pkg from './package.json' with { type: 'json' };

const { release, repository } = pkg as {
  release: { channel: 'github' | 'store' | 'local' };
  repository?: { url: string };
};
const updateBase =
  release.channel === 'github' && repository
    ? `${repository.url.replace('https://github.com/', 'https://raw.githubusercontent.com/')}/HEAD`
    : undefined;

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/module-vue'],
  srcDir: '.',
  outDirTemplate: '{{browser}}{{modeSuffix}}',
  manifestVersion: 3,
  webExt: {
    disabled: process.env.NO_OPEN === '1',
  },
  manifest: ({ browser, mode }) => {
    const updates = updateBase !== undefined && mode === 'production';
    return {
      name: '__MSG_extensionName__',
      description: '__MSG_extensionDescription__',
      default_locale: 'en',
      author: 'Andreas Bielawski',
      action: {
        default_title: '__MSG_contextMenuTitle__',
      },
      permissions: ['contextMenus', 'storage', 'activeTab', 'scripting'],
      host_permissions: ['https://api.openai.com/*'],
      ...(updates && browser === 'chrome'
        ? { update_url: `${updateBase}/updates.xml` }
        : {}),
      browser_specific_settings: {
        gecko: {
          id: 'llm-translator@brawl345.github.com',
          strict_min_version: '140.0',
          data_collection_permissions: {
            required: ['authenticationInfo', 'websiteContent'],
          },
          ...(updates && browser === 'firefox'
            ? { update_url: `${updateBase}/updates.json` }
            : {}),
        },
      },
    };
  },
});

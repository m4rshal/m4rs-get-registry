import registry from '../public/index.json' with { type: 'json' };
export const release = {
  version: '0.1.0',
  channel: 'Stable',
  bootstrapRef: 'b1ab80998e320193e859b37d25f5118e83541f4cffb9748aaf2c48676d0d1549'
};
const descriptions = {
  waymark: '登録したディレクトリへ短いコマンドで移動するPowerShell向けパス管理ツール。',
  debcli: 'Windows PowerShellでLinux風のコマンド操作を利用するためのCLIツール。'
};
export const packages = Object.entries(registry.packages).sort(([a],[b]) => a.localeCompare(b)).map(([id,p]) => {
  // Current catalog contains stable versions; numeric stable ordering avoids lexical 0.10 < 0.9.
  const versions = Object.values(p.versions).filter(v => /^\d+\.\d+\.\d+$/.test(v.version) && v.platforms['windows-x64']);
  versions.sort((a,b) => { const x=a.version.split('.').map(Number),y=b.version.split('.').map(Number); return y[0]-x[0] || y[1]-x[1] || y[2]-x[2]; });
  const v=versions[0];
  if (!v) return null;
  return { id, name:v.name, version:v.version, description:descriptions[id] ?? 'm4rshal公式パッケージ。', platforms:Object.keys(v.platforms), installer:v.platforms['windows-x64'].installer, repo:'https://github.com/m4rshal/' + id };
}).filter(Boolean);

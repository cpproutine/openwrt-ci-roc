'use strict';
'require form';

var m, s, o;

m = new form.Map('mihomo-lite', _('科学上网'), _('mihomo 外置核心透明代理'));

s = m.section(form.NamedSection, 'config', 'mihomo-lite');
o = s.option(form.Flag, 'enabled', _('启用'));
o = s.option(form.Value, 'subscription_url', _('订阅 URL'));
o = s.option(form.Value, 'user_agent', _('User-Agent'));
o = s.option(form.Value, 'core_path', _('核心路径'));
o = s.option(form.Value, 'work_dir', _('工作目录'));
o = s.option(form.Flag, 'tun', _('TUN 模式'));

return m;

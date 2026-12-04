'use strict';
'require form';

var m, s, o;

m = new form.Map('adblock-fast', _('去广告'), _('DNS 级广告拦截（adblock-fast）'));

s = m.section(form.NamedSection, 'config', 'adblock-fast');
o = s.option(form.Flag, 'enabled', _('启用'));
o = s.option(form.DynamicList, 'allowed_domain', _('允许域名'));
o = s.option(form.DynamicList, 'blocked_domain', _('阻止域名'));

return m;

'use strict';
'require form';

var m, s, o;

m = new form.Map('rtp2httpd', _('IPTV'), _('组播 RTP/RTSP 转 HTTP 直播（rtp2httpd）'));

s = m.section(form.NamedSection, 'rtp2httpd', 'rtp2httpd');
o = s.option(form.Flag, 'disabled', _('停用'));
o.default = '1';
o = s.option(form.DynamicList, 'listen', _('监听地址/端口'), _('如 5140 或 192.168.2.1:5140'));
o = s.option(form.Value, 'external_m3u', _('订阅 M3U 地址'));
o = s.option(form.Value, 'external_m3u_update_interval', _('订阅更新间隔(秒)'));
o = s.option(form.Value, 'upstream_interface', _('上游接口'));

return m;

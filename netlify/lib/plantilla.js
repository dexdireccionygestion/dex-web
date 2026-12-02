/*
 * Plantilla común de los correos que recibe el cliente, con la estética de la web:
 * cabecera crema con el logo, tarjeta blanca con titular en Playfair Display (segunda línea en cursiva gris),
 * etiquetas en mayúsculas espaciadas, botón negro redondeado con flecha y pie negro como el de la web.
 * Las fuentes se cargan desde la web (Apple Mail, iOS, Outlook en Mac); Gmail y Outlook usan Georgia y Arial.
 */
const SITE = 'https://dexdireccionygestion.com';
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const C = { band: '#F4F1EA', card: '#FFFFFF', paper2: '#F1EEE7', ink: '#0B0B0D', ink2: '#4A4A4F', ink3: '#66666C', taupe: '#5E5E63',
  line: '#E4E1DA', dark2: '#A9A9AE', darkLine: '#2A2A2E', ok: '#3F6B4E', warn: '#A5582B', prio: '#9A3B2E' };
const DISPLAY = `'Playfair Display',Didot,'Bodoni 72',Georgia,'Times New Roman',serif`;
const BODY = `'Instrument Sans','Helvetica Neue',Helvetica,Arial,sans-serif`;

/* Bloques reutilizables */
const P = (t, extra = '') => `<p style="margin:0 0 16px;font-family:${BODY};font-size:16px;line-height:1.65;color:${C.ink2};${extra}">${t}</p>`;
const EYEBROW = (t, color = C.taupe) => `<p style="margin:0 0 14px;font-family:${BODY};font-size:11px;line-height:1.2;font-weight:600;letter-spacing:.32em;text-transform:uppercase;color:${color}"><span style="display:inline-block;width:28px;height:1px;background:${color};vertical-align:middle;margin-right:12px"></span>${t}</p>`;
const H2 = t => `<p style="margin:0 0 12px;font-family:${DISPLAY};font-size:24px;line-height:1.2;font-weight:400;color:${C.ink}">${t}</p>`;
const LINK = (href, t) => `<a href="${href}" style="color:${C.ink};font-weight:600;text-decoration:underline;text-underline-offset:3px">${t}</a>`;
const BTN = (href, t) => `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 24px"><tr><td style="background:${C.ink};border-radius:999px">
  <a href="${href}" style="display:inline-block;padding:13px 14px 13px 26px;font-family:${BODY};font-size:15px;font-weight:600;line-height:28px;color:#FBFAF7;text-decoration:none;border-radius:999px">${t}&nbsp;&nbsp;<span style="display:inline-block;width:28px;height:28px;line-height:28px;border-radius:14px;background:#2B2B2F;color:#FBFAF7;text-align:center;font-size:15px">&rarr;</span></a>
</td></tr></table>`;
/* Lista con marcas, como "Agenda bajo control · Equipo con protocolos" en la portada */
const CHECKS = items => `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 20px">${items.map(x => `<tr>
  <td valign="top" style="padding:3px 12px 9px 0;font-family:${BODY};font-size:15px;line-height:1.5;color:${C.ink}">&#10003;</td>
  <td valign="top" style="padding:3px 0 9px;font-family:${BODY};font-size:15px;line-height:1.5;color:${C.ink2}">${x}</td></tr>`).join('')}</table>`;
/* Recuadro crema, como las tarjetas de la web */
const CAJA = inner => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 8px;background:${C.paper2};border-radius:10px"><tr><td style="padding:26px 26px 6px">${inner}</td></tr></table>`;

const LOGO = (color, sub = '') => `<table role="presentation" cellpadding="0" cellspacing="0"${color === C.ink ? ' align="center"' : ''}><tr><td align="${color === C.ink ? 'center' : 'left'}" style="color:${color}">
  <div style="font-family:${DISPLAY};font-size:30px;line-height:1;letter-spacing:.32em;margin-right:-.32em;color:${color}">DEX</div>
  <div style="width:22px;height:1px;background:${color};margin:7px ${color === C.ink ? 'auto' : '0'} 6px;font-size:0;line-height:0">&nbsp;</div>
  <div style="font-family:${BODY};font-size:9px;line-height:1;font-weight:600;letter-spacing:.38em;margin-right:-.38em;color:${color}">DIRECCIÓN EXTERNA</div>
  ${sub ? `<div style="font-family:${BODY};font-size:7px;line-height:1;letter-spacing:.38em;margin-top:6px;color:${C.dark2}">${sub}</div>` : ''}
</td></tr></table>`;

const FIRMA = `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:30px 0 0;border-top:1px solid ${C.line};width:100%"><tr><td style="padding-top:24px">
  <table role="presentation" cellpadding="0" cellspacing="0"><tr>
    <td valign="middle" style="padding-right:16px"><img src="${SITE}/assets/jose-firma-email.jpg" width="60" height="60" alt="Jose Rodríguez Horrillo" style="display:block;width:60px;height:60px;border-radius:30px;border:0"></td>
    <td valign="middle">
      <p style="margin:0 0 2px;font-family:${BODY};font-size:14px;color:${C.ink3}">Un saludo,</p>
      <p style="margin:0;font-family:${DISPLAY};font-size:20px;line-height:1.25;color:${C.ink}">Jose Rodríguez Horrillo</p>
      <p style="margin:2px 0 0;font-family:${BODY};font-size:13px;color:${C.ink3}">Fundador de DEX · Dirección externa de clínicas dentales</p>
    </td></tr></table>
</td></tr></table>`;

/**
 * @param {object} o
 * @param {string} o.asunto   asunto (también <title>)
 * @param {string} o.previa   texto de vista previa en la bandeja de entrada
 * @param {string} o.eyebrow  etiqueta sobre el titular
 * @param {string} o.titulo   primera línea del titular
 * @param {string} o.cursiva  segunda línea, en cursiva gris (opcional)
 * @param {string} o.cuerpo   HTML del cuerpo
 * @param {string} o.pie      texto legal del pie (por qué recibe el correo, baja, privacidad)
 * @param {string} o.utm      parámetros utm para los enlaces del pie
 */
function plantilla({ asunto, previa = '', eyebrow = '', titulo, cursiva = '', cuerpo, pie, utm = 'utm_medium=email' }) {
  const u = p => `${SITE}/${p}${p.includes('?') ? '&' : '?'}${utm}`;
  const fl = (href, t) => `<a href="${href}" style="color:#F8F8F6;text-decoration:none;font-family:${BODY};font-size:13px">${t}</a>`;
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${esc(asunto)}</title>
<style>
@font-face{font-family:'Playfair Display';font-style:normal;font-weight:400 600;src:url('${SITE}/assets/fonts/playfair-display.woff2') format('woff2')}
@font-face{font-family:'Playfair Display';font-style:italic;font-weight:400;src:url('${SITE}/assets/fonts/playfair-display-italic.woff2') format('woff2')}
@font-face{font-family:'Instrument Sans';font-style:normal;font-weight:400 600;src:url('${SITE}/assets/fonts/instrument-sans.woff2') format('woff2')}
body{margin:0;padding:0;-webkit-text-size-adjust:100%}
a{color:${C.ink}}
@media (max-width:620px){.pad{padding-left:24px!important;padding-right:24px!important}.h1{font-size:30px!important}.outer{padding:0!important}.card{border-radius:0!important}}
</style></head>
<body style="margin:0;padding:0;background:${C.band}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.band}">${esc(previa)}&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.band}"><tr><td align="center" class="outer" style="padding:0 12px 32px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">

<tr><td align="center" style="padding:30px 0 26px"><a href="${u('')}" style="text-decoration:none">${LOGO(C.ink)}</a></td></tr>

<tr><td class="card pad" style="background:${C.card};border-radius:10px 10px 0 0;padding:44px 44px 40px;border:1px solid ${C.line};border-bottom:0">
  ${eyebrow ? EYEBROW(eyebrow) : ''}
  <h1 class="h1" style="margin:0 0 26px;font-family:${DISPLAY};font-size:36px;line-height:1.1;font-weight:400;letter-spacing:-.01em;color:${C.ink}">${titulo}${cursiva ? `<br><em style="font-style:italic;color:${C.ink2}">${cursiva}</em>` : ''}</h1>
  ${cuerpo}
  ${FIRMA}
</td></tr>

<tr><td class="card pad" style="background:${C.ink};border-radius:0 0 10px 10px;padding:36px 44px 34px">
  ${LOGO('#F8F8F6', 'PARA CLÍNICAS DENTALES')}
  <p style="margin:18px 0 18px;font-family:${BODY};font-size:14px;line-height:1.6;color:${C.dark2}">Dirección externa para clínicas dentales: diagnóstico, objetivos, protocolos y seguimiento junto a la propiedad. Comunidad de Madrid.</p>
  <p style="margin:0 0 22px">${fl(u(''), 'Web')}<span style="color:#55555A">&nbsp;&nbsp;·&nbsp;&nbsp;</span>${fl(u('autodiagnostico/'), 'Autodiagnóstico')}<span style="color:#55555A">&nbsp;&nbsp;·&nbsp;&nbsp;</span>${fl(u('blog/'), 'Blog')}<span style="color:#55555A">&nbsp;&nbsp;·&nbsp;&nbsp;</span>${fl('mailto:jrodriguez@dexdireccionygestion.com', 'Escríbeme')}</p>
  <p style="margin:0;padding-top:18px;border-top:1px solid ${C.darkLine};font-family:${BODY};font-size:12px;line-height:1.6;color:#8E8E94">${pie}<br>© ${new Date().getFullYear()} DEX Dirección y Gestión SL.</p>
</td></tr>

</table></td></tr></table></body></html>`;
}

/* Enlace del pie legal (gris claro sobre negro) */
const PIE_LINK = (href, t) => `<a href="${href}" style="color:#C9C9CC;text-decoration:underline">${t}</a>`;

module.exports = { plantilla, P, EYEBROW, H2, LINK, BTN, CHECKS, CAJA, PIE_LINK, C, DISPLAY, BODY, SITE, esc };

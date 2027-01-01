// Café que se mueve: fluido pequeño en WebGL2 que arrastra la crema de la foto y mezcla la leche.
const VS = `#version 300 es
in vec2 p;out vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0,1);}`;
const C = `#version 300 es
precision highp float;precision highp sampler2D;in vec2 u;out vec4 o;uniform sampler2D A,B;uniform vec2 px;uniform vec4 k,q;float borde(vec2 p){return smoothstep(.5,.44,length(p-.5));}
`;
const F = {
  lleva: 'void main(){vec2 v=texture(B,u).xy;o=texture(A,u-v*k.x);o*=k.y;}', // velocidad
  tinta: 'void main(){vec2 v=texture(B,u).xy*borde(u);vec4 c=texture(A,u-v*k.x);c.xy+=(u-c.xy)*k.y;c.z+=(k.z-c.z)*k.w;o=c;}',
  gota: 'void main(){vec2 d=u-k.xy;float g=exp(-dot(d,d)/k.z);o=texture(A,u)+q*g;if(k.w>.5)o.z=min(o.z,1.);}',
  diver: 'void main(){float l=texture(A,u-vec2(px.x,0)).x,r=texture(A,u+vec2(px.x,0)).x,b=texture(A,u-vec2(0,px.y)).y,t=texture(A,u+vec2(0,px.y)).y;o=vec4(.5*(r-l+t-b),0,0,1);}',
  presion: 'void main(){float l=texture(A,u-vec2(px.x,0)).x,r=texture(A,u+vec2(px.x,0)).x,b=texture(A,u-vec2(0,px.y)).x,t=texture(A,u+vec2(0,px.y)).x;o=vec4((l+r+b+t-texture(B,u).x)*.25,0,0,1);}',
  resta: 'void main(){float l=texture(A,u-vec2(px.x,0)).x,r=texture(A,u+vec2(px.x,0)).x,b=texture(A,u-vec2(0,px.y)).x,t=texture(A,u+vec2(0,px.y)).x;vec2 v=texture(B,u).xy-.5*vec2(r-l,t-b);o=vec4(v*borde(u),0,1);}',
  inicio: 'void main(){o=vec4(u,k.z,1.);}',
  pinta: `void main(){vec3 d=texture(A,u).xyz;float r=length(u-.5);vec2 w=clamp(d.xy,.02,.98);vec3 c=texture(B,vec2(w.x,1.-w.y)).rgb;vec3 luz=texture(B,vec2(u.x,1.-u.y)).rgb;
   float m=clamp(d.z,0.,1.);float e=texture(A,u+vec2(px.x,px.y)*1.5).z-texture(A,u-vec2(px.x,px.y)*1.5).z;
   vec3 suave=mix(vec3(.78,.47,.20),vec3(.985,.90,.77),smoothstep(.15,.95,m));float s=dot(luz,vec3(.3,.59,.11));suave*=.86+.24*s;
   c=mix(c,suave,smoothstep(.02,.5,m)*.93);c+=e*.55;c*=smoothstep(.5,.455,r)*.35+.65;float a=smoothstep(.5,.488,r);o=vec4(c*a,a);}`,
};
export function creaRemolino(cv, src) {
  const gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) throw new Error('sin WebGL2');
  gl.getExtension('OES_texture_float_linear');
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; }, vs = sh(gl.VERTEX_SHADER, VS), P = {};
  for (const n in F) { const p = gl.createProgram(); gl.attachShader(p, vs); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, C + F[n])); gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); P[n] = { p, u: Object.fromEntries(['A', 'B', 'px', 'k', 'q'].map((k) => [k, gl.getUniformLocation(p, k)])) }; }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const tx = (n) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); if (n) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, n, n, 0, gl.RGBA, gl.HALF_FLOAT, null); return t; };
  const buf = (n) => { const t = tx(n), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); return { t, f, n }; }, par = (n) => ({ a: buf(n), b: buf(n), gira() { [this.a, this.b] = [this.b, this.a]; } });
  const V = par(128), T = par(384), Q = par(128), D = buf(128), foto = tx(0); let lista = false;
  const img = new Image(); img.onload = () => { gl.bindTexture(gl.TEXTURE_2D, foto); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); lista = true; }; img.src = src;
  const da = (n, sal, A, B, k = [0, 0, 0, 0], q = [0, 0, 0, 0]) => { const r = P[n]; gl.useProgram(r.p); gl.bindFramebuffer(gl.FRAMEBUFFER, sal ? sal.f : null); const w = sal ? sal.n : cv.width; gl.viewport(0, 0, w, w); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A); gl.uniform1i(r.u.A, 0); if (B) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, B); gl.uniform1i(r.u.B, 1); } const N = n === 'pinta' ? 384 : 128; gl.uniform2f(r.u.px, 1 / N, 1 / N); gl.uniform4fv(r.u.k, k); gl.uniform4fv(r.u.q, q); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  da('inicio', T.a, foto, null, [0, 0, 0, 0]);
  let vueltas = 14, lentos = 0, meta = 0, dentro = 0, fase = 0, quieto = 0;
  const empuja = (x, y, vx, vy, r = .006) => { da('gota', V.b, V.a.t, null, [x, y, r, 0], [vx, vy, 0, 0]); V.gira(); quieto = 0; };
  return {
    lista: () => lista, empuja, leche(m) { meta = m; if (m < dentro) dentro = m; quieto = 0; },
    gira(f) { for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, r = .25; empuja(.5 + Math.cos(a) * r, .5 + Math.sin(a) * r, -Math.sin(a) * f, Math.cos(a) * f, .012); } },
    paso(dt) {
      if (!lista || quieto > 9) return false; quieto += dt;
      // Si el equipo no llega, menos cálculo y menos resolución antes que tirones.
      if (dt < .25) { lentos = dt > .03 ? lentos + 1 : Math.max(0, lentos - 1); if (lentos > 8 && vueltas > 6) { vueltas -= 4; lentos = 0; cv.width = cv.height = Math.round(cv.width * .72); } }
      dt = Math.min(dt, .03);
      if (dentro < meta - .004) { // cae un chorro fino que da vueltas
        const d = Math.min(meta - dentro, dt * .42); dentro += d; fase += dt * 3.4; const r = .11 + .07 * Math.sin(fase * .6), x = .5 + Math.cos(fase) * r, y = .5 + Math.sin(fase) * r; quieto = 0;
        da('gota', T.b, T.a.t, null, [x, y, .0016, 1], [0, 0, d * 34, 0]); T.gira(); empuja(x, y, -Math.sin(fase) * .22, Math.cos(fase) * .22, .004);
      }
      da('lleva', V.b, V.a.t, V.a.t, [dt, Math.exp(-dt * .75), 0, 0]); V.gira(); da('diver', D, V.a.t); for (let i = 0; i < vueltas; i++) { da('presion', Q.b, Q.a.t, D.t); Q.gira(); } da('resta', V.b, Q.a.t, V.a.t); V.gira();
      da('tinta', T.b, T.a.t, V.a.t, [dt, Math.min(1, dt * .16), meta, Math.min(1, dt * (dentro >= meta - .004 ? .34 : 0) + (meta < .02 ? dt * 1.2 : 0))]); T.gira();
      da('pinta', null, T.a.t, foto); return true;
    },
  };
}

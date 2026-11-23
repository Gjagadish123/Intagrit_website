/* shader-hero — self-contained WebGL hero background for Infolusion.
   Reproduces the spec'd stack in one fragment pass:
   Swirl (white→#eef0f4, detail 1.7)
   + ChromaFlow (#3D5CFF, momentum) — POINTER-REACTIVE: a blue bloom trails the
     cursor with inertia; movement speed feeds a decaying energy term.
   + FlutedGlass (angle 31°, freq 8, refraction, aberration .61, highlight .12, speed .15)
   + FilmGrain (.05).
   Fades in on first frame; static frame if reduced motion; paused attr supported. */
(function () {
  if (customElements.get('shader-hero')) return;

  var VERT = [
    'attribute vec2 a_pos;',
    'void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }'
  ].join('\n');

  var FRAG = [
    'precision highp float;',
    'uniform vec2 u_res;',
    'uniform float u_time;',
    'uniform vec2 u_mouse;',
    'uniform float u_energy;',
    '',
    'float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453123); }',
    'float noise(vec2 p){',
    '  vec2 i=floor(p), f=fract(p);',
    '  vec2 u=f*f*(3.0-2.0*f);',
    '  return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),u.x), mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),u.x), u.y);',
    '}',
    'float fbm(vec2 p){ float v=0.0; float a=0.5; for(int i=0;i<4;i++){ v+=a*noise(p); p*=2.03; a*=0.5; } return v; }',
    '',
    '// Swirl base (near-white folds) + ChromaFlow (localized blue pockets + pointer bloom)',
    'vec3 baseCol(vec2 uv, float t){',
    '  float ang = fbm(uv*1.5 + t*0.04)*6.28318;',
    '  vec2 q = uv + 0.35*vec2(cos(ang), sin(ang));',
    '  float m = fbm(q*1.4 - t*0.025);',
    '  vec3 col = mix(vec3(1.0), vec3(0.925,0.933,0.951), smoothstep(0.3,0.78,m));',
    '  col = mix(col, vec3(0.962,0.965,0.976), fbm(uv*3.0 + t*0.02)*0.5);',
    '  vec3 blue = vec3(0.239,0.361,1.0);',
    '  vec3 violet = vec3(0.608,0.302,1.0);',
    '  float b = 0.0;',
    '  b += 1.1*exp(-5.5*length(uv-vec2(1.32+0.12*sin(t*0.11), 0.12+0.08*cos(t*0.09))));',
    '  b += 0.9*exp(-6.5*length(uv-vec2(0.08+0.10*cos(t*0.08), 0.88+0.08*sin(t*0.10))));',
    '  float v = 0.8*exp(-7.0*length(uv-vec2(0.55+0.15*sin(t*0.06), 1.04)));',
    '  float mg = exp(-3.0*length(uv - u_mouse));',
    '  b += mg*(0.42 + 2.6*u_energy);',
    '  col = mix(col, blue, clamp(b,0.0,1.0)*0.30);',
    '  col = mix(col, violet, clamp(v,0.0,1.0)*0.16);',
    '  return col;',
    '}',
    '',
    'void main(){',
    '  vec2 uv = gl_FragCoord.xy/u_res;',
    '  uv.x *= u_res.x/u_res.y;',
    '  float t = u_time;',
    '  float a = radians(31.0);',
    '  vec2 dir = vec2(cos(a), sin(a));',
    '  vec2 nrm = vec2(-dir.y, dir.x);',
    '  // fluted glass: wide rounded ribs, strong refraction + aberration, crisp highlight',
    '  float s = dot(uv, dir)*5.5 + t*0.15;',
    '  float x = fract(s)*2.0 - 1.0;',
    '  float prof = sqrt(max(1.0 - x*x, 0.0));',
    '  float slope = -x / max(prof, 0.18);',
    '  vec2 off = nrm * slope * 0.045;',
    '  vec3 col;',
    '  col.r = baseCol(uv + off*1.35, t).r;',
    '  col.g = baseCol(uv + off, t).g;',
    '  col.b = baseCol(uv + off*0.65, t).b;',
    '  col += smoothstep(0.22, 0.0, abs(x + 0.35)) * 0.12;',
    '  col *= 1.0 - 0.06*smoothstep(0.7, 1.0, abs(x));',
    '  col += (hash(gl_FragCoord.xy + vec2(fract(t)*61.7, fract(t*0.7)*83.1)) - 0.5)*0.05;',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  function compile(gl, type, src) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn('shader-hero compile:', gl.getShaderInfoLog(sh));
      return null;
    }
    return sh;
  }

  var ShaderHero = /** @class */ (function () {
    function C() { return Reflect.construct(HTMLElement, [], C); }
    C.prototype = Object.create(HTMLElement.prototype);
    C.prototype.constructor = C;
    C.observedAttributes = ['paused'];

    C.prototype.connectedCallback = function () {
      if (this._init) { this._syncPaused(); return; }
      this._init = true;
      this.style.display = 'block';
      this.style.position = this.style.position || 'absolute';
      this.style.inset = '0';
      this.style.overflow = 'hidden';
      var cv = document.createElement('canvas');
      cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity 1.2s ease';
      cv.setAttribute('aria-hidden', 'true');
      this.appendChild(cv);
      this._cv = cv;
      this._t0 = performance.now();
      this._lastT = 0;
      this._shown = false;
      this._raf = 0;
      // pointer state (normalized 0..1, y top-down): actual, inertial, energy
      this._px = 0.62; this._py = 0.45;   // inertial position
      this._tx = 0.62; this._ty = 0.45;   // target (raw pointer)
      this._energy = 0;
      this._lastCX = null; this._lastCY = null;

      var gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
            || cv.getContext('experimental-webgl');
      if (!gl) return; // CSS fallback behind stays visible
      this._gl = gl;

      var vs = compile(gl, gl.VERTEX_SHADER, VERT);
      var fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
      if (!vs || !fs) return;
      var pr = gl.createProgram();
      gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn('shader-hero link:', gl.getProgramInfoLog(pr)); return; }
      gl.useProgram(pr);
      var buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      var loc = gl.getAttribLocation(pr, 'a_pos');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      this._uRes = gl.getUniformLocation(pr, 'u_res');
      this._uTime = gl.getUniformLocation(pr, 'u_time');
      this._uMouse = gl.getUniformLocation(pr, 'u_mouse');
      this._uEnergy = gl.getUniformLocation(pr, 'u_energy');

      var self = this;
      this._resize = function () {
        var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        var w = Math.max(1, Math.round(self.clientWidth * dpr));
        var h = Math.max(1, Math.round(self.clientHeight * dpr));
        if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
      };
      this._ro = new ResizeObserver(this._resize);
      this._ro.observe(this);
      this._resize();

      // The canvas sits under content with pointer-events:none — listen on window.
      this._onMove = function (e) {
        var r = self.getBoundingClientRect();
        if (r.width < 2 || r.height < 2) return;
        var cx = e.clientX, cy = e.clientY;
        // only react while the pointer is over (or near) the hero
        if (cy < r.top - 80 || cy > r.bottom + 80 || cx < r.left - 80 || cx > r.right + 80) return;
        self._tx = (cx - r.left) / r.width;
        self._ty = (cy - r.top) / r.height;
        if (self._lastCX !== null) {
          var d = Math.hypot(cx - self._lastCX, cy - self._lastCY);
          self._energy = Math.min(1, self._energy + d / 220); // momentum feed
        }
        self._lastCX = cx; self._lastCY = cy;
      };
      window.addEventListener('pointermove', this._onMove, { passive: true });

      this._reduced = false;
      try { this._reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
      this._syncPaused();
    };

    C.prototype._frame = function (t) {
      var gl = this._gl;
      if (!gl || !this.isConnected) return;
      this._resize();
      var dt = Math.min(0.1, Math.max(0.001, t - this._lastT));
      this._lastT = t;
      // inertia: position eases toward pointer; energy decays (trailing momentum)
      var k = 1 - Math.exp(-dt * 2.8);
      this._px += (this._tx - this._px) * k;
      this._py += (this._ty - this._py) * k;
      this._energy *= Math.exp(-dt * 1.5);
      var aspect = this._cv.width / Math.max(1, this._cv.height);
      gl.uniform2f(this._uRes, this._cv.width, this._cv.height);
      gl.uniform1f(this._uTime, t % 3600);
      gl.uniform2f(this._uMouse, this._px * aspect, 1.0 - this._py); // flip y for gl coords
      gl.uniform1f(this._uEnergy, this._energy);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!this._shown) { this._shown = true; this._cv.style.opacity = '1'; }
    };

    C.prototype._loop = function () {
      var self = this;
      cancelAnimationFrame(this._raf);
      var step = function () {
        self._frame((performance.now() - self._t0) / 1000);
        self._raf = requestAnimationFrame(step);
      };
      this._raf = requestAnimationFrame(step);
    };

    C.prototype._syncPaused = function () {
      if (!this._gl) return;
      var v = this.getAttribute('paused');
      var paused = (v === 'true' || v === '1');
      cancelAnimationFrame(this._raf);
      if (paused) { this._cv.style.opacity = '0'; return; }
      if (this._reduced) { this._frame(21.4); this._cv.style.opacity = '1'; return; }
      this._cv.style.opacity = this._shown ? '1' : this._cv.style.opacity;
      this._loop();
    };

    C.prototype.attributeChangedCallback = function () { if (this._init) this._syncPaused(); };
    C.prototype.disconnectedCallback = function () {
      cancelAnimationFrame(this._raf);
      if (this._ro) this._ro.disconnect();
      if (this._onMove) window.removeEventListener('pointermove', this._onMove);
    };
    return C;
  })();

  customElements.define('shader-hero', ShaderHero);
})();

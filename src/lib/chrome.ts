/**
 * Le pendentif chromé « IA », calculé en direct par un shader : un lancer de
 * rayons sur une distance signée, sans bibliothèque ni image. Un I et un A
 * noirs condensés, dans l'esprit d'Archivo 900 en wdth 62, gonflés comme un
 * coussin, et la bélière, un anneau en haut du I. Le métal reflète un studio
 * noir et blanc : grandes boîtes à lumière, réflecteurs, plafond, liserés
 * derrière l'objet et ligne d'horizon.
 */

/** Le cadre d'un pendentif, en unités de l'objet (les lettres font 1,18 de haut). */
export type Cadrage = {
  /** Abscisse de l'axe vertical autour duquel il tourne. */
  pivot: number;
  /** Le point de l'objet au centre du cadre. */
  centre: readonly [number, number];
  /** Demi-hauteur du cadre ; la largeur suit le rapport du canvas. */
  demiHauteur: number;
  /** Une sphère qui contient l'objet à tout angle : centre et rayon. */
  borne: readonly [number, number, number, number];
};

export const CADRAGES = {
  /** Au cordon : il tourne autour de sa bélière, en haut du I (cadre 3:2). */
  breloque: {
    pivot: -0.47,
    centre: [-0.47, 0.1],
    demiHauteur: 0.95,
    borne: [-0.47, 0.1, 0, 1.34],
  },
  /** Au contact : il tourne sur lui-même, au centre du cadre (carré). */
  signature: {
    pivot: 0,
    centre: [0, 0.115],
    demiHauteur: 0.85,
    borne: [0, 0.1, 0, 1.0],
  },
} as const satisfies Record<string, Cadrage>;

export type Mode = keyof typeof CADRAGES;

/** La caméra regarde le pendentif de face, à cette distance. */
const DISTANCE = 6;

// Le polygone de distance signée (Inigo Quilez), écrit pour un nombre de sommets donné.
const polygone = (n: number) => `
float sdPoly${n}(vec2 p, vec2 v[${n}]) {
  float d = dot(p - v[0], p - v[0]);
  float s = 1.0;
  for (int i = 0, j = ${n - 1}; i < ${n}; j = i, i++) {
    vec2 e = v[j] - v[i];
    vec2 w = p - v[i];
    vec2 b = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    d = min(d, dot(b, b));
    bvec3 c = bvec3(p.y >= v[i].y, p.y < v[j].y, e.x * w.y > e.y * w.x);
    if (all(c) || all(not(c))) s *= -1.0;
  }
  return s * sqrt(d);
}`;

const SOMMETS = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`;

const FRAGMENTS = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uAngle;
uniform float uTilt;
uniform float uFocale;
uniform float uPivot;
uniform vec2 uCentre;
uniform vec4 uBorne;
uniform int uZero;
out vec4 fragColor;

mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float sdBox2(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
${polygone(3)}
${polygone(8)}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}
float sdTorusZ(vec3 p, float R, float r) { return length(vec2(length(p.xy) - R, p.z)) - r; }

// Une forme 2D gonflée comme un coussin : un bord arrondi de rayon e, puis un
// dôme qui monte vers l'intérieur jusqu'à k·R, atteint à la distance R du bord.
// La pente reste finie : 2k au pied du dôme, nulle au sommet.
float gonfle(vec3 p, float d2, float R, float k, float e) {
  float s = clamp(-(d2 + e) / R, 0.0, 1.0);
  float hauteur = k * R * s * (2.0 - s);
  vec2 w = vec2(d2 + e, abs(p.z) - hauteur);
  return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - e;
}

// Le monogramme : capitales d'une hauteur de 1, centrées sur l'origine.
float sdIA(vec2 p) {
  p += vec2(0.59, 0.5);
  float i = sdBox2(p - vec2(0.19, 0.5), vec2(0.13, 0.5));
  vec2 o[8] = vec2[8](vec2(0.38, 0.0), vec2(0.62, 0.0), vec2(0.6497, 0.22), vec2(0.8503, 0.22),
                      vec2(0.88, 0.0), vec2(1.12, 0.0), vec2(0.86, 1.0), vec2(0.64, 1.0));
  vec2 c[3] = vec2[3](vec2(0.6802, 0.44), vec2(0.8198, 0.44), vec2(0.75, 0.84));
  float a = max(sdPoly8(p, o), -sdPoly3(p, c));
  return min(i, a);
}

// Les lettres gonflées et leur bélière, fondues l'une dans l'autre.
float pendentif(vec3 p) {
  float l2 = sdIA(p.xy / 1.18) * 1.18;
  float lettres = gonfle(p, l2, 0.06, 0.5, 0.055);
  float beliere = sdTorusZ(p - vec3(-0.47, 0.70, 0.0), 0.085, 0.03);
  return smin(lettres, beliere, 0.035);
}

float map(vec3 p) {
  p.x -= uPivot;
  p.yz = rot(uTilt) * p.yz;
  p.xz = rot(uAngle) * p.xz;
  p.x += uPivot;
  return pendentif(p);
}

// uZero vaut 0, mais le compilateur ne le sait pas : il garde ces boucles au
// lieu d'y recopier map() à chaque tour. Sous Windows (ANGLE traduit en HLSL),
// la compilation passe ainsi de 1,3 s à 0,2 s.
vec3 normale(vec3 p) {
  vec3 n = vec3(0.0);
  for (int i = uZero; i < 4; i++) {
    // Les sommets d'un tétraèdre : (1,-1,-1), (-1,-1,1), (-1,1,-1), (1,1,1).
    vec3 e = 2.0 * vec3((((i + 3) >> 1) & 1), ((i >> 1) & 1), (i & 1)) - 1.0;
    n += e * map(p + 0.0007 * e);
  }
  return normalize(n);
}

float occlusion(vec3 p, vec3 n) {
  float o = 0.0, s = 1.0;
  for (int i = uZero + 1; i <= 5; i++) {
    float h = 0.012 + 0.05 * float(i);
    o += (h - map(p + n * h)) * s;
    s *= 0.7;
  }
  return clamp(1.0 - 1.8 * o, 0.0, 1.0);
}

float cloche(float x) { return exp(-x * x); }

// Une boîte à lumière aux bords doux : centrée en azimut sur c, de demi-largeur l, de y0 à y1 en hauteur.
float boite(float az, float y, float c, float l, float y0, float y1) {
  const float doux = 0.05;
  return (1.0 - smoothstep(l - doux, l + doux, abs(az - c)))
       * smoothstep(y0 - doux, y0 + doux, y) * (1.0 - smoothstep(y1 - doux, y1 + doux, y));
}

// Le studio : un fond sombre qui s'éclaircit vers le haut, une grande boîte à
// lumière à droite de l'objectif, une plus petite à gauche, deux réflecteurs doux
// sur les côtés, le plafond, deux liserés derrière l'objet et l'horizon.
vec3 studio(vec3 d) {
  float az = atan(d.x, d.z);
  float fond = mix(0.035, 0.16, smoothstep(-0.3, 0.9, d.y));
  float cle = boite(az, d.y, 0.62, 0.2, -0.05, 0.5) * (2.4 + 1.2 * d.y);
  float appoint = boite(az, d.y, -0.8, 0.12, 0.0, 0.42) * 1.3;
  float cotes = cloche((abs(az) - 1.45) / 0.22) * smoothstep(-0.25, 0.3, d.y) * 0.8;
  float plafond = smoothstep(0.66, 0.74, d.y) * 2.2;
  float liseres = cloche((abs(az) - 2.45) / 0.05) * smoothstep(-0.3, 0.1, d.y) * 3.0;
  float horizon = cloche((d.y + 0.03) / 0.012) * 0.7;
  return vec3(fond + cle + appoint + cotes + plafond + liseres + horizon);
}

vec3 chrome(vec3 p, vec3 rd) {
  vec3 n = normale(p);
  float fresnel = pow(1.0 - max(dot(n, -rd), 0.0), 5.0);
  return studio(reflect(rd, n)) * mix(0.85, 1.0, fresnel) * occlusion(p, n);
}

// Tonalité ACES (Narkowicz), puis gamma.
vec3 tonalite(vec3 x) {
  x = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
  return pow(clamp(x, 0.0, 1.0), vec3(1.0 / 2.2));
}

void main() {
  vec2 uv = (2.0 * gl_FragCoord.xy - uRes) / min(uRes.x, uRes.y);
  vec3 ro = vec3(uCentre, ${DISTANCE.toFixed(1)});
  vec3 rd = normalize(vec3(uv, -uFocale));
  vec3 oc = ro - uBorne.xyz;
  float b = dot(oc, rd), c = dot(oc, oc) - uBorne.w * uBorne.w, h = b * b - c;
  if (h < 0.0) { fragColor = vec4(0.0); return; }
  h = sqrt(h);
  float t = -b - h, tFin = -b + h;
  float px = 2.0 / (min(uRes.x, uRes.y) * uFocale);
  float mRatio = 1e9, tM = t;
  bool touche = false;
  // Le gonflement n'est pas une distance exacte : on avance à 60 % du pas.
  for (int i = 0; i < 200; i++) {
    float d = map(ro + rd * t);
    float ratio = d / (px * t);
    if (ratio < mRatio) { mRatio = ratio; tM = t; }
    if (d < 0.0004 * t) { touche = true; break; }
    t += d * 0.6;
    if (t > tFin) break;
  }
  // Le rayon touche, ou frôle le bord : une couverture partielle lisse alors le
  // contour. Un seul appel à chrome() : chaque appel recopie tout l'ombrage.
  float a = touche ? 1.0 : clamp(1.0 - mRatio, 0.0, 1.0);
  if (a <= 0.0) { fragColor = vec4(0.0); return; }
  fragColor = vec4(tonalite(chrome(ro + rd * (touche ? t : tM), rd)) * a, a);
}`;

export type Rendu = {
  /** Dessine une image : angle autour du pivot, inclinaison vers l'avant (radians). */
  dessiner: (angle: number, inclinaison: number, qualite: number) => void;
  /** Rend le programme et le tampon au GPU. */
  liberer: () => void;
};

function compiler(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

/** Laisse la main au navigateur le temps d'une image. */
const souffler = () => new Promise((fini) => setTimeout(fini, 32));

/**
 * Prépare le rendu dans ce canvas ; null si WebGL 2 manque ou si le shader
 * échoue. Le pilote met un moment à compiler le shader (0,2 s sous Windows,
 * davantage sur un appareil modeste) : là où le navigateur sait compiler en
 * parallèle, on attend sans bloquer la page (l'étiquette se balance pendant
 * ce temps, l'image rendue d'avance tient la place).
 */
export async function creerRendu(
  canvas: HTMLCanvasElement,
  cadrage: Cadrage
): Promise<Rendu | null> {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;
  try {
    const parallele = gl.getExtension("KHR_parallel_shader_compile");
    const programme = gl.createProgram();
    if (!programme) throw new Error("programme");
    const shaders = [
      compiler(gl, gl.VERTEX_SHADER, SOMMETS),
      compiler(gl, gl.FRAGMENT_SHADER, FRAGMENTS),
    ];
    shaders.forEach((shader) => gl.attachShader(programme, shader));
    gl.linkProgram(programme);
    if (parallele) {
      while (!gl.getProgramParameter(programme, parallele.COMPLETION_STATUS_KHR)) {
        await souffler();
        if (gl.isContextLost()) return null;
      }
    }
    if (!gl.getProgramParameter(programme, gl.LINK_STATUS)) {
      const journal = shaders.map((shader) => gl.getShaderInfoLog(shader)).join("\n");
      throw new Error(gl.getProgramInfoLog(programme) || journal || "programme");
    }
    // Liés au programme, les shaders partiront avec lui.
    shaders.forEach((shader) => gl.deleteShader(shader));
    gl.useProgram(programme);

    // Un seul triangle qui couvre tout le canvas.
    const tampon = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, tampon);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(programme, "a");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);

    const u = (nom: string) => gl.getUniformLocation(programme, nom);
    const res = u("uRes");
    const angle = u("uAngle");
    const inclinaison = u("uTilt");
    gl.uniform1f(u("uFocale"), DISTANCE / cadrage.demiHauteur);
    gl.uniform1f(u("uPivot"), cadrage.pivot);
    gl.uniform2f(u("uCentre"), ...cadrage.centre);
    gl.uniform4f(u("uBorne"), ...cadrage.borne);
    gl.uniform1i(u("uZero"), 0);

    return {
      dessiner(a, i, qualite) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2) * qualite;
        const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
        const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        gl.viewport(0, 0, w, h);
        gl.uniform2f(res, w, h);
        gl.uniform1f(angle, a);
        gl.uniform1f(inclinaison, i);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
      // Le contexte reste au canvas (React peut remonter le composant sur le
      // même élément) ; il part avec lui quand la page le jette.
      liberer() {
        gl.deleteBuffer(tampon);
        gl.deleteProgram(programme);
      },
    };
  } catch (erreur) {
    console.error("Pendentif chromé :", erreur);
    return null;
  }
}

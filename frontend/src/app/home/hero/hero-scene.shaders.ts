export const heroVertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

export const heroFragmentShader = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uBg;
  uniform sampler2D uText;
  uniform float uTime;
  uniform vec2 uRes;
  uniform vec2 uImgRes;
  uniform vec2 uMouse;
  uniform vec4 uTrail[28];
  uniform vec4 uWater[14];

  vec2 coverUv(vec2 uv, vec2 res, vec2 imgRes) {
    float screenAspect = res.x / max(res.y, 1.0);
    float imageAspect = imgRes.x / max(imgRes.y, 1.0);
    vec2 outUv = uv;
    if (screenAspect > imageAspect) {
      float scale = screenAspect / imageAspect;
      outUv.y = (uv.y - 0.5) / scale + 0.5;
    } else {
      float scale = imageAspect / screenAspect;
      outUv.x = (uv.x - 0.5) / scale + 0.5;
    }
    return outUv;
  }

  void main() {
    float aspect = uRes.x / max(uRes.y, 1.0);
    float time = uTime;
    vec2 mouseDelta = uMouse - 0.5;
    vec2 cameraPan = mouseDelta * vec2(-0.155, 0.088);
    vec2 ambientSway = vec2(sin(time * 0.36) * 0.012, cos(time * 0.28) * 0.007);
    float zoomScale = 0.795 + sin(time * 0.38) * 0.007;

    vec2 pUv = vUv - 0.5;
    pUv.y *= 1.0 + pUv.x * mouseDelta.x * 0.13;
    pUv.x *= 1.0 - pUv.y * mouseDelta.y * 0.07;
    vec2 bgUv = coverUv(pUv + 0.5, uRes, uImgRes);
    bgUv = (bgUv - 0.5) * zoomScale + 0.5 + cameraPan + ambientSway;

    float stoneFloorMask = 1.0 - smoothstep(0.14, 0.56, vUv.y);
    vec2 stoneRipple = vec2(
      sin(vUv.x * 24.0 + time * 1.65) * cos(vUv.y * 19.0 - time * 0.95) * 0.0062,
      cos(vUv.x * 18.0 - time * 1.25) * sin(vUv.y * 23.0 + time * 1.05) * 0.0038
    ) * stoneFloorMask;

    float waterHighlight = 0.0;
    float prismPhase = 0.0;
    for (int i = 0; i < 14; i++) {
      vec4 water = uWater[i];
      if (water.z > 0.005) {
        vec2 distanceVector = vUv - water.xy;
        distanceVector.x *= aspect;
        distanceVector.y *= 2.15;
        float distanceFromRipple = length(distanceVector);
        float ringEnvelope = exp(-pow((distanceFromRipple - water.w) * 10.5, 2.0));
        float wave = sin((distanceFromRipple - water.w) * 34.0) * ringEnvelope * water.z;
        vec2 direction = normalize(distanceVector + 0.0001);
        stoneRipple += direction * wave * 0.030 * stoneFloorMask;
        float crest = abs(wave) * stoneFloorMask;
        waterHighlight += crest;
        prismPhase += (distanceFromRipple * 18.0 - water.w * 24.0 + time * 2.2) * ringEnvelope * water.z;
      }
    }
    bgUv += stoneRipple;

    vec2 bgCoordinate = clamp(bgUv, 0.002, 0.998);
    float edgeChroma = length(vUv - 0.5) * 0.0015 + waterHighlight * 0.0065;
    float red = texture2D(uBg, clamp(bgCoordinate + vec2(edgeChroma, edgeChroma * 0.25), 0.002, 0.998)).r;
    float green = texture2D(uBg, bgCoordinate).g;
    float blue = texture2D(uBg, clamp(bgCoordinate - vec2(edgeChroma, -edgeChroma * 0.25), 0.002, 0.998)).b;
    vec3 bgColor = vec3(red, green, blue);

    vec3 rainbow = 0.5 + 0.5 * cos(
      prismPhase + vUv.x * 14.0 + time * 1.4 + vec3(0.0, 2.094, 4.188)
    );
    float iridescenceAmount = clamp(waterHighlight * 0.22, 0.0, 0.22);
    bgColor += mix(vec3(0.98, 0.91, 0.76), rainbow, 0.36) * iridescenceAmount;

    float vignetteLeft = smoothstep(0.64, 0.04, vUv.x);
    float vignetteTop = smoothstep(0.78, 1.0, vUv.y);
    bgColor *= mix(1.0, 0.26, vignetteLeft * 0.84);
    bgColor *= mix(1.0, 0.58, vignetteTop * 0.58);

    vec2 hoverWarp = vec2(0.0);
    float liquidField = 0.0;
    for (int i = 0; i < 28; i++) {
      vec4 trail = uTrail[i];
      vec2 velocity = trail.zw;
      float speed = length(velocity);
      if (speed > 0.0004) {
        vec2 distanceVector = vUv - trail.xy;
        distanceVector.x *= aspect;
        float distanceSquared = dot(distanceVector, distanceVector);
        float gaussianWeight = exp(-distanceSquared * 44.0);
        hoverWarp -= velocity * gaussianWeight * 0.16;
        liquidField += gaussianWeight * min(speed * 6.0, 1.0);
      }
    }
    float warpLength = length(hoverWarp);
    if (warpLength > 0.0065) hoverWarp *= 0.0065 / warpLength;
    float fluidGlow = clamp(liquidField * 1.25, 0.0, 1.0);

    vec2 textParallax = mouseDelta * vec2(0.026, -0.015);
    vec2 calmWave = vec2(
      sin(vUv.y * 4.8 + time * 1.15) * 0.0008,
      cos(vUv.x * 4.2 - time * 0.95) * 0.0006
    );
    vec2 textUv = vUv + textParallax + calmWave + hoverWarp;
    vec4 textSample = texture2D(uText, clamp(textUv, 0.0, 1.0));
    float textAlpha = textSample.a;

    float causticOne = 0.5 + 0.5 * sin(vUv.x * 15.0 - vUv.y * 9.0 + time * 1.9 + fluidGlow * 5.2);
    float causticTwo = 0.5 + 0.5 * cos(vUv.x * 10.0 + vUv.y * 13.0 - time * 1.4);
    vec3 pearlIridescence = mix(
      vec3(0.96, 0.85, 0.66),
      mix(vec3(0.84, 0.92, 1.0), vec3(1.0, 0.97, 0.90), causticTwo),
      causticOne
    );

    float sheenMix = clamp(0.12 * causticOne * causticTwo + fluidGlow * 0.84, 0.0, 0.90);
    vec3 refractedBg = texture2D(uBg, clamp(bgCoordinate + hoverWarp * 4.0, 0.002, 0.998)).rgb * 1.4 + 0.2;
    vec3 liquidFill = mix(pearlIridescence, refractedBg, 0.36);
    vec3 styledText = mix(textSample.rgb, liquidFill, sheenMix);
    vec3 finalColor = mix(bgColor, styledText, textAlpha);

    float grain = (fract(sin(dot(vUv * (uTime * 0.5 + 1.0), vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.014;
    finalColor += grain;
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

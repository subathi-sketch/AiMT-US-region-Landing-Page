// Shape coverage feeds the original renderer's animated dot grid.
export const featureHalftone = `
float featureBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}

float featureSegment(vec2 p, vec2 a, vec2 b) {
  vec2 line = b - a;
  return length(p - a - line * clamp(dot(p - a, line) / dot(line, line), 0.0, 1.0));
}

float featureStar(vec2 p) {
  float sectorSize = 0.62831853;
  float angle = mod(atan(p.y, p.x + 0.00001) + 1.5707963, 6.2831853);
  float sector = floor(angle / sectorSize);
  float offset = mod(angle, sectorSize);
  float r1 = mix(0.076, 0.038, mod(sector, 2.0));
  float r2 = mix(0.038, 0.076, mod(sector, 2.0));
  float edge = r1 * r2 * sin(sectorSize) /
    (r2 * sin(sectorSize - offset) + r1 * sin(offset));
  return length(p) - edge;
}

float featureInk(float distance, float edge) {
  return 1.0 - smoothstep(-edge, edge, distance);
}

float featureChat(vec2 p, float phase, float edge) {
  vec2 back = p - vec2(-0.085, -0.105);
  float backBox = featureBox(back, vec2(0.238, 0.139), 0.055);
  float backOutline = featureInk(abs(backBox) - 0.021, edge);
  float backTail = featureInk(featureSegment(back, vec2(-0.14, 0.10), vec2(-0.19, 0.195)) - 0.025, edge);
  vec2 front = p - vec2(0.085, 0.105 + 0.018 * sin(phase));
  float frontBox = featureBox(front, vec2(0.24, 0.14), 0.056);
  float ink = max(backOutline * 0.64, backTail * 0.64) * (1.0 - featureInk(frontBox - 0.023, edge));
  ink = max(ink, featureInk(abs(frontBox) - 0.023, edge));
  ink = max(ink, featureInk(featureSegment(front, vec2(0.14, 0.11), vec2(0.19, 0.20)) - 0.026, edge));
  for (int index = 0; index < 3; index++) {
    float i = float(index);
    float pulse = 0.5 + 0.5 * sin(phase * 2.0 - i * 1.5);
    vec2 center = vec2((i - 1.0) * 0.108, -0.018 * pulse);
    ink = max(ink, featureInk(length(front - center) - 0.029, edge) * mix(0.56, 1.0, pulse));
  }
  return ink;
}

float featureMap(vec2 p, float phase, float edge) {
  float cycle = phase / 6.2831853;
  vec2 base = p - vec2(0.0, 0.23);
  float wave = abs(length(base * vec2(1.0, 2.1)) - mix(0.16, 0.385, cycle));
  float ripple = featureInk(wave - 0.015, edge) * (1.0 - cycle) * 0.62;
  float road = featureInk(featureSegment(p, vec2(-0.35, 0.22), vec2(0.33, 0.33)) - 0.012, edge) * 0.36;

  vec2 pin = p - vec2(0.0, -0.105 + 0.022 * sin(phase));
  float head = length(pin) - 0.178;
  float taper = max(abs(pin.x) + 0.63 * pin.y - 0.183, max(-pin.y, pin.y - 0.291));
  float hole = length(pin) - 0.065;
  return max(max(ripple, road), featureInk(max(min(head, taper), -hole), edge));
}

float featureReviews(vec2 p, float phase, float edge) {
  vec2 card = p - vec2(0.0, -0.085);
  float outline = featureInk(abs(featureBox(card, vec2(0.302, 0.173), 0.055)) - 0.021, edge);
  float head = length(card - vec2(-0.165, -0.047)) - 0.041;
  float shoulders = featureBox(card - vec2(-0.165, 0.057), vec2(0.066, 0.033), 0.025);
  float name = featureSegment(card, vec2(-0.045, -0.044), vec2(0.18, -0.044)) - 0.016;
  float detail = featureSegment(card, vec2(-0.045, 0.052), vec2(0.12, 0.052)) - 0.015;
  float ink = max(outline * 0.76, featureInk(min(min(head, shoulders), min(name, detail)), edge));
  for (int index = 0; index < 3; index++) {
    float i = float(index);
    float gleam = 0.5 + 0.5 * sin(phase - i * 0.88);
    vec2 center = vec2((i - 1.0) * 0.188, 0.242 - 0.018 * gleam);
    float star = featureInk(featureStar(p - center), edge);
    ink = max(ink, star * mix(0.46, 1.0, gleam));
  }
  return ink;
}

float featureOptionAt(vec2 p, float kind, float clock, float edge) {
  const float turn = 6.2831853;
  float phase = turn * clock / 4.32;
  float tilt = sin(phase) * 0.13;
  float c = cos(tilt), s = sin(tilt);
  p = mat2(c, -s, s, c) * p;
  if (kind < 3.5) return featureChat(p, phase, edge);
  if (kind < 4.5) return featureMap(p, phase, edge);
  return featureReviews(p, phase, edge);
}

float benefitOffer(vec2 p, float phase, float edge) {
  float frame = featureInk(abs(featureBox(p, vec2(0.345, 0.255), 0.046)) - 0.018, edge);
  float divider = featureInk(featureSegment(p, vec2(-0.28, -0.133), vec2(0.28, -0.133)) - 0.012, edge);
  float heading = featureInk(featureSegment(p, vec2(-0.245, -0.051), vec2(0.075, -0.051)) - 0.020, edge);
  float description = featureInk(featureSegment(p, vec2(-0.245, 0.031), vec2(0.17, 0.031)) - 0.014, edge);
  vec2 cta = p - vec2(-0.145, 0.139);
  float pulse = 0.78 + 0.22 * sin(phase);
  float button = featureInk(featureBox(cta, vec2(0.123, 0.044), 0.044), edge) * pulse;
  return max(max(frame * 0.76, divider * 0.6), max(max(heading, description * 0.63), button));
}

float benefitProof(vec2 p, float phase, float edge) {
  vec2 review = p - vec2(0.0, 0.073);
  float bubble = featureInk(abs(featureBox(review, vec2(0.30, 0.146), 0.048)) - 0.018, edge);
  float tail = featureInk(featureSegment(p, vec2(-0.17, 0.198), vec2(-0.204, 0.257)) - 0.018, edge);
  float line1 = featureInk(featureSegment(review, vec2(-0.206, -0.036), vec2(0.206, -0.036)) - 0.015, edge);
  float line2 = featureInk(featureSegment(review, vec2(-0.206, 0.052), vec2(0.083, 0.052)) - 0.015, edge);
  float ink = max(max(bubble * 0.77, tail * 0.77), max(line1, line2) * 0.62);
  for (int index = 0; index < 3; index++) {
    float i = float(index);
    float gleam = 0.5 + 0.5 * sin(phase - i * 1.05);
    vec2 center = vec2((i - 1.0) * 0.195, -0.198 - 0.022 * gleam);
    ink = max(ink, featureInk(featureStar(p - center), edge) * mix(0.62, 1.0, gleam));
  }
  return ink;
}

float benefitCall(vec2 p, float phase, float edge) {
  float turn = 0.105 * sin(2.0 * phase);
  p = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p;
  vec2 handset = p - vec2(-0.066, 0.042);
  float wire = featureSegment(handset, vec2(-0.158, -0.16), vec2(-0.136, -0.044));
  wire = min(wire, featureSegment(handset, vec2(-0.136, -0.044), vec2(-0.050, 0.066)));
  wire = min(wire, featureSegment(handset, vec2(-0.050, 0.066), vec2(0.066, 0.137)));
  wire = min(wire, featureSegment(handset, vec2(0.066, 0.137), vec2(0.16, 0.151)));
  float nearEnd = featureBox(handset - vec2(-0.15, -0.156), vec2(0.064, 0.082), 0.027);
  float farEnd = featureBox(handset - vec2(0.151, 0.144), vec2(0.083, 0.062), 0.027);
  float ink = featureInk(min(wire - 0.037, min(nearEnd, farEnd)), edge);
  vec2 signal = p - vec2(0.027, -0.058);
  float sector = step(0.015, signal.x) * step(signal.y, -0.015);
  float cycle = phase / 6.2831853;
  float wave = featureInk(abs(length(signal) - mix(0.082, 0.267, cycle)) - 0.017, edge);
  return max(ink, wave * sector * (1.0 - cycle) * 0.9);
}

float benefitOwnership(vec2 p, float phase, float edge) {
  vec2 file = p - vec2(-0.075, -0.05);
  float border = featureInk(abs(featureBox(file, vec2(0.193, 0.25), 0.035)) - 0.018, edge);
  float line1 = featureInk(featureSegment(file, vec2(-0.11, -0.102), vec2(0.104, -0.102)) - 0.016, edge);
  float line2 = featureInk(featureSegment(file, vec2(-0.11, -0.029), vec2(0.05, -0.029)) - 0.016, edge);
  vec2 key = p - vec2(0.165 + 0.02 * sin(phase), 0.09);
  key = mat2(0.80, -0.60, 0.60, 0.80) * key;
  float ring = abs(length(key - vec2(-0.105, 0.0)) - 0.07) - 0.021;
  float shaft = featureSegment(key, vec2(-0.035, 0.0), vec2(0.142, 0.0)) - 0.023;
  float tooth = featureSegment(key, vec2(0.097, 0.0), vec2(0.097, 0.062)) - 0.021;
  float tip = featureSegment(key, vec2(0.142, 0.0), vec2(0.142, 0.048)) - 0.021;
  float keyShape = min(min(ring, shaft), min(tooth, tip));
  float keep = 1.0 - featureInk(keyShape - 0.024, edge);
  return max(max(border * 0.62, max(line1, line2) * 0.57) * keep, featureInk(keyShape, edge));
}

float benefitAt(vec2 p, int kind, float clock, float edge) {
  float phase = 6.2831853 * clock / 4.32;
  if (kind == 4) return benefitOffer(p, phase, edge);
  if (kind == 5) return benefitProof(p, phase, edge);
  if (kind == 6) return benefitCall(p, phase, edge);
  return benefitOwnership(p, phase, edge);
}
`;

export const benefitKinds = { performance: 4, budget: 5, evolution: 6, month: 7 };

// src/vehicles/drivetrain/drivetrainUtils.js
export const RPM_TO_RAD = Math.PI * 2 / 60;
export const RAD_TO_RPM = 60 / (Math.PI * 2);

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function damp(current, target, speed, dt) {
  return lerp(current, target, 1 - Math.exp(-speed * dt));
}

export function sampleCurve(curve, value) {
  if (value <= curve[0][0]) return curve[0][1];

  for (let i = 1; i < curve.length; i++) {
    const [x1, y1] = curve[i - 1];
    const [x2, y2] = curve[i];

    if (value <= x2) {
      return lerp(y1, y2, (value - x1) / (x2 - x1));
    }
  }

  return curve[curve.length - 1][1];
}

export function applyTorque(body, torque, dt) {
  if (!body || !Number.isFinite(torque) || torque === 0) return;

  body.applyTorqueImpulse({ x: 0, y: 0, z: torque * dt }, true);
}

export function brakeWheel(wheel, chassis, torque, dt) {
  const relativeSpeed = wheel.angvel().z - chassis.angvel().z;

  if (!Number.isFinite(relativeSpeed) || !Number.isFinite(torque) || torque <= 0 || Math.abs(relativeSpeed) < 0.001) return;

  const wheelInertia = wheel.principalInertia().z;
  const chassisInertia = chassis.principalInertia().z;

  if (![wheelInertia, chassisInertia].every(Number.isFinite) || wheelInertia <= 0 || chassisInertia <= 0) return;

  const effectiveInertia = 1 / (1 / wheelInertia + 1 / chassisInertia);
  const maxImpulse = effectiveInertia * Math.abs(relativeSpeed);

  const impulse = -Math.sign(relativeSpeed) * Math.min(torque * dt, maxImpulse);

  wheel.applyTorqueImpulse({ x: 0, y: 0, z: impulse }, true);
  chassis.applyTorqueImpulse({ x: 0, y: 0, z: -impulse }, true);
}